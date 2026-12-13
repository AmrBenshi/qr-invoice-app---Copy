# Invoice QR Generator — UI Variant

An alternative invoice QR generator interface with editable invoice fields, a summary panel, and QR image export.

## Features

- Invoice data entry
- QR code rendering
- Invoice number, date, and amount summary
- Downloadable QR image

## Tech Stack

React 19 · Vite · JavaScript · qrcode.react

## Project Structure

- `src/App.jsx` — invoice fields, summary, and QR generation
- `src/main.jsx` — application entry point
- `src/App.css` and `src/index.css` — styling

## Getting Started

```bash
git clone https://github.com/AmrBenshi/qr-invoice-app---Copy.git
cd qr-invoice-app---Copy
npm ci
npm run dev
```

Open the local URL printed by the development server. Use a compatible Node.js version.

## Build

```bash
npm run build
```

## Related project

See [QR Invoice App](https://github.com/AmrBenshi/qr-invoice-app) for the related implementation.

## Project Status

An alternative interface, not a validated tax-invoicing or payment system. Do not share QR codes containing sensitive invoice data. Setup and runtime compatibility should be verified locally.

## Developer Portfolio

Amr Benshi — [GitHub](https://github.com/AmrBenshi) · [Portfolio](https://amr-benshi.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/amrbenshi)
