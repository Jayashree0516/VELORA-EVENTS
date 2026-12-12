# VELORA EVENTS

A responsive event management website for weddings, corporate gatherings, private celebrations and destination occasions. Built with React, Vite, Tailwind CSS and React Router, with original copy and event photography from Unsplash.

All application source and configuration live in this directory.

## Run locally

```bash
npm install
npm run dev
```

Vite prints a local URL after the development server starts.

## Production build

```bash
npm run build
npm run preview
```

The production site is written to `dist/`.

## Deploy

### Netlify

Set the repository **Base directory** to `frontend`, **Build command** to `npm run build`, and **Publish directory** to `dist`. The `public/netlify.toml` file includes the SPA fallback for React Router routes.

### Vercel

Set **Root Directory** to `frontend`, **Build command** to `npm run build`, and **Output Directory** to `dist`. Add a rewrite from `/(.*)` to `/` if direct route access is not already enabled.

## Editing content

- Event services and their detail page content: `src/data/services.js`
- Portfolio categories and projects: `src/data/portfolio.js`
- Gallery photography and captions: `src/data/gallery.js`
- Planning package descriptions: `src/data/packages.js`

Gallery and portfolio photographs are hosted by Unsplash. Contact enquiries and event booking requests are saved through the Flask API.

## Pages

- `/` — Home
- `/about` — About ÉLAN
- `/services` and `/services/:slug` — Services and service details
- `/portfolio` — Filterable event portfolio
- `/gallery` — Filterable photo gallery with image viewer
- `/packages` — Planning collections
- `/contact` — Contact enquiry form
- `/booking` — Event booking request form
- `/admin/login` — Administrator sign in
- `/admin` — Protected admin overview and management

## Booking API connection

The public booking form submits to `POST /api/bookings` on the Flask API. Set `VITE_API_BASE_URL` in `.env.local` when the backend is not running at `http://127.0.0.1:5000`. Copy `.env.example` to `.env.local` to configure the local default.

The Contact page remains a separate enquiry form and submits to `POST /api/enquiries`.
