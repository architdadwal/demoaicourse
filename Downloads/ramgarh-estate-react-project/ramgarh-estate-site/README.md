# The Ramgarh Estate — React website

A responsive five-page React + Vite website for The Ramgarh Estate, Malla Ramgarh, Uttarakhand.

## Pages
- `/` Home
- `/about` Estate story, on-property experiences and nearby destinations
- `/stay` Rooms, amenities and dining
- `/moments` Filterable lifestyle/photo gallery
- `/contact` Booking enquiry form

## Run locally
```bash
npm install
npm run dev
```
Build for production:
```bash
npm run build
npm run preview
```

## WhatsApp enquiry
The contact form validates dates and opens WhatsApp with the guest's name, phone, email, dates, party size, room preference and message prefilled. The owner number is configured in `src/main.jsx` as `PHONE='919068188807'` from the supplied estate document. Guests must tap **Send** in WhatsApp to deliver the enquiry. This is a free enquiry flow, not a live availability system or confirmed booking engine.

## Content basis
Property descriptions, room categories and listed room features, meal times, check-in/out, extra-person policy, contact details and nearby destinations are based on the supplied TRE_Document.pdf and room PDFs. Distances/travel times are approximate values reproduced from the property document. No room rates were supplied, so none are invented.

## Before publishing
- Confirm the owner WhatsApp number is still correct.
- Confirm current room inventory, occupancy, amenities and policies.
- Add a Google Maps pin / directions link if the owner provides the exact map pin.
- Add social links and favicon if desired.
- Check all photos and captions against the final approved property image set.

## Notes
No Tailwind CSS. No paid booking service, backend, database, payment collection or online availability sync is used.
