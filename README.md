# Esensee Demos

One site that holds every Demo: a pitch page Esensee makes for a business that isn't a Client
yet, to show its owner what their site could be. Each one answers at
`https://demos.estable.studio/<business>/`. Working rules are in `CLAUDE.md`.

## Making a Demo

1. **Start it.** The first word is its address, the second the name as the business writes it:

   ```
   npm run new -- cafe-luna "Café Luna"
   ```

   That writes `src/pages/cafe-luna/index.astro`, a stand-in page with no look. Add
   `--lang en` for a Demo in English.
2. **Gather what's public** about the business: its Google Business Profile, Facebook and
   Instagram. Name, what it does, hours, phone, WhatsApp, address, its logo and its own photos.
   Put the logo and photos in `src/pages/cafe-luna/_assets/`.
3. **Design it** in that file: the top of the page and the two or three sections its Customers
   need first. Its styles go in the file's own `<style>`. Set `description` and `brand` (the
   business's color) on `<Demo>`.
4. **Check it**: `npm run build`, `npm run check`, then `npm run dev` and open
   `http://localhost:4321/cafe-luna/` at phone width.
5. **Open a pull request.** Its preview link plus `/cafe-luna/` shows the Demo. Merging puts it
   at `https://demos.estable.studio/cafe-luna/`, the link to send the business.

## Taking a Demo down

Delete its folder (`src/pages/cafe-luna/`) in a pull request and merge it. The address then
shows "This demo is no longer available". Do it when the business says no, and when it signs:
a Client's site starts over from its Design brief, in a repository made from
[`client-template`](https://github.com/Esensee-Solutions/client-template).

## Running it

Needs Node 22.18 or newer (`.node-version`).

```
npm install
npm run dev        # http://localhost:4321/<business>/, reloads as you edit
npm run build      # writes the finished site to dist/
npm run check      # after a build: the rules in CLAUDE.md
npm run new        # starts a Demo
```

## Files

```
├── CLAUDE.md                   Working rules for anyone (human or AI) making a Demo.
├── check.mjs                   Checks the built site against CLAUDE.md's rules.
├── scripts/new-demo.mjs        npm run new: starts a Demo.
├── astro.config.mjs            The domain.
├── wrangler.jsonc              The Cloudflare Worker that serves dist/.
├── .github/workflows/site.yml  Builds, checks, previews and deploys.
├── public/
│   ├── _headers                Keeps everything out of search engines.
│   └── robots.txt              Blocks nothing, so search engines can see the noindex.
└── src/
    ├── pages/
    │   ├── index.astro         The front page. Shows nothing and lists no Demo.
    │   ├── 404.astro           What a taken-down Demo's address shows.
    │   └── <business>/         One folder per Demo: index.astro and _assets/.
    ├── layouts/Demo.astro      Every Demo page: noindex, the Demo note, the Credit. No look.
    ├── layouts/Bare.astro      The front page and the not-found page.
    ├── components/DemoNote.astro  "This page is a demo Esensee Solutions made for…"
    ├── components/Credit.astro    Esensee's Credit.
    └── scripts/esensee-credit.js  The Credit's element (from Esensee_Solutions' kit/credit/).
```

## How Demos stay hidden

- Every page carries `<meta name="robots" content="noindex, nofollow">`, and every response
  the same as a header (`public/_headers`).
- `robots.txt` blocks nothing on purpose: a search engine that can't open a page can't see that
  it asks not to be listed.
- There is no sitemap, the front page lists nothing, and no Demo links to another.

A Demo is still a public address: anyone with the link can open it. Don't put anything in one
that the business hasn't already made public.

## The domain

`demos.estable.studio` is set in `astro.config.mjs` and connected in `wrangler.jsonc`
(`"routes"`, as a Cloudflare custom domain: Cloudflare makes its DNS record and certificate on
deploy). The Worker's own address (`https://demos.<account>.workers.dev`) also stays on, so links
already sent there keep working; setting `"workers_dev": false` turns it off.
