# ROYAL SPICE — Digital Menu Book

A multi-page, 3D book-themed QR digital menu built with **React**, **Vite**, **Bootstrap**, custom 3D CSS animations, and **Google Sheets** as the live menu and restaurant data source.

## Connected Google Sheet
- **Spreadsheet URL**: https://docs.google.com/spreadsheets/d/1Wjid-bQYIgRX0Lq_CZxjca-KHAD-NbF0Nt2HPocu34c/edit
- **Tabs**:
  - `Menu` (`category`, `name`, `description`, `price`, `image`, `non_veg`, `available`)
  - `Restaurant` (`field`, `value`)

> **Important for Live Browser Sync**: In Google Sheets, click **Share → General access → Anyone with the link (Viewer)** (or **File → Share → Publish to web → CSV**) so customer phones scanning your QR code can fetch live updates directly from Google Sheets without logging in.

## Features
- **3D Interactive Book Theme**:
  - **Desktop**: Two-page open book spread with smooth 3D leaf-flipping animations (`rotateY(-180deg)`), layered deckle paper edges, inner spine shadow, corner page-peel buttons, and keyboard arrow navigation.
  - **Mobile**: Single-page 3D page-turning book with touch swipe gestures (`swipe left/right`), chapter bookmark tabs, and tactile page navigation.
- **Multi-Page Editorial Structure**:
  1. Embossed Burgundy & Gold Front Cover
  2. Chef’s Foreword & Interactive Menu Index
  3. Starters
  4. Tandoor & Kebabs
  5. Biryani
  6. Main Course
  7. Breads & Desserts
  8. Visit & Contact (address, clickable `tel:` phone, opening hours, Google Maps directions)
  9. Embossed Back Cover (`"Thank you for dining with us!"`)

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```
