# Financial Dashboard (Next.js 14 + Tailwind + Chart.js)

A responsive financial dashboard built with **Next.js 14 App Router**, **Tailwind CSS**, and **Chart.js**. 
It includes a top navigation bar, AUM & SIP cards, stat cards, a time-range filter (3/7/10/30 days), and three charts:
- Clients **Bubble** chart
- SIP Business **Bar + Line** combo
- Monthly MIS **Multi-line** chart

https://user-images.example/screenshot.png

![UI Screenshot](./public/screenshot.png)

---

## Features
- ✅ Next.js 14 App Router
- ✅ Tailwind CSS (Dark mode toggle)
- ✅ Chart.js via `react-chartjs-2`
- ✅ Dynamic filter with mock API (`/api/data?days=...`)
- ✅ Responsive cards and charts
- ✅ Ready for Vercel/Netlify deployment

---

## Getting Started

```bash
# 1. Install deps
npm install

# 2. Run dev server
npm run dev

# 3. Open in browser
# http://localhost:3000
```

---

## Project Structure

```
financial-dashboard/
├─ .gitignore
├─ next.config.js
├─ package.json
├─ postcss.config.js
├─ tailwind.config.js
├─ public/
│  ├─ favicon.ico
│  └─ screenshot.png
├─ src/
│  ├─ app/
│  │  ├─ api/
│  │  │  └─ data/route.js         # Mock API with days filter
│  │  ├─ globals.css              # Tailwind styles
│  │  ├─ layout.jsx               # App Router root layout
│  │  └─ page.jsx                 # Dashboard page
│  ├─ components/
│  │  ├─ Charts.jsx               # Bubble, Bar+Line, Multi-line charts
│  │  ├─ FilterBar.jsx            # 3/7/10/30 day filters
│  │  ├─ Navbar.jsx               # Top nav + dark mode
│  │  └─ StatCard.jsx             # Cards (AUM/SIP/Stats)
│  └─ hooks/
│     └─ useDarkMode.js
```

---

## API

- `GET /api/data?days=3|7|10|30`  
  Returns:
  ```json
  {
    "aum": { "value": "₹5,10,000", "change": 1.5 },
    "sip": { "value": "₹1,22,000", "change": -0.5 },
    "stats": [{ "title": "Purchases", "value": 120 }, ...],
    "mis": { "labels": [...], "datasets": [...] }
  }
  ```

---

## Tailwind Setup

Already configured via `postcss.config.js`, `tailwind.config.js`, and `globals.css`.
Dark mode uses the `class` strategy; the toggle stores preference in `localStorage`.

---

## Deployment

### Vercel (recommended)
1. Push this repo to GitHub.
2. Import the repository in Vercel.
3. Framework preset: **Next.js** (auto-detected).
4. Build command: `npm run build` (default).
5. Output directory: `.next` (default).

### Netlify
- Build command: `npm run build`
- Publish directory: `.next`
- Add environment var: `NETLIFY_NEXT_PLUGIN_SKIP` (only if needed for App Router issues).

---

## Notes
- Charts show mock data and are designed to be easily replaced with real endpoints.
- The API route is local and has no external dependencies.

---

## License
MIT
