# Bala Mano Vikasa Kendra — website (front-end)

Static website built with Next.js 16, Tailwind CSS 4 and TypeScript, from `BMVK_Website_Proposal.pdf`.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out — upload to any static host (Vercel, Netlify, etc.)
```

## Where things are

| What | Where |
| --- | --- |
| School facts, contact, menu | `content/site.ts` |
| Facilities (tabs and cards) | `content/facilities.ts` |
| Class ladder, programmes | `content/programmes.ts` |
| Achievements | `content/achievements.ts` |
| Team, testimonials, events, gallery | `content/*.ts` |
| Colours and fonts | `app/globals.css` (`@theme`) |
| Pages | `app/**/page.tsx` |

All content is in typed files under `content/`, so a CMS (for example Sanity) can replace them later without changes to the page design.

## Adding real photos

Every photo slot uses `<Placeholder>` (`components/ui/Placeholder.tsx`). Put the photo in `public/photos/` and set the `photo` / `src` field in the content file, for example `photo: "/photos/speech-room.jpg"`. The frame keeps the same size, so the layout does not move. Remove location data from every photo first.

## Open items

See `CONFIRM.md` for facts and content the school must confirm.

## Accessibility

- Target: WCAG 2.1 AA. Base text is 18px, with an A / A+ text-size toggle.
- Small text on teal uses `marigold-light` (#f8c983) for 4.5:1 contrast. Marigold buttons use dark text.
- All animation stops when the visitor's system asks for reduced motion.
- The enquiry form opens the visitor's email app (front-end only). To send directly, post the same fields to a form service.
