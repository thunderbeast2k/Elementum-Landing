# Elementum — Figma to React

A pixel-close implementation of the Elementum landing page Figma design, built as part of the Websiteble Global ReactJS internship assignment.

## 🔗 Links

- **Figma Design:** https://www.figma.com/design/0K35IOZ4Qwqur0b9o2PXlN/Assignment?node-id=0-1
- **Live Demo (Vercel):** *(deploy to get URL)*

## 🛠 Tech Stack

- **React 18** (via Vite)
- **Framer Motion** — scroll-reveal & micro-animations
- **Vanilla CSS** — CSS Custom Properties, responsive media queries
- **Google Fonts** — Playfair Display (display headings) + DM Sans (body)

## ✨ Features

- **All sections from Figma:**
  - Header with logo, nav links, online status indicator, "Start a project" CTA
  - Hero with large headline, avatar row social proof, decorative ring animation
  - Features / Studio — 3 alternating rows with custom visual components
  - Services — numbered rows with category, title, tags, and arrow CTA
  - Testimonials — card grid with star ratings + stats bar
  - Footer (green) — CTA, newsletter signup, 3-column link grid
- **Full responsiveness** — mobile (375px), tablet (768px), desktop (1280px+)
- **Scroll-reveal animations** via Framer Motion `whileInView`
- **Mobile hamburger menu** with animated open/close
- **ScrollToTop button** with smooth scroll
- **Online/Offline status indicator** in navbar
- **Hover micro-interactions** — arrow movement, card lift, button states

## 📁 Project Structure

```
src/
├── components/
│   ├── Header/         Header.jsx + Header.css
│   ├── Hero/           Hero.jsx + Hero.css
│   ├── Features/       Features.jsx + Features.css
│   ├── Services/       Services.jsx + Services.css
│   ├── Testimonials/   Testimonials.jsx + Testimonials.css
│   ├── Footer/         Footer.jsx + Footer.css
│   └── ScrollToTop/    ScrollToTop.jsx + ScrollToTop.css
├── App.jsx
├── App.css
├── main.jsx
└── index.css           (global CSS + design tokens)
```

## 🚀 Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173`

## 📦 Build

```bash
npm run build
```

## 🌐 Deploy to Vercel

1. Push to GitHub
2. Import repo in Vercel
3. Framework: **Vite** — auto-detected
4. Click Deploy
