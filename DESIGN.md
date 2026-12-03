# Design plan: "Jharoka" wedding invitation

One original theme, built to be the first template of a larger product. Everything is data-driven so a second theme or a second couple is a new file, not a rewrite.

## 1. Concept

A **jharoka** is the carved balcony window of Mughal and Rajput architecture. The guest receives a link and sees a lit window set in a dark stone wall. They open its jali (lattice) shutters by tapping or dragging, warm light floods out, and the night courtyard with the couple's names appears.

Why this and not an envelope or doors:
- Competitors mostly use envelopes, wax seals, doors, books and bows. A lit lattice window is a distinct first impression.
- The lattice does real work: warm light shows through the star-shaped cut-outs *before* the guest opens it, which invites the touch.
- It belongs to the region (jali, fanoos, cusped arch, dome silhouettes) without copying any competitor's artwork.

Story arc, mapped to scroll: **Night** (hero) -> **Paper** (the invitation, families, ayah) -> **Counting** -> **Three celebrations** -> **Their story** -> **Reply** -> **Dua**.

## 2. Visual system

| Token | Value | Use |
|---|---|---|
| night-950 / 900 / 800 | #050d0b / #08130f / #0c1f1a | Hero, footer, entrance wall |
| emerald-800 / 700 | #0f3a30 / #14503f | Shutters, countdown, story |
| gold-200 / 300 / 400 / 500 / 700 | #f2e2b0 / #e6cd8a / #d4b062 / #c19a45 / #8a6a26 | Lines, foil text, ornaments |
| ivory-50 / 100 / 200 | #fdf9ef / #f8f0de / #efe3c7 | Paper sections |
| rose-700 / 600 / 400 | #7a1c33 / #9b2a45 / #d36b84 | Barat card, petals |
| marigold-500 / 300 | #eaa02f / #f6cf7a | Mehndi card |

Per-function colour: **Mehndi** = marigold on cream with green ink. **Barat** = crimson with gold. **Walima** = deep emerald with ivory and gold. The guest knows which function they are reading about by colour alone.

Type:
- Display: Cormorant Garamond (400-700, italic). Elegant, high contrast, free.
- Script (names only): Pinyon Script. Formal copperplate. Not Great Vibes, which is already on competitors.
- Body/labels: Jost, small caps with wide tracking for labels.
- Urdu: Noto Nastaliq Urdu, line-height 2.1, never letter-spaced, never split into letters, never gradient-clipped (clips descenders).
- Bismillah and the ayah: Amiri (Naskh).

Ornament library (all generated SVG, no image files, so the page is tiny and re-colourable):
- 8-point star lattice tile (jali), 16-point star medallion
- cusped arch generator (same function draws the window, the wall rims, the glow shape and the clip)
- onion dome, minaret, chhatri, crenellation generators for the skyline (3 depth layers)
- fanoos (lantern), crescent moon, seeded star field
- three flowers: marigold, rose bloom, lotus (ring-of-petals generator)
- divider with star, scalloped section edge (pointed-arch row)

## 3. Motion spec

Entrance (guest action required, so audio can start):
1. Idle: lanterns sway, flame flickers, latch pulses a ring, warm light glints through the lattice.
2. Tap latch, tap anywhere on the window, or drag either way. Drag maps 1:1 to shutter angle (`--o` 0..1). Release past 30% completes, below springs back.
3. Open (1.15s, ease-in-out): shutters rotate inward on real 3D hinges (+/-102deg), latch spins away, 25ms haptic, music fades in.
4. Flood (1.5s): a gold radial light expands over the wall, the wall fades behind it, the hero is revealed underneath.
5. Hero stagger (~0.15s steps): Bismillah, "together with their families", first name writes on (left-to-right clip wipe, right-to-left in Urdu), ampersand, second name, date, place, guest tag, scroll cue. Then a slow foil shimmer on Latin names.
6. Petals begin to drift (14 on phones, 24 on desktop, canvas, DPR 1).

Scroll: sections rise 26px and fade in once (IntersectionObserver). Event cards stack and slide over each other on tall phones (CSS `position: sticky`). Countdown rings tick every second.

Rules:
- `prefers-reduced-motion`: no 3D swing timeline, no petals, no loops. One tap still required to start audio.
- Only `transform`/`opacity` animate, except the countdown ring (stroke-dashoffset, tiny).
- The window wall SVG is about 3.2x the frame wide, not full-screen at huge scale, so no giant GPU layer.
- Page content is `inert` until opened. Latch is a real `<button>`. Entrance is a labelled dialog.

## 4. Information design

Sections, in order: Entrance, Hero, Invitation (families, ayah), Countdown, Celebrations (3 cards), Story, RSVP, Footer.

Each celebration card: arch top with its flower, name, day number, weekday and month, time, venue and area, dress code, note, **Open map**, **Add to calendar** (.ics, works on iOS/Android/desktop) and **Google Calendar**.

RSVP: name, yes/no, seats (capped by the guest link), which functions, message. Sends a pre-written WhatsApp message in the guest's current language. This matches how the market works and needs no backend yet.

Personal links: `/?to=Khala%20Rubina%20%26%20family&seats=4` shows "For Khala Rubina & family" on the entrance, a reserved-seats tag in the hero, and prefills RSVP. The text is length-limited, control characters are stripped, and React escapes it.

Bilingual: both languages are in the HTML. A `data-lang` attribute on `<html>` (set by a tiny inline script before first paint, remembered in localStorage) shows one. Switching costs no re-render. `dir="rtl"` flips layout, so all CSS uses logical properties.

## 5. Architecture (Vercel)

- Next.js 16 App Router, TypeScript, plain CSS. No UI or animation library, so the JS stays small.
- Server components render all content as static HTML. Client islands: entrance shell, countdown, calendar buttons, RSVP, language toggle, music, petals.
- Statically prerendered, so served from the CDN. Personal links need no server because guest data is read in the browser from the query string.
- `opengraph-image.tsx` makes the WhatsApp preview image at build time.
- `robots: noindex` and `X-Robots-Tag` because invitations are private.
- Couple, events and copy live in `src/data/invite.ts`. Later: `src/app/[slug]/page.tsx` loads a different data object.
- No env vars needed. Optional `NEXT_PUBLIC_SITE_URL` for absolute OG URLs (Vercel's `VERCEL_PROJECT_PRODUCTION_URL` is used automatically).

## 6. Budgets and checks

- First view (entrance) should paint with HTML and CSS only. Fonts swap. No images.
- Target: under 120 KB JS gzipped on the first load. Check with `next build` output.
- Test at 360x640 (small Android), 390x844 (iPhone), 1440x900.
- Not yet verified on real devices. Needs a phone pass: audio start on iOS, vibration (Android only), Nastaliq rendering.

## 7. Known gaps (deliberate for v1)

- No persistent RSVP storage. WhatsApp message only. Add Vercel Postgres or KV later.
- Music is generated in the browser (soft plucked notes over a drone) as a copyright-free placeholder. A real track can be set in `data.music.src`.
- All names, venues, phone numbers and copy are fictional placeholders.
- Urdu copy and the ayah must be proofread by a native speaker before this is sold.
