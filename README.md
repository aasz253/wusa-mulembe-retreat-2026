# WUSA Mulembe Retreat 2026

Official single-page event website for the Western Kenya University Students Association (WUSA) Mulembe Retreat 2026.

**Event:** Saturday, 5 December 2026 · 10:00 AM EAT  
**Venue:** The Farm Hotel  
**Theme:** WUSA – United for a Greater Western Kenya.

## Stack

- Next.js 16 (App Router)
- React 19 + TypeScript
- Tailwind CSS 4
- Framer Motion
- Lucide React
- Google Forms attendance integration

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Updating event information

All official event details live in [`src/lib/event.ts`](src/lib/event.ts):

- Event date and 10:00 AM EAT countdown target
- Venue
- Participating counties
- Official Google Form URL and embed URL

The countdown uses the timezone-safe ISO timestamp `2026-12-05T10:00:00+03:00` and is calculated on the client after mount to avoid hydration mismatches.

## Attendance flow

Attendance is handled only by the official WUSA Google Form. The site embeds the form in the accessible attendance modal and provides an "open in a new tab" fallback. No attendance success is claimed before the form is submitted.

## Images

Optimized WebP images live in `public/images/`. Original supplied source photographs are retained in `source-assets/` and are not served by the site. The hero photograph is a free-license Pexels image used as a representative student-unity visual. Venue photography is representative and is not presented as an official photograph of The Farm Hotel.

## Deployment

Deploy with Vercel. No environment variables are required.
