# Igloo Ads website

**The website of Igloo Ads, a digital marketing and video production company in Coimbatore.**

[Live site](https://iglooadswebs.vercel.app)

![Intro, brand logos and latest reels](docs/screenshot.png)

## Features

- Opening sequence built like a camera take, with the wordmark shrinking into the header on scroll
- Reel grid with muted previews and a full-size player with sound
- Team intro that moves past each person's card as you scroll
- Enquiry form that needs no server or API key, plus a WhatsApp button
- Reduced motion support

## Tech stack

Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4. Motion is plain CSS (transitions, keyframes,
scroll-driven animations) plus a few small client components, with no animation library. ffmpeg and Python
prepare the videos and photos.

## Run

Requires Node 20.9 or newer.

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
```

```bash
npm run start
```

Lint and type check:

```bash
npm run lint
```

```bash
npm run typecheck
```

### Static export

The site is fully static. To produce plain HTML in `out/` for any static host:

```bash
STATIC_EXPORT=1 npm run build
```

In export mode `next/image` serves the images as they are (the photos are already resized by the media
script), and the cache headers in `next.config.ts` are not applied.

## Deploy (Vercel)

1. Merge this work into the branch you want live (usually `main`) and push it to GitHub.
2. Go to vercel.com, sign in with GitHub, choose Add New, Project, and import `iglooads_webs`.
   If the repository is not listed, use Adjust GitHub App Permissions to give Vercel access to it.
3. Keep the detected settings: Framework Preset Next.js, Root Directory `./`, default build and
   output commands. Do not set `STATIC_EXPORT`, so `next/image` can optimize photos and logos.
4. Optionally, under Environment Variables add `NEXT_PUBLIC_SITE_URL`.
5. Click Deploy. You get a `*.vercel.app` URL in about a minute.
6. Custom domain: Project Settings, Domains, add your domain and create the DNS records Vercel shows
   at your domain registrar. The site address defaults to `https://iglooads.in` (`src/lib/site.ts`);
   for a different domain, set `NEXT_PUBLIC_SITE_URL` and redeploy.

After that, every push to the production branch deploys automatically, and other branches get preview
URLs. `NEXT_PUBLIC_*` values are baked in at build time, so redeploy (Deployments, Redeploy) after
changing them.

## Contact and enquiries

The contact section (`src/components/Contact.tsx`) has an enquiry form (name, e-mail, phone,
organisation, project), a one-tap WhatsApp button for the first phone number, both phone numbers and
the e-mail address. Phone numbers, e-mail, Instagram and GSTIN live in `src/lib/content.ts`.

The form needs no server or API key: it posts to FormSubmit (formsubmit.co), which forwards each
enquiry to `EMAIL`. The very first enquiry makes FormSubmit send an activation e-mail to that inbox:
open it and click the activation link once, after which every enquiry arrives as an e-mail. Send a
test enquiry from the live site right after deploying to do this. If sending fails, the form asks
the visitor to try again or use WhatsApp.

Optional: `NEXT_PUBLIC_SITE_URL` (default `https://iglooads.in`, set in `src/lib/site.ts`) sets the base URL for social share
metadata.

## Team photos

The team section (`src/components/Team.tsx`; names, roles, Instagram links and the closing
paragraph in `TEAM` and `TEAM_STORY` in `src/lib/content.ts`) shows a row of portrait cards. "Play the team intro" opens an
optional full-screen fly-through: scrolling inside it moves a camera forward past each person's
card to the next, in the order of `TEAM`, then to the paragraph. It closes with the X, Esc or the
button at the end, and the page never pins. With reduced motion the intro's cards are stacked.

The cards are made by `scripts/team_photo.py` from the original photos in `assets/team` (which it
only reads). It cuts each person out of their background, scales them so the faces match, grades
everyone to the same black and white look and writes `public/media/team-card-<name>.jpg`. To redo
them, for example with a new photo:

```bash
pip install "rembg[cpu]" pillow pillow-heif
python3 scripts/team_photo.py
```

Each person's eye line, chin and face centre are measured by hand at the top of the script. A new
photo needs new measurements there.

## Opening sequence

The first screen is staged like a camera take (`src/components/Hero.tsx`, styles under "Opening
sequence" in `src/app/globals.css`):

1. An indigo viewfinder with corner marks and a blinking amber REC light.
2. Each letter of IGLOO ADS spins through a blurred strip of other letters and locks in place.
3. The REC dot grows into a circle that wipes in the cream page, led by an amber ring.
4. On scroll, the wordmark shrinks into the header logo, and the header slides in.
5. On phones: nothing moves for the first 48px of scroll, then the wordmark shrinks into the
   header straight away (ease-out). The intro sits just under the opening and comes in once the
   wordmark is 20% into its glide: heading, then paragraph, then buttons. It hides again a little
   before that point when scrolling back up. Settings are at the top of
   `src/components/HeroMorph.tsx`.

On phones the wordmark sits on two full-width lines. With reduced motion turned on, the final
cream page shows straight away with no spin, wipe or morph.

## Media

Originals live in `assets/` and are never modified or served. Web copies are generated into
`public/media/` with ffmpeg:

```bash
npm run media
```

To regenerate everything, even files that already exist:

```bash
bash scripts/optimize_media.sh --force
```

Per reel it creates:

| File | Use |
| --- | --- |
| `<name>-card.mp4` | 640px, muted, crf 26, faststart. Autoplaying grid card. |
| `<name>-1080.mp4` | Up to 1080px, with audio, crf 24, faststart. Lightbox. |
| `<name>-poster.jpg` | 480px poster frame. |

It also resizes the stock photos in `assets/stock/` to `service-*.jpg` for the What we do cards, copies
the Open Graph image and makes `icon-192.png`. Which videos are reels is set at the top of
`scripts/optimize_media.sh`. The reel list, brand names and Instagram links are in `REELS` in `src/lib/content.ts`.

The What we do photos are from Unsplash, free for commercial use under the Unsplash License.
Photographer credits are in `assets/stock/CREDITS.md`. To swap one, replace the file in `assets/stock/`
(same name) and run `bash scripts/optimize_media.sh --force`.

Logos are imported straight from `assets/logos/wall/` by `next/image` (files are 2x, shown at half size).

## Project layout

- `src/app/` : layout (fonts, metadata), global styles and design tokens, home page
- `src/components/` : one component per section, plus `SplitLetters` (per-letter type with hover pops
  and the letter spin), `HeroMorph` (wordmark shrinks into the header logo on scroll) and
  `RevealFallback` (scroll reveal for browsers without `animation-timeline`)
- `src/lib/content.ts` : copy, links, reel list and placeholders in one place
- `scripts/optimize_media.sh` : media pipeline
- `design/` : the approved design canvas (`Main.dc.html` desktop, `Mobile.dc.html` 390px). Reference
  only, not deployable.

## Brand

- Indigo `#282B4A`, deep indigo `#1D1F38`, cream `#EEEBDA`, card cream `#F6F4E8`, border `#DCD8C2`,
  amber `#F2B661`, orange `#C9581E` (big type only), mid blue `#4A4F82` and `#5A5FA8`
- Fonts: Bebas Neue (logo, labels), Anton (big type, numbers), Bricolage Grotesque (headings),
  Fraunces (quotes), Poppins (body)

## Placeholders to fill

All in `src/lib/content.ts` unless noted.

- Results (300K+ views, 3x growth, 6+ brands served): `RESULTS` (`to`, `suffix`, `label`, `line`). The centred numbers count up when the card scrolls into view, with a short line of text under each (`src/components/StatCard.tsx`). Only publish real, verifiable numbers.
- Intro paragraph under the hero: `src/components/Intro.tsx`

## What I learned

- CSS scroll-driven animations can replace an animation library, but they need a fallback for browsers
  without `animation-timeline`.
- A video grid stays light when each reel has a small muted preview, and the full version loads only when opened.

## Rights

All rights reserved. The code, brand, photos and videos are not licensed for reuse. Brand logos belong to
their owners.
