import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { InstagramIcon } from "./icons/InstagramIcon";

const quickLinks = [
  { href: "#home", label: "Home" },
  { href: "#shop", label: "Shop" },
  { href: "#categories", label: "Categories" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-primary)] py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link
              href="#home"
              className="font-display text-3xl tracking-widest text-[var(--text-primary)]"
            >
              RAYAN SHOP
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
              Premium luxury streetwear brand from Errachidia, Morocco. Elevate your
              street style with curated fashion, sneakers, and accessories.
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href="https://instagram.com/rayanshop"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center border border-[var(--border)] transition-colors hover:border-[var(--accent-red)] hover:text-[var(--accent-red)]"
                aria-label="Instagram"
              >
                <InstagramIcon size={18} />
              </a>
              <a
                href="https://wa.me/212600000000"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center border border-[var(--border)] transition-colors hover:border-[#25d366] hover:text-[#25d366]"
                aria-label="WhatsApp"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>
          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-primary)]">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-red)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/admin"
                  className="text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-red)]"
                >
                  Admin
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-primary)]">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
              <li>Errachidia, Morocco</li>
              <li>
                <a href="tel:+212600000000" className="hover:text-[var(--accent-red)]">
                  +212 600 000 000
                </a>
              </li>
              <li>
                <a
                  href="mailto:contact@rayanshop.ma"
                  className="hover:text-[var(--accent-red)]"
                >
                  contact@rayanshop.ma
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] pt-8 md:flex-row">
          <p className="text-xs text-[var(--text-muted)]">
            © {new Date().getFullYear()} Rayan Shop. All rights reserved.
          </p>
          <p className="text-xs text-[var(--text-muted)]">
            Luxury Streetwear · Morocco
          </p>
        </div>
      </div>
    </footer>
  );
}
