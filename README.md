# Udesa-Loko

Générateur de **vidéos courtes avec voix IA** (script + TTS + montage automatique).

## Prérequis

- Python 3.10+
- FFmpeg (`ffmpeg` et `ffprobe` dans le PATH)

## Installation

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

## Générer une vidéo

Vidéo verticale (Shorts / Reels) sur le projet par défaut :

```bash
python scripts/generate_video.py
```

Avec un sujet personnalisé :

```bash
python scripts/generate_video.py --topic "Mon produit" --language fr
```

Voix arabe (Maroc) :

```bash
python scripts/generate_video.py --topic "Udesa-Loko" --language ar
```

Format horizontal (YouTube classique) :

```bash
python scripts/generate_video.py --topic "Udesa-Loko" --horizontal
```

Le fichier MP4 est créé dans `output/`.

## Script IA (optionnel)

Pour que le **texte** soit généré par un LLM (Groq, gratuit avec clé API) :

1. Copie `.env.example` vers `.env` et ajoute `GROQ_API_KEY`.
2. Lance avec `--topic "ton sujet"`.

Sans clé API, un script par défaut (Darija / FR) est utilisé.

## Script manuel (JSON)

```json
{
  "title": "Ma vidéo",
  "scenes": [
    { "text": "Première phrase.", "visual_hint": "intro" },
    { "text": "Deuxième phrase.", "visual_hint": "demo" }
  ]
}
```

```bash
python scripts/generate_video.py --script-file mon_script.json
```

## Limites

- Ce pipeline produit des **slides animés + voix neuronale** (edge-tts), pas des clips type Sora.
- Pour de la vraie vidéo générée par diffusion (WAN, etc.), il faut un GPU local ou une API cloud séparée.
