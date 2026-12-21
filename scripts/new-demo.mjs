// npm run new -- cafe-luna "Café Luna"
// npm run new -- cafe-luna "Café Luna" --lang en
//
// Starts a Demo: writes src/pages/<business>/index.astro with a stand-in page
// that has no look, ready to be designed. The Demo's address is
// https://demos.estable.studio/<business>/.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';

const USAGE = `Usage: npm run new -- <business> "<Business name>" [--lang es|en]

  <business>       The address: lowercase letters, numbers and hyphens (cafe-luna)
  <Business name>  The name as the business writes it ("Café Luna")
  --lang           The Demo's language (default: es)`;

function fail(message) {
  console.error(`${message}\n\n${USAGE}`);
  process.exit(1);
}

let parsed;
try {
  parsed = parseArgs({ allowPositionals: true, options: { lang: { type: 'string', default: 'es' } } });
} catch (e) {
  fail(e.message);
}
const [slug, name] = parsed.positionals;
const { lang } = parsed.values;

if (!slug || !name) fail('Give the address and the business name.');
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug))
  fail(`"${slug}" isn't an address: use lowercase letters, numbers and hyphens.`);
if (slug === '404' || slug === 'index') fail(`"${slug}" is taken by the site itself.`);
if (!['es', 'en'].includes(lang)) fail('--lang is es or en.');

const dir = join(import.meta.dirname, '..', 'src', 'pages', slug);
if (existsSync(dir)) fail(`There is already a Demo at src/pages/${slug}/.`);

const description =
  lang === 'es' ? '[Una oración: qué hace el negocio y dónde.]' : '[One sentence: what the business does and where.]';

mkdirSync(join(dir, '_assets'), { recursive: true });
writeFileSync(join(dir, '_assets', '.gitkeep'), '');
writeFileSync(
  join(dir, 'index.astro'),
  `---
/* The Demo for ${name}: https://demos.estable.studio/${slug}/

   Everything this Demo needs lives in this folder: its page, its styles (the
   <style> below) and its photos and logo in _assets/, used like this:
     import logo from './_assets/logo.png';
     <img src={logo.src} width={logo.width} height={logo.height} alt="${name.replaceAll('"', '&quot;')}">
   Deleting the folder takes the Demo down. */
import Demo from '../../layouts/Demo.astro';
---
<Demo business=${JSON.stringify(name)} description=${JSON.stringify(description)} lang="${lang}" brand="#000000">
  <main>
    <h1>${name.replaceAll('{', '&#123;').replaceAll('<', '&lt;')}</h1>
  </main>
</Demo>

<style is:global>
  /* This Demo's look, and only this Demo's. */
</style>
`,
);

console.log(`Started src/pages/${slug}/index.astro
Its address will be https://demos.estable.studio/${slug}/
Next: npm run dev, and open http://localhost:4321/${slug}/`);
