# Shaadi Mubarak: 16 wedding invitation designs

Bilingual (English / Urdu) Pakistani wedding invitations built with Next.js. Every design has a scratch-to-reveal date, five wedding games, a countdown, event cards with calendar links, and a WhatsApp RSVP.

| Route | What |
| --- | --- |
| `/` | Gallery of all designs |
| `/jharoka` | The first design (lattice window) |
| `/t/<slug>` | The 15 themed designs |

Royal: `farman`, `sheesh`, `wazir`, `shalimar`, `badshahi`.
Funky: `truck`, `chai`, `lollywood`, `neon`, `basant`.
Creative: `ajrak`, `phulkari`, `hunza`, `magazine`, `qawwali`.

## Run it on your computer

Requires Node.js 20 or newer.

```bash
git clone https://github.com/Syed-Nalain/wedding-website.git
cd wedding-website
npm install
npm run dev
```

Open http://localhost:3000. Saving a file reloads the page.

To see it on your phone, join the same Wi-Fi and open `http://<your-computer-ip>:3000`. If Next.js blocks the request, add the IP to `allowedDevOrigins` in `next.config.ts`.

## Change the content: `data.json`

All names, parents, dates, venues, the WhatsApp number, phone contacts, the story and the quiz questions live in one file, `data.json` at the project root. Edit it and every design updates.

Times use the Pakistan offset, for example `2027-02-20T18:30:00+05:00`.

## Personal guest links

Add `?to=Name&seats=N`, for example `/t/truck?to=Ayesha%20Khan&seats=4`.

## Games

Dhol Taal (rhythm), Joota Chupai (find the shagun note), Mehndi Jodi (memory), Baraat Runner (one-button runner) and Know the Couple (quiz from `data.json`). Guests pick the Dulha or Dulhan side and their points add up. Scores are saved on the guest's own phone only. Showing one shared leaderboard needs a small backend (Vercel KV or Postgres).

## How a design is built

```
src/engine/            shared behaviour: entrance, scratch card, games, sections, base CSS
src/themes/<slug>.tsx  one design's text, colours for the gallery card, and SVG art
src/app/(site)/t/<slug>/
   page.tsx            the design's fonts
   theme.css           the design's look (colours, fonts, shapes, entrance art)
```

To add a design, copy a folder under `src/app/(site)/t/` and a file under `src/themes/`, then add it to `src/themes/index.ts`. The entrance is one of `tap`, `hold` or `drag` with a skin (`split`, `lift`, `tiles`, `zoom`, `fill`, `unroll`, `kite`, `cloth`).

Gallery thumbnails are in `public/previews/<slug>.jpg`.

## Deploy

Import the repo at https://vercel.com/new. No environment variables are required. Optionally set `NEXT_PUBLIC_SITE_URL` to your domain.
