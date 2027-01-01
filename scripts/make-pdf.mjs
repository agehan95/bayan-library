// npm run pdf -> one study pack per age group: the study pages followed by practice questions and an answer key.
import { readFileSync, writeFileSync, existsSync, mkdtempSync, statSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { marked } from 'marked';

const site = 'https://learn.bayaninstitute.net';
const data = JSON.parse(readFileSync('src/data/questions.json', 'utf8'));
const logo = readFileSync('src/assets/bayan-logo.png').toString('base64');
const browser = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
].find(existsSync);
if (!browser) throw new Error('Edge or Chrome is needed to make the PDF');

const page = (href) => {
  const src = readFileSync(href === 'focus' ? 'src/data/focus-12-and-over.md' : `src/content/docs/${href.replace(/^\/|\/$/g, '')}.md`, 'utf8');
  const [, front, ...body] = src.split(/^---\s*$/m);
  const title = JSON.parse(front.match(/^title: (.*)$/m)[1]);
  const html = marked.parse(body.join('---').replace(/^\*\*Jump to:\*\*.*$/m, '').replace(/\[([^\]]*)\]\(#[^)]*\)/g, '$1')).replace(/href="\//g, `href="${site}/`);
  return `<article><h2>${title}</h2>${html}</article>`;
};

const css = `@page{size:Letter;margin:18mm 16mm}
body{font:11pt/1.5 system-ui,'Segoe UI',sans-serif;color:#1e293b}
h1,h2,h3{color:#1b2e7a;line-height:1.3;break-after:avoid} h2{border-bottom:2px solid #f5a623;padding-bottom:4px} h3{font-size:12pt}
.cover{text-align:center;break-after:page;padding-top:60mm} .cover img{width:40mm}
article,.quiz,.key{break-before:page} .cover + article{break-before:auto}
.bl-ar{font-family:Amiri,'Traditional Arabic',serif;font-size:17pt;line-height:2;direction:rtl;text-align:right}
table{border-collapse:collapse} td,th{border:1px solid #e2e8f0;padding:4px 10px;text-align:left}
a{color:#1b2e7a} li{margin:4px 0;break-inside:avoid} .quiz li{margin-bottom:22px}`;

for (const [level, slug, name] of [['junior', '11-and-under', '11 and under'], ['senior', '12-and-over', '12 and over']]) {
  const focus = level === 'senior' ? ['focus'] : [];
  const material = [...focus, ...new Set(data.flatMap((t) => t.links.map(([, href]) => href)).filter((h) => h.startsWith('/')))].map(page).join('');
  const list = (answers) => data.map((t) =>
    `<h3>${t.topic}</h3><ol>${t[level].map((x) => `<li>${answers ? x.a : x.q}</li>`).join('')}</ol>`).join('');
  const html = `<!doctype html><meta charset="utf-8"><title>Study pack ${name}</title>
<link href="https://fonts.googleapis.com/css2?family=Amiri&display=swap" rel="stylesheet"><style>${css}</style>
<div class="cover"><img src="data:image/png;base64,${logo}" alt=""><h1>Competition Study Pack</h1><p>${name}</p><p>${site}</p><p><b>This study pack is being edited and may be updated without notice.</b></p></div>
${material}<section class="quiz"><h2>Practice questions</h2>${list(false)}</section><section class="key"><h2>Answer key</h2>${list(true)}</section>`;
  const dir = mkdtempSync(join(tmpdir(), 'pack-'));
  const file = join(dir, 'pack.html');
  const out = resolve(`public/downloads/study-pack-${slug}.pdf`);
  writeFileSync(file, html);
  rmSync(out, { force: true });
  execFileSync(browser, ['--headless=new', '--disable-gpu', `--user-data-dir=${join(dir, 'profile')}`,
    '--no-pdf-header-footer', '--virtual-time-budget=10000', `--print-to-pdf=${out}`, pathToFileURL(file).href], { timeout: 90000, stdio: ['ignore','ignore','inherit'] });
  for (let k = 0; k < 60 && !existsSync(out); k++) await new Promise((r) => setTimeout(r, 500));
  await new Promise((r) => setTimeout(r, 1500));
  console.log(slug, statSync(out).size, 'bytes');
}
