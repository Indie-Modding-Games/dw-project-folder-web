# Project Folder website

The public page of Project Folder, served at
<https://project-folder.com/>. React, TypeScript and Vite; every language is
prerendered to plain HTML and works without JavaScript.

## Run it

Needs Node 24 and pnpm.

```bash
pnpm install
pnpm dev       # development server
pnpm lint
pnpm build     # final site in dist/
pnpm preview   # serves dist/ at http://localhost:4173/
```

`SITE_BASE=./ pnpm build` makes a copy that works from any folder, even opened straight from the disk. It asks search
engines to stay out, so use it only for previews. In that copy `?hora=amanecer`, `dia`, `atardecer` or `noche` shows the
hero at that hour; everywhere else it follows the visitor's clock.

A push to `main` publishes the site.

## Where things are

| Path | What it holds |
|---|---|
| `src/content/` | What the page says: features, upcoming work and its state, FAQ, links. Start here to change a fact. |
| `src/i18n/` | The texts, one file per language. |
| `src/sections/` | One component per block of the page, in the order of `views/HomeView.tsx`. |
| `src/components/`, `src/ui/` | Shared pieces, from the gallery to the buttons. |
| `src/styles/` | Mobile-first CSS. Colours live in `tokens.css` and nowhere else. |
| `src/assets/` | Pictures. `art/name-640.webp` is the phone version of `art/name.webp`. |
| `src/seo/`, `scripts/` | Head tags, sitemap, prerender and the data fetched at build time. |

## Upcoming work

`src/content/today.ts` lists only what the stable release already does. Everything else goes in `upcoming.ts` with its
real state: `testing`, `building` or `design`. Move an item when a release has it, never before.

## Languages

The same 27 as the game. Spanish is the source and lives at `/`; the others have their own folder (`/en/`, `/ja/`…). The
build fails if a language misses a text (`node scripts/check-i18n.mjs`). To add one, copy `src/i18n/en.ts`, register it in
`src/i18n/types.ts` and give it its countries in `src/i18n/detect.ts`.

The root page sends a new visitor to their language: the browser's or, when that is English or one we lack, the one of
the country (Cloudflare's `/cdn-cgi/trace`), and English anywhere else. A language picked by hand is remembered in the
browser and always wins. Pages in a folder never redirect.

## Releases and videos

The build saves the newest stable release, the newest test build and the latest videos in `src/content/*.generated.ts`.
The page shows that copy at once and asks GitHub again when it loads, so the downloads stay current between deploys.
If a source fails, the previous copy is used.
