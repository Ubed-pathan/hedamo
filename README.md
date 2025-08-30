# Hedamo Product Showcase

Card-based product details with Next.js 14 + Tailwind CSS v3.

![Homepage](./public/homepage.png)
![Product Page](./public/productpage.png)

## Live Demo

https://your-vercel-live-url.example (replace with your deployed link)

## About

- Clean product preview grid + Samsung Weather–style modular detail cards
- Dark mode, subtle animations, search on homepage, section filters on details
- Local data in JSON, local images in `public/`

## Folder Structure

- `app/`
	- `layout.tsx` (global shell, theme toggle)
	- `page.tsx` (home grid + search)
	- `product/[id]/page.tsx` (details view with filter chips)
- `components/`
	- `Card.tsx`, `ThemeToggle.tsx`
	- `cards/` (Features, Nutrition, Specs, Traceability, Price, Reviews)
	- `product/` (ProductSummaryCard, ProductDetailHeader, ProductGrid, DetailsFilters)
- `data/products.json` (dummy products)
- `public/` (images: honey.jpg, tea.jpg, oil.jpg, chocolate.jpg, butter.jpg, oats.jpg, homepage.png, productpage.png)
- `tailwind.config.js`, `next.config.js`

## Quick start

```bash
npm install
npm run dev
```

## Build

```bash
npm run build && npm start
```
