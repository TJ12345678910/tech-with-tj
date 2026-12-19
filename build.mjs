// Builds the static site into public/ (what Cloudflare serves).
//   node build.mjs
// Reads src/ (videos.js, content.js, app.js, site.css, template.html) and writes one real HTML
// page per route: home, videos, about, sponsorship, contact, a page for every video and guide,
// plus sitemap.xml, robots.txt and 404.html. app.js then takes over in the browser (no reloads).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const src = f => path.join(root, 'src', f);
const out = path.join(root, 'public');
const read = f => fs.readFileSync(src(f), 'utf8');

const videos = read('videos.js'), content = read('content.js'), app = read('app.js');
const bundle = videos + '\n' + content + '\n' + app;
const ver = crypto.createHash('sha1').update(bundle + read('site.css')).digest('hex').slice(0, 8);

// run the same render code the browser runs (Part 2 of app.js is skipped outside a browser)
const api = new Function(bundle + `
  return { SITE, V, POSTS, PAGES, resolve, meta, body, navHTML, navActive, routePath, esc };`)();
const { SITE, V, POSTS, resolve, meta, body, navHTML, navActive, routePath, esc } = api;

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

const template = read('template.html');
const year = new Date().getFullYear();
const jsonLd = ld => JSON.stringify(ld).replace(/</g, '\\u003c');
const attr = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function page(r, file) {
  const m = meta(r);
  const html = template
    .replaceAll('{{TITLE}}', esc(m.title)).replaceAll('{{DESC}}', attr(m.description))
    .replaceAll('{{URL}}', attr(m.url)).replaceAll('{{IMAGE}}', attr(m.image))
    .replaceAll('{{OGTYPE}}', m.type).replaceAll('{{ROBOTS}}', m.noindex ? 'noindex' : 'index,follow')
    .replaceAll('{{VER}}', ver).replaceAll('{{YEAR}}', year)
    .replace('{{LD}}', () => jsonLd(m.ld)).replace('{{NAV}}', () => navHTML(navActive(r)))
    .replace('{{BODY}}', () => body(r, { prerender: true }));
  const dest = path.join(out, file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, html);
}

const routes = [
  { name: 'home' }, { name: 'videos' }, { name: 'about' }, { name: 'sponsorship' }, { name: 'contact' },
  ...V.map(v => ({ name: 'video', v })), ...POSTS.map(g => ({ name: 'guide', g })),
];
const fileFor = r => { const p = routePath(r); return p === '/' ? 'index.html' : p.slice(1) + 'index.html'; };
for (const r of routes) page(r, fileFor(r));
page({ name: 'notfound' }, '404.html');

// assets + shared files
fs.cpSync(path.join(root, 'assets'), path.join(out, 'assets'), { recursive: true });
fs.writeFileSync(path.join(out, 'app.js'), bundle);
fs.copyFileSync(src('site.css'), path.join(out, 'site.css'));

// sitemap + robots
const today = new Date().toISOString().slice(0, 10);
const newest = V.reduce((a, v) => (v.date > a ? v.date : a), '2000-01-01');
const lastmod = r => r.name === 'video' ? r.v.date : (r.name === 'home' || r.name === 'videos') ? newest : today;
const prio = r => ({ home: '1.0', videos: '0.9', video: '0.7', guide: '0.7' }[r.name] || '0.5');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  routes.map(r => `  <url><loc>${SITE.url}${routePath(r)}</loc><lastmod>${lastmod(r)}</lastmod><priority>${prio(r)}</priority></url>`).join('\n') + '\n</urlset>\n';
fs.writeFileSync(path.join(out, 'sitemap.xml'), sitemap);
fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);

console.log(`built ${routes.length} pages + 404 into public/ (v${ver})`);
