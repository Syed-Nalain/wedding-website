# Jharoka: wedding invitation site

Bilingual (English / Urdu) wedding invitation built with Next.js. Design notes are in `DESIGN.md`.

## Run it on your computer

Requires Node.js 20 or newer (https://nodejs.org).

```bash
git clone https://github.com/Syed-Nalain/wedding-website.git
cd wedding-website
npm install
npm run dev
```

Open http://localhost:3000. The page reloads when you save a file, so there is no need to deploy to see changes.

To see it on your phone while developing, connect the phone to the same Wi-Fi, find your computer's local IP address, and open `http://<that-ip>:3000`. If Next.js blocks the request, add the IP to `allowedDevOrigins` in `next.config.ts`.

## Edit the content

All names, dates, venues and the WhatsApp number are in `src/data/invite.ts`.

## Personal guest links

Add `?to=Name&seats=N`, for example `/?to=Ayesha%20Khan&seats=4`.

## Deploy

Import the repo at https://vercel.com/new. No environment variables are required. Optionally set `NEXT_PUBLIC_SITE_URL` to your domain.
