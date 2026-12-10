# thiradesk.com

The Thiradesk marketing website: an [Astro](https://astro.build) project that builds to plain static
files (no JavaScript framework is sent to visitors). Every page lives in its own folder, so
addresses end in a slash: `/pricing/`, `/villas/`, never `.html`.

## Work on it

```bash
npm install
npm run dev      # http://localhost:4321, reloads as you edit
npm run build    # writes the finished site to dist/
npm run preview  # serves dist/ to check the build
```

Node 22 or newer.

## Where things are

- `src/views/`: the pages themselves, each in both languages. Every text is written as
  `L('English', 'Ελληνικά')`, so the two stay side by side: change one, change the other.
- `src/pages/`: the addresses. English at `/` (`villas/index.astro` is `/villas/`), Greek at `/el/`
  (`el/villas/index.astro` is `/el/villas/`); each just shows its view from `src/views/`.
- `src/i18n.js`: the language helpers (which language a page is in, the same page in the other one).
- `src/data/site.js`: shared content: navigation, **prices and plans**, the "everything included" list,
  every **FAQ** question (with tags for the pages that also show it), the contact email and the
  demo links. Change a price or an answer here and every page follows.
- `src/components/`: header, footer, the hero (sunrise + phone), phone and computer frames, the QR
  room card, plans, FAQ accordion (one open at a time), call-to-action band, contact form.
- `src/styles/site.css`: the one stylesheet, with the brand tokens at the top.
- `src/assets/screens/`: real screens of the app with the demo data (Kyma Villas, Hotel Galazio),
  captured at phone size. Astro makes resized WebP copies when it builds.
- `public/`: copied as they are: fonts (Commissioner), logos and icons, QR codes, the social image,
  `js/site.js` (menu, FAQ, contact form, the film), `.htaccess`, `robots.txt`.
- `public/video/`: the one-minute film on the home page, a vertical cut for phones and a 16:9 cut, each
  with a poster frame (`src/components/Film.astro`, listed per language in `FILMS` in `src/data/site.js`).
  Only the Greek home page shows it for now; an English cut needs its files and an `en` entry there.
  The film has no sound: it plays muted while it is on screen.

## Two languages

English at `/`, Greek at `/el/`. Each page tells search engines about its twin (`hreflang`, also in
the sitemap), and the header and footer have a switch to the other language.

Which one a visitor gets: a browser whose first language is Greek is sent from an English page to
the Greek one (`public/.htaccess`, 302; `js/site.js` does the same if the server didn't). Search
engines ask in English, so they index both. Using the switch (`?lang=en` or `?lang=el`) remembers the
choice for a year in the `td_lang` cookie, and then nobody is redirected. Sign-up and log-in links
from Greek pages open the app in Greek (`&lang=el`).

To add a page: write it in `src/views/`, then add `src/pages/x/index.astro` and
`src/pages/el/x/index.astro` that show it, and add `x/` to the redirect rule in `.htaccess`.

## The contact form

It posts to the Thiradesk app at `https://app.thiradesk.com/api/lead` (set in `src/data/site.js`),
which keeps each message, emails it to info@thiradesk.com and lists it under Demo requests in the
app's administrator panel. Buttons can pick the topic and plan: `/contact/?topic=demo&plan=pro`.

## Visit counting (Umami)

The Umami script is in `src/layouts/Base.astro` (self-hosted at analytics.makemyweb.co.uk) and only
counts on thiradesk.com (`data-domains`), not on localhost or previews. Buttons with
`data-umami-event` are counted as events: Book a demo (with where it was clicked), Live demo page,
Open demo (villas or hotel), Choose plan, and Contact sent (from `public/js/site.js`, with the
topic and plan). The home-page film sends Film started and Film watched (once each per visit, with
the language and which cut).

## Deploy

On xCloud, create a site from this repository: it recognises Astro (App type Node.js, Serving mode
Static build, Web root `dist`, build `npm run build`). Every push to `main` rebuilds the site.

`public/.htaccess` (https, www → thiradesk.com, caching, security headers and a strict
Content-Security-Policy) applies on OpenLiteSpeed or Apache. Keep styles and scripts in files, not
inline, or the policy will block them. A new outside script or address must be added to the policy
(Umami's is).

## Before going live

- Fill in the company name and address at the top of `src/pages/privacy/index.astro`.
- In the app: remove thiradesk.com from `REDIRECT_HOSTS` and set `LEADS_EMAIL`, `SITE_URL`,
  `SITE_ORIGINS` (see DEPLOY.md in the app's repository).
