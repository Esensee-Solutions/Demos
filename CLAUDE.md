# Esensee Demos

Every **Demo** Esensee makes lives here: a pitch page for a business that isn't a Client yet,
made from what's public about it, to show the owner what their site could be. Each Demo answers
at `https://demos.estable.studio/<business>/`.

## Words

Use these in code, commits and pull requests.

- **Esensee**: the business that makes the Demos. The owner, working with AI assistants.
- **Demo**: one business's pitch page, in its own folder (`src/pages/<business>/`). Not a
  Client's site and not a Design direction: if the business signs, its site is designed from
  its Design brief in its own repository.
- **The business**: who a Demo is for. Never "Client" (it hasn't signed) and never "customer".
- **Customer**: someone who buys from the business. The people its site would be for.
- **Credit**: the "Built by Esensee Solutions" line, the last line of every Demo.

## How it works

- Astro, static output: `npm run dev` to work, `npm run build` to make `dist/`. Details in `README.md`.
- `npm run new -- cafe-luna "Café Luna"` starts a Demo at `src/pages/cafe-luna/index.astro`.
- A Demo's page, styles, photos and logo all live in its folder. Deleting the folder takes it down.
- Every Demo page uses `src/layouts/Demo.astro`, which holds no look: it keeps the page out of
  Google, says it's a Demo, and carries the Credit.
- Cloudflare serves `dist/` from one Worker, `demos` (`wrangler.jsonc`). There is no Worker code.

## From pull request to live

1. **Pull request.** GitHub Actions (`.github/workflows/site.yml`) builds and checks it, uploads
   it as a preview version and comments its link: `https://pr-<number>-demos.<account>.workers.dev`.
   The Demo is at that link plus `/<business>/`.
2. **Esensee looks at it on a phone.** A Demo goes to a business only after Esensee's yes.
3. **Merge into `main`.** GitHub Actions deploys it: the Demo is live within a minute at
   `https://demos.estable.studio/<business>/`. That is the link sent to the business.

Going back: `npx wrangler rollback` returns to the previous version.

## Rules

- **Each Demo's look is its own.** Designed for that business, from its logo, its photos and
  what its Customers need first. Never copied from another Demo or from a Client's site, and no
  shared styles: a Demo's CSS stays in its folder.
- **Only what's public and true.** A Demo uses the business's real name, hours, phone, address
  and services as the business publishes them (its Google Business Profile, Facebook or
  Instagram). No invented reviews, prices, awards, staff or claims. Where a fact isn't known,
  leave the section out; never fill it with something made up.
- **Their photos, or none.** Use photos the business has posted publicly, or none. No stock
  photos passed off as the business, and no AI-made photos of its place, food or people.
- **It always says it's a Demo.** The Demo note and the Credit stay on every Demo page (the
  `Demo` layout puts them there). Nobody should take a Demo for the business's official site.
- **Hidden.** Every page is kept out of Google (`noindex`, on the page and in the headers), there
  is no sitemap, and no page lists or links to another business's Demo. The front page shows nothing.
- **Nothing that works for real.** No contact form, no booking, no payment, no tracking. Call,
  WhatsApp and Maps links may point to the business's real ones.
- **Taken down when the pitch ends.** If the business says no, or signs, delete its folder in a
  pull request. When it signs, its site starts over in a repository made from `client-template`.
- **Phone first.** No horizontal scroll at 390px. WCAG AA contrast, and the reduced-motion setting respected.
- **Secrets live in GitHub.** The Cloudflare token and account ID are organization secrets; the
  repository holds none.

## Working

- Work on a branch and open a pull request into `main`. Merging puts it live.
- Before every pull request: `npm run build`, then `npm run check`, then the Demo in a browser
  at phone width.
