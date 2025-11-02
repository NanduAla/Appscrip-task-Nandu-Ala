# appscrip-task-nandu-ala

Netlify-ready Next.js Product Listing Page (PLP) demo.

## Features
- Next.js (Pages Router) with SSR via getServerSideProps
- Configured for Netlify using @netlify/plugin-nextjs
- Fetches products from FakeStore API
- Responsive layout, SEO meta, JSON-LD schema
- Minimal dependencies

## Run locally
1. `npm install`
2. `npm run dev`
3. Open http://localhost:3000

## Deploy to Netlify (recommended)
1. Push this repo to GitHub.
2. Create a new site on Netlify and connect your GitHub repo OR drag & drop the folder to Netlify.
3. Netlify will run `npm run build` and use the plugin to handle Next.js.
