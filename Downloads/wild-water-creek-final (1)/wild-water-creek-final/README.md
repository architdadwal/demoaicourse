# Wild Water Creek (final)

Adventure-tour style website for Wild Water Creek, Bhikiyasain and Pancheshwar.
React 18 + Vite + React Router (HashRouter). Pages are lazy-loaded and all photos are WebP with thumbnails.

    npm install
    npm run dev       # local preview
    npm run build     # production build in /dist

## Edit content
- `src/data.js`: WhatsApp number (`WA`, country code, no +), camps, experiences, blog posts, gallery captions, camp details.
- `src/extra.js`: trips and packages, "why us", stats, booking steps, FAQ. Trip durations and levels are suggestions; edit them to match real offerings.
- `src/styles.css`: colors are variables at the top (`--forest`, `--gold`, `--cream` ...).
- `src/assets/images/` (full size) and `src/assets/images/t/` (thumbnails): keep the same file names.

## Pages
Home `#/`, Trips `#/trips`, Trip detail `#/trips/:id`, Camps `#/camps`, Camp detail `#/camps/:id`, Gallery `#/gallery`, Journal `#/journal`, Article `#/journal/:id`, Contact `#/contact`.

## Deploy
Upload `dist` to Netlify, Vercel or any static host. Hash routing needs no server rules.
