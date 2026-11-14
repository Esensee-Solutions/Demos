// npm run build && npm run check
//
// Checks the built site (dist/) against the rules in CLAUDE.md: every page is
// kept out of Google, every Demo says it's a Demo and carries the Credit, no
// page lists the Demos, there is no sitemap, and nothing tracks visitors.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = import.meta.dirname;
const DIST = join(ROOT, 'dist');
const PAGES = join(ROOT, 'src', 'pages');
const failures = [];

if (!existsSync(DIST)) {
  console.error('FAIL  there is no dist/: run `npm run build` first');
  process.exit(1);
}

const files = (dir) =>
  readdirSync(dir, { withFileTypes: true, recursive: true })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name));

// A Demo is a folder in src/pages/. Its name is its address.
const demos = readdirSync(PAGES, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);
for (const slug of demos) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    failures.push(`src/pages/${slug}/: a Demo's folder is lowercase letters, numbers and hyphens`);
  }
  if (!existsSync(join(PAGES, slug, 'index.astro'))) failures.push(`src/pages/${slug}/ has no index.astro`);
}

const html = files(DIST).filter((path) => path.endsWith('.html'));
const tracking = /googletagmanager|google-analytics|gtag\(|fbq\(|plausible|hotjar|clarity\.ms|cloudflareinsights/i;

for (const path of html) {
  const name = relative(DIST, path);
  const page = readFileSync(path, 'utf8');
  const top = name.split('/')[0];

  if (!/<meta name="robots" content="noindex/.test(page)) failures.push(`${name}: not kept out of Google (no noindex)`);
  if (tracking.test(page)) failures.push(`${name}: tracking script found; a Demo tracks nobody`);

  if (demos.includes(top)) {
    if (!page.includes('data-demo-note')) failures.push(`${name}: doesn't say it's a Demo (use the Demo layout)`);
    if (!page.includes('<esensee-credit')) failures.push(`${name}: the Credit is missing (use the Demo layout)`);
  }
  // No page links to a Demo other than its own, so one business never finds another's.
  for (const other of demos.filter((slug) => slug !== top)) {
    if (new RegExp(`href="(https://demo\\.esensee\\.app)?/${other}(/|")`).test(page)) {
      failures.push(`${name}: links to another Demo (/${other}/)`);
    }
  }
}

const headers = existsSync(join(DIST, '_headers')) ? readFileSync(join(DIST, '_headers'), 'utf8') : '';
if (!/^\/\*\n\s+X-Robots-Tag: noindex/m.test(headers))
  failures.push('public/_headers no longer sends X-Robots-Tag: noindex for everything');
if (files(DIST).some((path) => /sitemap.*\.xml$/.test(path)))
  failures.push('there is a sitemap: Demos are never listed');
if (/^Disallow:\s*\/\s*$/m.test(readFileSync(join(DIST, 'robots.txt'), 'utf8'))) {
  failures.push('robots.txt blocks everything, which hides the noindex from Google (see its comment)');
}

if (failures.length) {
  console.error(failures.map((line) => `FAIL  ${line}`).join('\n'));
  process.exit(1);
}
console.log(`OK  ${demos.length} Demo${demos.length === 1 ? '' : 's'}, ${html.length} pages, all kept out of Google`);
