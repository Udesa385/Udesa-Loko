#!/usr/bin/env python3
"""
Generate a short vertical or horizontal video from text:
optional LLM script (Groq) -> edge-tts voice -> slide images -> ffmpeg mux.
"""

from __future__ import annotations

import argparse
import asyncio
import json
import os
import re
import subprocess
import sys
import textwrap
from pathlib import Path

import edge_tts
import httpx
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUTPUT_DIR = ROOT / "output"

# edge-tts voices: French / Arabic (Morocco)
VOICES = {
    "fr": "fr-FR-DeniseNeural",
    "ar": "ar-MA-MounaNeural",
    "en": "en-US-JennyNeural",
}

DEFAULT_SCRIPT = {
    "title": "Udesa-Loko",
    "scenes": [
        {
            "text": "Marhba f Udesa-Loko.",
            "visual_hint": "welcome",
        },
        {
            "text": "Had l-projet kayjma3 l-idées dyalek f blassa wa7da.",
            "visual_hint": "ideas",
        },
        {
            "text": "T9der tgeneri vidéos b AI: script, voix, w montage automatique.",
            "visual_hint": "video",
        },
        {
            "text": "Khddem b l-commande generate_video w zid l-topic dyalek.",
            "visual_hint": "code",
        },
        {
            "text": "Udesa-Loko — bda daba.",
            "visual_hint": "start",
        },
    ],
}


def load_font(size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
    ]
    for path in candidates:
        if os.path.isfile(path):
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def wrap_lines(text: str, width: int = 28) -> list[str]:
    lines: list[str] = []
    for paragraph in text.split("\n"):
        lines.extend(textwrap.wrap(paragraph, width=width) or [""])
    return lines


def render_slide(
    text: str,
    title: str,
    index: int,
    total: int,
    size: tuple[int, int],
    accent: tuple[int, int, int] = (99, 102, 241),
) -> Image.Image:
    w, h = size
    img = Image.new("RGB", (w, h), (15, 23, 42))
    draw = ImageDraw.Draw(img)

    draw.rectangle([(0, 0), (w, 80)], fill=accent)
    title_font = load_font(36)
    body_font = load_font(52)
    small_font = load_font(24)

    draw.text((40, 22), title, fill=(255, 255, 255), font=title_font)

    lines = wrap_lines(text, width=22 if w < h else 32)
    y = int(h * 0.32)
    for line in lines:
        bbox = draw.textbbox((0, 0), line, font=body_font)
        tw = bbox[2] - bbox[0]
        draw.text(((w - tw) // 2, y), line, fill=(248, 250, 252), font=body_font)
        y += bbox[3] - bbox[1] + 12

    progress = f"{index + 1} / {total}"
    draw.text((40, h - 50), progress, fill=(148, 163, 184), font=small_font)
    return img


async def synthesize_voice(text: str, voice: str, out_mp3: Path) -> None:
    communicate = edge_tts.Communicate(text, voice)
    await communicate.save(str(out_mp3))


def probe_duration(path: Path) -> float:
    result = subprocess.run(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    return float(result.stdout.strip())


def generate_script_groq(topic: str, language: str, api_key: str) -> dict:
    lang_instruction = {
        "fr": "Écris en français simple.",
        "ar": "اكتب بالعربية الفصحى المبسطة.",
        "en": "Write in simple English.",
    }.get(language, "Use Moroccan Darija mixed with French where natural.")

    prompt = f"""Topic: {topic}
{lang_instruction}
Return ONLY valid JSON with this shape:
{{"title": "...", "scenes": [{{"text": "short spoken line", "visual_hint": "keyword"}}]}}
Use 4-6 scenes, each text under 120 characters, suitable for a 30-45 second promo video."""

    response = httpx.post(
        "https://api.groq.com/openai/v1/chat/completions",
        headers={"Authorization": f"Bearer {api_key}"},
        json={
            "model": "llama-3.3-70b-versatile",
            "messages": [{"role": "user", "content": prompt}],
            "temperature": 0.7,
        },
        timeout=60.0,
    )
    response.raise_for_status()
    content = response.json()["choices"][0]["message"]["content"]
    match = re.search(r"\{.*\}", content, re.DOTALL)
    if not match:
        raise ValueError("LLM did not return JSON")
    return json.loads(match.group())


def build_video(
    slides_dir: Path,
    audio_path: Path,
    output_path: Path,
    fps: int = 30,
) -> None:
    concat_list = slides_dir / "concat.txt"
    lines = []
    for png in sorted(slides_dir.glob("slide_*.png")):
        duration = float(png.with_suffix(".dur").read_text())
        lines.append(f"file '{png.resolve()}'")
        lines.append(f"duration {duration}")
    if lines:
        last = sorted(slides_dir.glob("slide_*.png"))[-1]
        lines.append(f"file '{last.resolve()}'")
    concat_list.write_text("\n".join(lines) + "\n", encoding="utf-8")

    silent_video = slides_dir / "silent.mp4"
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-f",
            "concat",
            "-safe",
            "0",
            "-i",
            str(concat_list),
            "-vf",
            "format=yuv420p",
            "-r",
            str(fps),
            str(silent_video),
        ],
        check=True,
        capture_output=True,
    )

    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-i",
            str(silent_video),
            "-i",
            str(audio_path),
            "-c:v",
            "libx264",
            "-c:a",
            "aac",
            "-shortest",
            "-pix_fmt",
            "yuv420p",
            str(output_path),
        ],
        check=True,
        capture_output=True,
    )


async def run(args: argparse.Namespace) -> Path:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    work = OUTPUT_DIR / "work"
    slides_dir = work / "slides"
    if work.exists():
        for p in work.iterdir():
            if p.is_file():
                p.unlink()
            elif p.is_dir():
                for child in p.rglob("*"):
                    if child.is_file():
                        child.unlink()
    slides_dir.mkdir(parents=True, exist_ok=True)

    if args.script_file:
        data = json.loads(Path(args.script_file).read_text(encoding="utf-8"))
    elif args.topic and os.environ.get("GROQ_API_KEY"):
        data = generate_script_groq(args.topic, args.language, os.environ["GROQ_API_KEY"])
        (work / "script.json").write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    elif args.topic:
        data = dict(DEFAULT_SCRIPT)
        data["title"] = args.topic
        data["scenes"][0]["text"] = f"Marhba f {args.topic}."
    else:
        data = DEFAULT_SCRIPT

    scenes = data["scenes"]
    title = data.get("title", "Video")
    voice = VOICES.get(args.language, VOICES["fr"])

    full_text = " ".join(s["text"] for s in scenes)
    audio_path = work / "voiceover.mp3"
    await synthesize_voice(full_text, voice, audio_path)
    total_audio = probe_duration(audio_path)
    per_scene = total_audio / len(scenes)

    size = (1080, 1920) if args.vertical else (1920, 1080)
    for i, scene in enumerate(scenes):
        img = render_slide(scene["text"], title, i, len(scenes), size)
        png = slides_dir / f"slide_{i:03d}.png"
        img.save(png)
        png.with_suffix(".dur").write_text(f"{per_scene:.3f}")

    out_name = re.sub(r"[^\w\-]+", "_", title).strip("_") or "video"
    output_path = OUTPUT_DIR / f"{out_name}.mp4"
    build_video(slides_dir, audio_path, output_path)
    return output_path


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate a short AI-narrated video.")
    parser.add_argument("--topic", help="Video subject (used for script + title)")
    parser.add_argument("--language", choices=["fr", "ar", "en"], default="fr")
    parser.add_argument("--script-file", help="JSON script file (title + scenes)")
    parser.add_argument("--vertical", action="store_true", default=True)
    parser.add_argument("--horizontal", action="store_true", help="16:9 instead of 9:16")
    args = parser.parse_args()
    if args.horizontal:
        args.vertical = False

    try:
        path = asyncio.run(run(args))
    except subprocess.CalledProcessError as exc:
        print(exc.stderr.decode() if exc.stderr else exc, file=sys.stderr)
        sys.exit(1)
    except Exception as exc:
        print(f"Error: {exc}", file=sys.stderr)
        sys.exit(1)

    print(f"Done: {path}")


if __name__ == "__main__":
    main()
