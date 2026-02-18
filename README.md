# Fruitables — Fresh Grocery Storefront

Interactive grocery storefront built with React 19, Vite, Tailwind CSS v4, and a persistent shopping basket.

## Features

- **Search & Category Filtering**: Filter produce by category (`Vegetables`, `Fruits`, `Organic`, `Dairy`), search query, and price/rating sort.
- **Persistent Basket & Promo Codes**: `localStorage`-backed cart drawer (`<dialog>`) with quantity controls and `FRESH10` / `ORGANIC15` promo calculation.
- **Unit Tests**: Automated coverage for cart calculations and catalog filters via `node --test`.

## Scripts

```bash
cd my-project
npm install
npm run dev
npm run lint
npm test
npm run build
```
