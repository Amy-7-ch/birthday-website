# 💖 Birthday Love Website

A stunning, romantic birthday website with live animations, smooth interactions, and beautiful design — crafted with love.

## ✨ Features

- **Starry Night Sky** — Twinkling stars with shooting star effects
- **Floating Hearts** — Soft heart particles rising across the screen
- **Love Letter** — A beautifully styled letter section
- **Live Countdown** — Days, hours, minutes, seconds since your relationship started
- **Reasons I Love You** — 6 animated cards with heartfelt messages
- **Love Timeline** — Your relationship story beautifully visualized
- **Photo Gallery** — Beautiful gradient memory cards with lightbox
- **Wishes Carousel** — Auto-sliding birthday wishes with swipe support
- **Interactive Cake** — Blow out the candles and trigger confetti! 🎂
- **Ambient Music** — Built-in ambient tone generator
- **Cursor Trail** — Glowing cursor with heart particles on click
- **Parallax Effects** — Mouse and scroll-based parallax
- **200% Responsive** — Works on all devices from tiny phones to ultrawide screens

## 🚀 Quick Start

```bash
npm install
npm start
```

Visit `http://localhost:3000`

## 🌐 Deploy on Render

1. Push this repo to GitHub
2. Go to [Render Dashboard](https://dashboard.render.com)
3. Click **New** → **Web Service**
4. Connect your GitHub repo
5. Settings:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment**: Node
6. Click **Create Web Service**

That's it! Your site will be live in minutes. 💫

## 🎨 Customization

Edit these in `public/js/main.js`:

```js
const CONFIG = {
  relationshipStart: new Date('2024-01-01T00:00:00'),  // Your start date
  birthdayDate: 'April 19, 2026',                       // Birthday date
};
```

Edit `public/index.html` to customize:
- Your love letter message
- Timeline events
- Reasons you love her
- Birthday wishes
- Her name (replace "My Love")

## 📁 Structure

```
birthday-website/
├── server.js          # Express server (production-ready)
├── package.json       # Dependencies
├── render.yaml        # Render deployment config
├── .gitignore
├── README.md
└── public/
    ├── index.html     # Main page
    ├── css/
    │   └── style.css  # All styles
    ├── js/
    │   └── main.js    # All animations & interactions
    └── images/        # Add your photos here
```

## ❤️ Made with Love
