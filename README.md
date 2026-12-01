# TIMS TECH

Responsive storefront for smartphones, accessories, gadgets, and technical services.

## Requirements

- Node.js 20 or newer
- npm

## Run locally

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Production checks

```bash
npm run lint
npm run build
npm start
```

## Pages

- `/` - home and category discovery
- `/shop` - product catalogue and search
- `/shop/[slug]` - product details
- `/services` - service information and enquiry form
- `/contact` - contact options and enquiry form
- `/cart` and `/checkout` - cart review and order enquiry
- `/wishlist` - saved products

Product images and catalogue prices are currently demonstration content. The site does not collect payments; order details are sent to TIMS TECH through WhatsApp for confirmation.

## GitHub

Add the GitHub repository as the `origin` remote, then commit and push the `main` branch:

```bash
git remote add origin <repository-url>
git add -A
git commit -m "Prepare TIMS TECH storefront"
git push -u origin main
```
