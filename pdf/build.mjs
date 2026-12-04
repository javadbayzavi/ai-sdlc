// Builds the PDF edition of the handbook.
//
// The chapters are taken in the order the README lists them. Links between
// files become links inside the PDF, and links to other files in the
// repository point to GitHub. The result is written to pdf/dist/.
//
// Usage: npm install && npm run build
// Chrome or Chromium must be installed; set CHROME_PATH if it is not found.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { Marked } from 'marked';
import puppeteer from 'puppeteer-core';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const repoUrl = 'https://github.com/javadbayzavi/ai-sdlc/blob/main/';

const readme = readFileSync(join(root, 'README.md'), 'utf8');
const version = (readme.match(/\*\*Version ([^*]+)\*\*/) || [])[1] || 'draft';
const title = readme.match(/^# (.+)$/m)[1];

// Chapters, in the order the README links to them.
const chapters = [...readme.matchAll(/\]\(([^)#]+\.md)\)/g)]
  .map((m) => m[1])
  .filter((f, i, all) => all.indexOf(f) === i && f !== 'CHANGELOG.md');

const fileId = (file) => 'f-' + file.replace(/\.md$/, '').replace(/[^a-z0-9]+/gi, '-').toLowerCase();

// GitHub's heading anchors: lower case, punctuation removed, spaces to hyphens.
const slug = (text) =>
  text.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^\p{L}\p{N}\s_-]/gu, '').trim().replace(/\s/g, '-');

function render(file, markdown) {
  const dir = posix.dirname(file);
  const seen = new Map();
  const marked = new Marked();
  marked.use({
    renderer: {
      heading({ tokens, depth, text }) {
        let id = slug(text);
        const n = seen.get(id) || 0;
        seen.set(id, n + 1);
        if (n) id += '-' + n;
        return `<h${depth} id="${fileId(file)}--${id}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
      },
      link({ href, tokens }) {
        const inner = this.parser.parseInline(tokens);
        return `<a href="${resolve(href)}">${inner}</a>`;
      },
      image({ href, text }) {
        const src = pathToFileURL(join(root, posix.normalize(posix.join(dir, href)))).href;
        return `<img src="${src}" alt="${text}">`;
      },
    },
  });

  function resolve(href) {
    if (/^[a-z]+:/i.test(href)) return href;
    const [path, anchor] = href.split('#');
    const target = path ? posix.normalize(posix.join(dir, path)) : file;
    if (!chapters.includes(target) && target !== 'README.md') return repoUrl + target + (anchor ? '#' + anchor : '');
    return '#' + fileId(target) + (anchor ? '--' + anchor : '');
  }

  let html = marked.parse(markdown);
  if (file === 'README.md') {
    // The title block before the first section becomes the title page.
    const cut = html.indexOf('<h2');
    html = `<div class="title-page">${html.slice(0, cut)}</div>\n<div class="front-matter">${html.slice(cut)}</div>`;
  }
  return `<section class="${file === 'README.md' ? 'front' : 'chapter'}" id="${fileId(file)}">\n${html}</section>\n`;
}

const body = ['README.md', ...chapters]
  .map((file) => render(file, readFileSync(join(root, file), 'utf8')))
  .join('\n');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${title}</title>
<style>${readFileSync(join(here, 'style.css'), 'utf8')}</style>
</head>
<body>
${body}
</body>
</html>
`;

const dist = join(here, 'dist');
mkdirSync(dist, { recursive: true });
const htmlPath = join(dist, 'handbook.html');
writeFileSync(htmlPath, html);

const candidates = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
].filter(Boolean);
const executablePath = candidates.find((p) => existsSync(p));
if (!executablePath) {
  console.error('Chrome was not found. Set CHROME_PATH to its executable.');
  process.exit(1);
}

const pdfName = `ai-at-the-core-${version.replace(/\s+/g, '-')}.pdf`;
const browser = await puppeteer.launch({ executablePath, args: ['--no-sandbox'] });
try {
  const page = await browser.newPage();
  await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'load' });
  await page.pdf({
    path: join(dist, pdfName),
    format: 'A4',
    margin: { top: '22mm', bottom: '22mm', left: '20mm', right: '20mm' },
    printBackground: true,
    outline: true,
    tagged: true,
    displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate:
      `<div style="width:100%;font-size:8px;color:#777;padding:0 20mm;display:flex;justify-content:space-between;font-family:Helvetica,Arial,sans-serif">` +
      `<span>${title} · Version ${version}</span><span class="pageNumber"></span></div>`,
  });
} finally {
  await browser.close();
}
console.log(`Written: pdf/dist/${pdfName}`);
