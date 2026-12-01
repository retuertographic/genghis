# genghiskhangrilltenerife.com — home page brief

Source: https://genghiskhangrilltenerife.com/ (WordPress · Porto theme · Elementor + Element Pack, Smash Balloon Instagram, WP Google Review Slider).

## Route map

| Source | Local | Owner files |
| --- | --- | --- |
| `/` | `/` | `src/app/(site)/page.tsx` → `components/sites/genghiskhan/home-page.tsx` |
| `/menu/` | `/menu/` | `src/app/(site)/menu/` → `components/sites/genghiskhan/menu/` (6-language carta widget) |
| `/bookings/`, `/lamb-shoulder/`, `/about/` | same | `components/sites/genghiskhan/inner-pages.tsx` (Lamb Shoulder category boxes deep-link to `/menu/#<category>`; the source's `/menu-2-2/` page was removed on request) |
| `/awards/`, `/contact/`, `/tc/` | same | `components/sites/genghiskhan/pages/` |
| unknown URLs | 404 page | `src/app/not-found.tsx` (Gift Card and Careers links removed from the footer: both 404 on the source) |

Shared shell (header, footer, booking modal) lives in `src/app/(site)/layout.tsx` → `site-shell.tsx`; shared sections in `shared.tsx` and `page-sections.tsx`. `trailingSlash: true` keeps source URLs.

Contact page: the live site still shows Porto demo placeholder content; the clone replaces it with the restaurant's real address, phones, email, WhatsApp, map, Instagram photos and an FAQ written from facts stated elsewhere on the site. The T&C gift-card form is named "Waiter/Waitress" on the source. Menu category photos were not in the mirror (the widget shows its own "Photo coming soon" placeholder); the T&C texture background could not be downloaded (captcha).

## How the evidence was collected

The site answers `403` to headless browsers, so the page HTML and its assets were fetched over plain HTTP (rate-limited to avoid `429`) and the snapshot was rendered offline with every request served from that local mirror. Consequences visible in `docs/design-references/genghiskhan/source-*.jpg`:

- Google Fonts did not load in the snapshot (fallback serif/sans shown). Fonts were taken from computed `font-family` values instead.
- Elementor entrance animations / masonry galleries never initialised, so the galleries render at height 0 in the source screenshots. Gallery contents and column counts come from the widget markup/settings.

## Typography

| Role | Family | Desktop | Mobile |
| --- | --- | --- | --- |
| Display headings | Cinzel 600, uppercase, ls −2px | 55/55 (section titles 35/35) | 40/40 |
| Script accents | Herr Von Muellerhoff 400, ls 2.7px | 65/65 | 50/50 |
| Body / nav | Poppins 400 14/26 `#777`; nav 13px uppercase ls −0.3 | | 13/20 |
| Award card | Cormorant Garamond 400/300 italic, Montserrat 12px | | |
| Accent colour | `#cfa670` (gold), award gold `#c8a028` | | |

## Sections (desktop y / height at 1440×900)

1. Header (0/156): black top bar 60px (info, hours, phone, contact + Instagram/Facebook/Maps); main bar 96px over `bg-leaves.png` (contain) + black 0.69 overlay; logo 70px; nav.
2. Hero (156/900, 100vh): `hero.jpg`, black 0.39 overlay, "Welcome to the" script + "Innovative / Grill experience", Book Now → booking modal (dish.co iframe). Bottom tilt divider (70px).
3. Premium Grill in La Caleta + TripAdvisor Travellers' Choice 2025 card (custom HTML, copied styles).
4. Innovation meets tradition: white card (shadow 0 2px 60px rgba(0,0,0,.1), −30px top) with Read More toggle; masonry galleries (2-col + 1-col, 8px radius, lightbox) overlapping −60px.
5. Lamb shoulder banner (65vh, overlay 0.51, tilt top/bottom, Discover button). Source button href is `#`; clone links to the live Lamb Shoulder page.
6. Three image boxes (radius 29px) with Poppins 500 20px captions.
7. Gourmet banner (65vh, overlay 0.84).
8. Time to experience: galleries left, card right with 3-step timeline + Book Now.
9. Google reviews (min-height 600, white 0.66 overlay, three review bubbles).
10. Instagram (Smash Balloon highlight layout: 3 cols, first post 2×2, 6 visible, Load More reveals the 7th; captions on hover).
11. Footer: leaves background, logo, Visit us / Share / Quick links / Contact; black copyright bar.

## Assets (source → local, under `public/sites/genghiskhan/`)

- `wp-content/uploads/2023/10/RetuertoGraphicDesign922971723-6xxxhdpi.png` → `images/logo.png`
- `Untitled-1.jpg` → `images/hero.jpg`; `Untitled-4.jpg` → `images/lamb-shoulder-bg.jpg`; `photo-1414235077428-338989a2e8c0.jpg` → `images/gourmet-bg.jpg`; `Untitled-6.jpg` → `images/reviews-bg.jpg`; `bgleaves.png` → `images/bg-leaves.png`; `noun_leaf_3120327.png` → `images/leaf.png`
- Gallery / feature images keep their source names (`images/Untitled-2*.jpg`, `Untitled-3-*.jpg`, `Untitled-5*.jpg`)
- `static.tacdn.com/.../tchotel_bob_2025_L.png` → `images/tripadvisor-tc-2025.png`
- Google reviewer avatars → `reviews/avatar-*.png`
- Instagram post thumbnails (cdninstagram, signed URLs that expire) → `instagram/<media-id>.jpg`

## Known gaps

- GTranslate language switcher ("EN") and the Porto custom cursor effect were not reproduced.
- Instagram feed and Google reviews are a static snapshot (no live API).
- Gallery geometry could not be compared against a rendered live page (see above); layout follows the widget settings.
- The booking iframe loads the real dish.co widget; it was stubbed during automated tests.

## Languages and shared parts (partials)

- Six languages: English at the root (`src/app/(en)/`), Spanish, German, French, Italian and Dutch under `/es/`, `/de/`, `/fr/`, `/it/`, `/nl/` (`src/app/[lang]/`). Each has its own `<html lang>`, translated `<title>`/description, canonical and `hreflang` links.
- Route files only point to `components/sites/genghiskhan/routes.tsx`, which lists every page once (path + component) and builds its metadata.
- All texts live in `components/sites/genghiskhan/i18n/dictionaries/<lang>.ts` (same shape as `en.ts`). Inline markup: `**bold**` and `[label](href)`; internal hrefs get the language prefix automatically. The menu dishes keep their own six-language data in `menu/menu-data.ts`.
- The menu has no language selector of its own: it shows the page language. The header has the EN · ES · DE · FR · IT · NL switcher, which links to the same page in each language.
- Shared once, used everywhere: header, footer, booking modal (`site-shell.tsx`); banner, leaves band, booking widget, location block (`page-sections.tsx`); award card, feature photos, gourmet banner, reviews, Instagram (`shared.tsx`); image viewer (`lightbox.tsx`).
- `global-not-found.tsx`: a single 404 for every language; it reads the language from the URL in the browser.
- Menu photos: the same Magnific/Freepik stock photos the old site used, in `public/sites/genghiskhan/menu/<category>-{400,1200}.webp` (credits in `CREDITS.md` there).

## Performance and SEO

- Images: `scripts/optimize-images.mjs` (runs before `next dev`/`next build`) writes WebP copies of every image under `public/sites/genghiskhan/` in 64–1920 px widths to `public/sites/genghiskhan/_img/` (generated, not committed), plus the 1200×630 sharing image. `src/image-loader.ts` is the next/image loader that picks the right width, so every `<Image>` gets a WebP `srcset`. CSS backgrounds use `optimizedSrc()`.
- The hero and page banners are preloaded (`priority`); fonts used only below the fold are not preloaded.
- The menu sends only the current language to the browser (`menu/menu-strings.ts` stays on the server) and loads a category's large photo only when it is opened.
- `sitemap.xml` (all pages × 6 languages with hreflang) and `robots.txt` are generated (`src/app/sitemap.ts`, `src/app/robots.ts`). Home pages carry schema.org `Restaurant` JSON-LD; every page has Open Graph/Twitter tags with the sharing image.

## Blog

- Routes: `/blog/`, `/blog/<section>/` and `/blog/<section>/<article>/` in every language, with translated slugs (`src/app/(en)/blog/…`, `src/app/[lang]/blog/…`, all pointing to `components/sites/genghiskhan/blog/routes.tsx`).
- `blog/posts.ts`: the three sections and twelve articles (ids, section, publication date). Newest first; the home page shows the three latest.
- `blog/content/<lang>.ts`: titles, excerpts, image alt texts and the article bodies in light Markdown (`## `, `- `, `**bold**`, `[label](href)`), rendered by `blog/markdown.tsx`. Server only.
- `blog/slugs/<lang>.ts`: URL slugs per language; also used by the header so the language switcher opens the same article in another language.
- To add an article: add its id to `POST_IDS` and `POSTS` (with date and section), put the cover photo in `public/sites/genghiskhan/blog/<id>.jpg` (credit it in `CREDITS.md`), and add its texts and slug to every `content/<lang>.ts` and `slugs/<lang>.ts`. The sitemap, `llms.txt` list (update by hand), cards and related articles follow.
- Articles carry schema.org `BlogPosting` + `BreadcrumbList`, Open Graph with the cover photo, share buttons (WhatsApp, Facebook, X, copy link), related articles and a booking call to action.
- Covers: five of the restaurant's own photos and seven Magnific/Freepik free stock photos (not AI), credited in `public/sites/genghiskhan/blog/CREDITS.md`.

## Scheduled blog articles

- 25 more articles are written and translated in advance, one on the 1st and 15th of each month from 15 December 2026 to 15 December 2027 (`blog/posts.ts`: ids, sections and dates; texts in `blog/content/scheduled/<lang>/lot-<n>.ts`, slugs in `blog/slugs/scheduled/<lang>/lot-<n>.ts`).
- Only articles dated today or earlier (Canary Islands time) are built (`PUBLISHED_POSTS`). The Pages workflow also runs every day at 06:05 UTC on `main`, so each article goes online on its date with no manual step: blog home, section page, home "Latest from the blog", sitemap and `llms.txt` (now generated by `src/app/llms.txt/route.ts`). A keep-alive job stops GitHub pausing the schedule after 60 days without commits.
- To move an article, change its `date` in `blog/posts.ts`. To preview everything locally: `BLOG_PREVIEW_ALL=1 npm run dev` (or `BLOG_TODAY=2027-06-01` to simulate a date).
- Every article ends with a booking box whose Book Now button opens the reservation system.
- `npm run blog:pdf` writes `docs/blog/programacion-blog.pdf`: the calendar with status (published/scheduled) and every article with its cover and its text in the six languages.
