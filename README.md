# Royal Wedding Rides & Tours — Client Demo Website

> *Where Luxury Meets Elegance*

A seven-page, static client-demonstration website for Royal Wedding Rides & Tours, a Sri Lankan tourism and luxury transportation business. Built with plain HTML5, CSS3 and vanilla JavaScript. No build step, no backend, no database and no environment variables.

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `tours.html` | Tours (six sample itineraries with detail modal) |
| `destinations.html` | Destinations gallery (8 places) |
| `wedding-cars.html` | Wedding Cars |
| `luxury-rides.html` | Luxury Rides |
| `about.html` | About |
| `contact.html` | Contact (validated demo enquiry form) |

## Project structure

```
royal-wedding-rides-tours/
├── index.html
├── tours.html
├── destinations.html
├── wedding-cars.html
├── luxury-rides.html
├── about.html
├── contact.html
├── css/style.css        # All styling (responsive, brand palette)
├── js/main.js           # Mobile menu, scroll reveal, form validation
├── js/tours.js          # Tour data + "View Details" sample itinerary modal
├── images/              # Optimised JPEGs (destinations/, tours/, vehicles/)
├── vercel.json          # Clean URLs for Vercel
└── README.md
```

## Before the client sees it: placeholders to replace

- **Phone, WhatsApp, email and physical address** — shown as `[... to be confirmed]` in `contact.html`.
- **Sample content** — tours, itineraries, destination descriptions and vehicle categories are illustrative.
- **Images** — the photographs are sample imagery. Replace them with the client's own photography or properly licensed images. Vehicle photos are *not* confirmed company-owned vehicles; update them once the client supplies its fleet.
- **Contact form** — it is a demonstration only. It validates input and shows a confirmation message, but it does not send or store anything. A real form would need a form-handling service (for example, a provider with a free tier) or a small serverless function, which are outside this demo's scope.

## Run locally

No installation is needed. Either:

1. Double-click `index.html` to open it in a browser, or
2. Serve the folder with any static server, for example:

```bash
cd royal-wedding-rides-tours
npx serve .        # or: python3 -m http.server 8000
```

## Deploy to Vercel via GitHub

### 1. Create a GitHub repository
1. Sign in at [github.com](https://github.com) and click **New repository**.
2. Name it, for example, `royal-wedding-rides-tours`. Choose **Public** or **Private**, and do **not** tick "Add a README" (this project already has one).
3. Click **Create repository**.

### 2. Upload the project
Option A — via the browser:
1. On the new repository page, click **uploading an existing file**.
2. Drag the *contents* of the `royal-wedding-rides-tours` folder (the HTML files, `css/`, `js/`, `images/`, `vercel.json`, `README.md`) into the window.
3. Click **Commit changes**.

Option B — via Git on your computer:
```bash
cd royal-wedding-rides-tours
git init
git add .
git commit -m "Initial client demo"
git branch -M main
git remote add origin https://github.com/<your-username>/royal-wedding-rides-tours.git
git push -u origin main
```

### 3. Import into Vercel
1. Go to [vercel.com](https://vercel.com) and sign in (the free Hobby plan is sufficient).
2. Click **Add New… → Project**.
3. Click **Import** beside your GitHub repository. If it does not appear, click **Adjust GitHub App Permissions** and grant access to the repository.
4. Configure the project:
   - **Framework Preset:** *Other* (no framework is needed).
   - **Root Directory:** leave as `./` (the repository root).
   - **Build Command:** leave empty.
   - **Output Directory:** leave empty.
   - **Install Command:** leave empty.
   - **Environment Variables:** none required.
5. Click **Deploy**. Vercel gives you a live URL such as `https://royal-wedding-rides-tours.vercel.app`.

### 4. Updates
Every commit pushed to the `main` branch redeploys the site automatically.

### 5. Optional: custom domain
In the Vercel project, go to **Settings → Domains**, add the client's domain and follow the DNS instructions shown.

## Accessibility & quality notes

- Semantic landmarks, skip link, labelled form fields and visible focus styles.
- The layout has no horizontal scrolling at mobile (390px) or desktop (1366px) widths.
- Colour contrast should be checked with a tool such as WebAIM's Contrast Checker before final sign-off.
- Reduced-motion preference is respected for scroll reveals and smooth scrolling.
- Images use descriptive `alt` text and lazy loading (except the hero images).

## Brand palette

| Name | Hex |
|---|---|
| Deep evergreen | `#103B34` |
| Warm ivory | `#FAF7EF` |
| Antique gold | `#C6A76B` |
| Dark charcoal | `#242424` |
| White | `#FFFFFF` |

Typography: Playfair Display (headings) and Inter (body), loaded from Google Fonts. If the fonts are unavailable, the site falls back to Georgia and system sans-serif.

## Licence / credits

Sample content and imagery for client presentation only. Replace all imagery with licensed photography before any public launch.
