# Rayan Shop — Luxury Streetwear E-Commerce

Premium luxury streetwear e-commerce website for **Rayan Shop**, inspired by Zara, Nike, and Trapstar aesthetics.

## Features

- **Full storefront**: Hero, categories, shop, best sellers, new collection, reviews, Instagram, contact, store map, footer
- **E-commerce**: Cart (panier), quantity controls, checkout with bank transfer & cash on delivery (Morocco / Errachidia)
- **Dark / Light mode** toggle with persisted preference
- **Admin dashboard** at `/admin` — add, edit, delete products, change prices, upload images
- **Responsive** mobile & desktop design
- **Animations**: Framer Motion, parallax hero, hover effects, page loader

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Lucide Icons

## Getting Started

```bash
cd rayan-shop
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Admin Access

- URL: `/admin`
- Default password: `rayan2026`

## Customization

- Update WhatsApp/phone links in `WhatsAppFloat.tsx`, `Contact.tsx`, `Footer.tsx`
- Replace Google Maps embed in `StoreLocation.tsx` with your exact coordinates
- Change admin password in `src/app/admin/page.tsx` or set `NEXT_PUBLIC_ADMIN_PASS`

## Project Structure

```
src/
  app/          # Pages & API routes
  components/   # UI sections
  context/      # Cart & theme state
  lib/          # Types & product helpers
data/
  products.json # Product database
```

## License

Private — Rayan Shop © 2026
