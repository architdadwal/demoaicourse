# Nandini Homestay — Full React Demo

A multi-page Vite + React website demo for a homestay in Ranikhet, Uttarakhand.

## Pages
- Home
- Rooms & Rates
- Experiences
- Gallery (filterable)
- Booking enquiry
- Contact & location

## Run locally
```bash
npm install
npm run dev
```
Build:
```bash
npm run build
npm run preview
```

## Demo-only content — replace before publishing
- WhatsApp number in `src/App.jsx`: `PHONE = '919876543210'` (fictional placeholder).
- Room rates: ₹2,400 / ₹3,200 / ₹4,500 per room per night (illustrative only).
- Room names, guest capacities, facilities and meal descriptions are sample content.
- Location is shown at town level: Ranikhet, Uttarakhand. Add the exact property address and verified map pin.
- Photos are third-party illustrative Ranikhet-area / mountain-stay reference images, not verified photos of Nandini Homestay. Confirm usage rights and replace with owner-approved images before public launch.

## Booking flow
Guest enters name, phone, dates, guest count, rooms and a note. The form calculates an indicative estimate and opens WhatsApp with all details prefilled. The guest must tap **Send** in WhatsApp. The website does not automatically send messages or confirm room availability.

## Main customisation
- Change contact number: `PHONE` in `src/App.jsx` (digits only, include country code).
- Change prices and room data: `rooms` array in `src/App.jsx`.
- Change photos: `IMG` object in `src/App.jsx`.
- Theme: CSS variables at the top of `src/style.css`.
