# OneDent Dental Clinic - Web Application

Production-ready, PWA-enabled React (Vite) site for **OneDent Dental Clinic**, led by **Dr. Siddhi Nandgaonkar Patekar**.

## Setup

```bash
npm install
npm run dev       # development server
npm run build     # production build -> dist/
npm run preview   # preview production build
```

## Deployment
Works on Netlify, Vercel and Cloudflare Pages. SPA fallback is configured via `public/_redirects`.

## Editing content
Clinic info, services and reviews live in `src/utils/constants.js`. Photos are in `src/assets/clinic-photos.js` (replace the placeholder Unsplash URLs with your own clinic photos in `public/images/`).
