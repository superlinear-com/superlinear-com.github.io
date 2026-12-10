#!/usr/bin/env node
// Superlinear site builder. Zero dependencies.
//   node _src/build.mjs
// Reads _src/pages/**/*.md, writes static HTML into the repository root.
// Jekyll (GitHub Pages) ignores _src because of the leading underscore.

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SRC = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(SRC, '..');
const PAGES = path.join(SRC, 'pages');
const MANIFEST = path.join(SRC, '.generated');
const SITE = 'https://www.superlinear.nz';
const YEAR = new Date().getFullYear();
const CSS_VER = crypto.createHash('sha1').update(fs.readFileSync(path.join(ROOT, 'assets/site.css'))).digest('hex').slice(0, 8);

const LOGO_D =
  'm 444,113 c 50,-6 100,-5 148,4 -29,83 -83,201 -180,343 -78,115 -185,246 -331,384 -32,-56 -54,-118 -62,-186 -34,-268 157,-512 425,-545 z m 545,548 c -28,216 -199,394 -425,422 -160,20 -312,-40 -415,-149 163,-102 308,-166 430,-207 218,-73 362,-70 410,-66 z m -907,277 826,-622 c 48,68 81,148 92,237 3,27 4,54 4,80 -52,-6 -400,-32 -920,307 z m -80,22 987,-745 C 904,109 787,33 654,0 c -8,53 -89,466 -654,957 z';

const SECTIONS = [['research', 'Research'], ['safety', 'Safety'], ['regulation', 'Regulation'], ['glossary', 'Glossary']];
const SECTION_NAMES = Object.fromEntries(SECTIONS.map(([k]) => [k, k]));
const NAV = [
  ['/about/', 'about'],
  ['/research/', 'research'],
  ['/safety/', 'safety'],
  ['/regulation/', 'regulation'],
  ['/glossary/', 'glossary'],
  ['/contact/', 'contact'],
];

const errors = [];
const fail = msg => errors.push(msg);

// ---------------------------------------------------------------- load

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : e.name.endsWith('.md') ? [p] : [];
  });
}

function load(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error(`${file}: missing front matter`);
  const meta = {};
  for (const line of m[1].split('\n')) {
    const i = line.indexOf(':');
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  const rel = path.relative(PAGES, file).split(path.sep).join('/').replace(/\.md$/, '');
  const parts = rel.split('/');
  const isIndex = parts.at(-1) === 'index';
  const dirParts = isIndex ? parts.slice(0, -1) : parts;
  return {
    file: rel,
    meta,
    body: m[2],
    slug: isIndex ? dirParts.at(-1) || 'index' : parts.at(-1),
    section: parts.length > 1 ? parts[0] : null,
    isSectionIndex: isIndex && parts.length > 1,
    url: meta.out ? '/' + meta.out : '/' + dirParts.map(p => p + '/').join(''),
    out: meta.out || path.join(...dirParts, 'index.html'),
    hidden: meta.hidden === 'true',
    links: new Set(),
  };
}

const pages = walk(PAGES).map(load);
const bySlug = new Map();
for (const p of pages) {
  if (bySlug.has(p.slug)) fail(`duplicate slug "${p.slug}" (${p.file}, ${bySlug.get(p.slug).file})`);
  bySlug.set(p.slug, p);
}
const byUrl = new Map(pages.map(p => [p.url, p]));

const order = p => Number(p.meta.order ?? 999);
const title = p => p.meta.title;
const sorter = section =>
  section === 'glossary'
    ? (a, b) => title(a).localeCompare(title(b))
    : (a, b) => order(a) - order(b) || title(a).localeCompare(title(b));
const sectionPages = section =>
  pages.filter(p => (p.section === section || p.meta.also === section) && !p.isSectionIndex && !p.hidden).sort(sorter(section));

// ---------------------------------------------------------------- text

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const attr = s => esc(s).replace(/'/g, '&#39;');

function smart(html) {
  let out = '', prev = ' ', inTag = false;
  for (const ch of html) {
    if (inTag) { out += ch; if (ch === '>') inTag = false; continue; }
    if (ch === '<') { inTag = true; out += ch; continue; }
    const open = /[\s(\[—– ]/.test(prev);
    if (ch === '"') out += open ? '“' : '”';
    else if (ch === "'") out += open ? '‘' : '’';
    else out += ch;
    prev = ch;
  }
  return out;
}

const emph = s => s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\*([^*]+)\*/g, '<em>$1</em>');

const tone = p => `to-${p.section || 'site'}`;
function pageLink(target, label) {
  return `<a href="${target.url}" class="${tone(target)}" title="${attr(target.meta.description || '')}">${label}</a>`;
}

const STATIC_OK = new Set(['/eaden-mckee.vcf', '/logo.svg']);

function inline(text, page) {
  const slots = [];
  const hold = html => `\u0000${slots.push(html) - 1}\u0000`;
  text = text.replace(/`([^`]+)`/g, (_, c) => hold(`<code>${esc(c)}</code>`));
  text = text.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, slug, label) => {
    const t = bySlug.get(slug.trim());
    if (!t) { fail(`${page.file}: unknown link [[${slug}]]`); return label || slug; }
    if (t !== page) page.links.add(t.slug);
    return hold(pageLink(t, label ? emph(label) : esc(t.meta.name || t.meta.title)));
  });
  text = text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
    const internal = href.startsWith('/');
    if (internal) {
      const t = byUrl.get(href);
      if (!t && !STATIC_OK.has(href)) fail(`${page.file}: unknown internal link ${href}`);
      if (t && t !== page) page.links.add(t.slug);
      if (t) return hold(pageLink(t, emph(label)));
    }
    const ext = /^https?:/.test(href);
    return hold(`<a href="${attr(href)}"${ext ? ' class="ext" rel="noopener"' : ''}>${emph(label)}</a>`);
  });
  text = emph(text);
  return text.replace(/\u0000(\d+)\u0000/g, (_, i) => slots[i]);
}

function blocks(md, page) {
  const codeBlocks = [];
  md = md.replace(/```[^\n]*\n([\s\S]*?)```/g, (_, code) => {
    const idx = codeBlocks.push(`<pre><code>${esc(code.replace(/\n$/, ''))}</code></pre>`) - 1;
    return `\n\n@@CODEBLOCK_${idx}@@\n\n`;
  });
  const out = [];
  for (const raw of md.trim().split(/\n\s*\n/)) {
    const b = raw.trim();
    if (!b) continue;
    let cm;
    if ((cm = b.match(/^@@CODEBLOCK_(\d+)@@$/))) { out.push(codeBlocks[Number(cm[1])]); continue; }
    if (b === '{{children}}') { out.push(childrenList(page)); continue; }
    if (b === '{{contents}}') { out.push(contents()); continue; }
    if (b === '{{figure}}') {
      const f = figure(page);
      if (f) { page._figPlaced = true; out.push(f); }
      continue;
    }
    let m;
    if ((m = b.match(/^(#{2,3}) (.*)$/))) { out.push(`<h${m[1].length}>${inline(m[2], page)}</h${m[1].length}>`); continue; }
    if (/^- /.test(b)) {
      const items = b.split(/\n(?=- )/).map(s => `<li>${inline(s.replace(/^- /, '').replace(/\n\s*/g, ' '), page)}</li>`);
      out.push(`<ul class="list" role="list">${items.join('')}</ul>`);
      continue;
    }
    if (/^\d+\. /.test(b)) {
      const items = b.split(/\n(?=\d+\. )/).map(s => `<li>${inline(s.replace(/^\d+\. /, '').replace(/\n\s*/g, ' '), page)}</li>`);
      out.push(`<ol class="list">${items.join('')}</ol>`);
      continue;
    }
    if (/^> /.test(b)) { out.push(`<blockquote><p>${inline(b.replace(/^> ?/gm, '').replace(/\n/g, ' '), page)}</p></blockquote>`); continue; }
    if (/^<[a-z]/i.test(b)) { out.push(inline(b, page)); continue; }
    out.push(`<p>${inline(b.replace(/\n/g, ' '), page)}</p>`);
  }
  return smart(out.join('\n'));
}

// ---------------------------------------------------------------- generated lists

function childrenList(page) {
  const kids = sectionPages(page.section || page.slug);
  return `<ul class="index" role="list">${kids
    .map(k => `<li>${pageLink(k, esc(k.meta.title))}<span class="desc"> — ${esc(k.meta.description || '')}</span></li>`)
    .join('')}</ul>`;
}

function contents() {
  const row = (label, href, list) =>
    `<dt><a href="${href}" class="to-${href.replace(/\//g, '')}">${label}</a></dt><dd>${list.map(p => pageLink(p, esc(p.meta.title))).join('<span class="sep"> · </span>')}</dd>`;
  return `<dl class="contents">
${SECTIONS.map(([k, label]) => row(label, `/${k}/`, sectionPages(k))).join('\n')}
</dl>`;
}

// ---------------------------------------------------------------- figures

function rng(seedStr) {
  let h = 2166136261;
  for (const c of seedStr) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const f1 = n => Math.round(n * 10) / 10;
const W = 160, H = 110;
const X0 = 14, X1 = 150, Y0 = 100, Y1 = 10; // plot box

const FIG = {
  curve(args, r) {
    const k = Number(args[0]) || f1(1.25 + r() * 1.1);
    const pts = [];
    for (let i = 0; i <= 40; i++) {
      const x = i / 40;
      pts.push(`${f1(X0 + x * (X1 - X0))},${f1(Y0 - Math.pow(x, k) * (Y0 - Y1))}`);
    }
    const marks = [0.25, 0.5, 0.75].map(x =>
      `<circle class="f" cx="${f1(X0 + x * (X1 - X0))}" cy="${f1(Y0 - Math.pow(x, k) * (Y0 - Y1))}" r="1.6"/>`).join('');
    return {
      svg: `<path class="s m" d="M${X0},${Y1} V${Y0} H${X1}"/><path class="s m d" d="M${X0},${Y0} L${X1},${Y1}"/><polyline class="s w" points="${pts.join(' ')}"/>${marks}`,
      cap: `y = x<sup>${k}</sup>`,
    };
  },
  bars(args, r) {
    if (args[0] === 'asc') {
      const n = Number(args[1]) || 3, bw = 26, gap = (X1 - X0 - n * bw) / (n - 1);
      const svg = Array.from({ length: n }, (_, i) => {
        const h = (Y0 - Y1) * (0.25 + 0.75 * (i / (n - 1)) ** 1.6);
        return `<rect class="s" x="${f1(X0 + i * (bw + gap))}" y="${f1(Y0 - h)}" width="${bw}" height="${f1(h)}"/>`;
      }).join('');
      return { svg: svg + `<path class="s m" d="M${X0 - 4},${Y0} H${X1 + 4}"/>`, cap: args.slice(2).join(' ') || 'small · medium · large' };
    }
    const n = 9, bw = 10, gap = (X1 - X0 - n * bw) / (n - 1);
    const hits = Math.floor(r() * 3);
    let h = 1;
    const svg = Array.from({ length: n }, (_, i) => {
      h *= 0.78 + r() * 0.18;
      const hh = (Y0 - Y1) * h;
      return `<rect class="${i === hits ? 'f' : 's'}" x="${f1(X0 + i * (bw + gap))}" y="${f1(Y0 - hh)}" width="${bw}" height="${f1(hh)}"/>`;
    }).join('');
    return { svg: svg + `<path class="s m" d="M${X0 - 4},${Y0} H${X1 + 4}"/>`, cap: `rank ${hits + 1} of ${n} is the answer` };
  },
  dots(args, r) {
    const cols = 10, rows = 5, total = cols * rows;
    const failing = Number(args[0]) || 4 + Math.floor(r() * 6);
    const bad = new Set();
    while (bad.size < failing) bad.add(Math.floor(r() * total));
    let svg = '';
    for (let i = 0; i < total; i++) {
      const cx = X0 + 6 + (i % cols) * 14.4, cy = Y1 + 10 + Math.floor(i / cols) * 18;
      svg += bad.has(i) ? `<circle class="s" cx="${f1(cx)}" cy="${cy}" r="4"/>` : `<circle class="f" cx="${f1(cx)}" cy="${cy}" r="2.2"/>`;
    }
    return { svg, cap: `${total} cases, ${failing} failing` };
  },
  timeline(args, r) {
    const steps = (args.length ? args : ['retrieve', 'rerank', 'generate', 'check']);
    let x = X0 + 42, svg = '';
    const scale = (X1 - x) * 0.9;
    const w = steps.map(() => 0.1 + r());
    const sum = w.reduce((a, b) => a + b, 0);
    steps.forEach((s, i) => {
      const y = Y1 + 8 + i * (80 / steps.length);
      const ww = (w[i] / sum) * scale;
      svg += `<text x="${X0 - 2}" y="${f1(y + 4)}">${s}</text><rect class="${i === steps.length - 2 ? 'f' : 's'}" x="${f1(x)}" y="${f1(y - 2)}" width="${f1(ww)}" height="7"/>`;
      x += ww;
    });
    const budget = X0 + 42 + scale * 1.04;
    svg += `<path class="s m d" d="M${f1(budget)},${Y1} V${Y0}"/><text x="${f1(budget - 22)}" y="${Y0 + 8}">budget</text>`;
    return { svg, cap: 'time, allocated left to right' };
  },
  stack(args) {
    const labels = args.length ? args.join(' ').split(',') : ['evals', 'guardrails', 'model', 'retrieval', 'prompts'];
    const n = labels.length, gap = 4, hh = (Y0 - Y1 - gap * (n - 1)) / n;
    const svg = labels.map((l, i) => {
      const y = Y1 + i * (hh + gap);
      const model = l.trim() === 'model';
      return `<rect class="${model ? 'f' : 's'}" x="${model ? 58 : X0}" y="${f1(y)}" width="${model ? 44 : X1 - X0}" height="${f1(hh)}"/>` +
        (model ? '' : `<text x="${X0 + 5}" y="${f1(y + hh / 2 + 3)}">${l.trim()}</text>`);
    }).join('');
    return { svg, cap: 'the model is one layer' };
  },
  modules(args, r) {
    const cols = 5, rows = 3, cw = 22, ch = 18, gx = (X1 - X0 - cols * cw) / (cols - 1), gy = (Y0 - Y1 - rows * ch) / (rows - 1);
    let svg = '';
    const pos = [];
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const x = X0 + i * (cw + gx), y = Y1 + j * (ch + gy);
      pos.push([x + cw / 2, y + ch / 2]);
      svg += `<rect class="${r() < 0.12 ? 'f' : 's'}" x="${f1(x)}" y="${f1(y)}" width="${cw}" height="${ch}"/>`;
    }
    for (let k = 0; k < 7; k++) {
      const a = pos[Math.floor(r() * pos.length)], b = pos[Math.floor(r() * pos.length)];
      if (a !== b) svg = `<path class="s m d" d="M${f1(a[0])},${f1(a[1])} L${f1(b[0])},${f1(b[1])}"/>` + svg;
    }
    return { svg, cap: 'small parts, explicit seams' };
  },
  loop(args) {
    const max = args[0] || '8';
    const cx = 62, cy = 55, rr = 34;
    const svg =
      `<path class="s w" d="M${cx + rr},${cy} A${rr},${rr} 0 1 1 ${f1(cx + rr * Math.cos(-0.5))},${f1(cy + rr * Math.sin(-0.5))}"/>` +
      `<path class="s w" d="M${f1(cx + rr * Math.cos(-0.5) - 5)},${f1(cy + rr * Math.sin(-0.5) - 4)} L${f1(cx + rr * Math.cos(-0.5))},${f1(cy + rr * Math.sin(-0.5))} L${f1(cx + rr * Math.cos(-0.5) + 6)},${f1(cy + rr * Math.sin(-0.5) - 1)}"/>` +
      `<circle class="f" cx="${cx}" cy="${cy}" r="5"/>` +
      `<path class="s m" d="M${cx + rr},${cy} H${X1}"/><path class="s" d="M${X1 - 5},${cy - 4} L${X1},${cy} L${X1 - 5},${cy + 4}"/>` +
      `<text x="${cx + rr + 8}" y="${cy - 6}">exit</text><text x="${cx - 12}" y="${cy + rr + 14}">n ≤ ${max}</text>`;
    return { svg, cap: 'a loop with an exit' };
  },
  tokens(args, r) {
    let svg = '', y = Y1 + 4;
    const win = args[0] === 'window';
    for (let row = 0; row < 5; row++) {
      let x = X0;
      while (x < X1 - 8) {
        const w = Math.min(4 + Math.floor(r() * 16), X1 - x);
        const inWin = win && row >= 1 && row <= 3;
        svg += `<rect class="${inWin && r() < 0.18 ? 'f' : 's'}${inWin || !win ? '' : ' m'}" x="${x}" y="${y}" width="${w}" height="10"/>`;
        x += w + 3;
      }
      y += 18;
    }
    if (win) svg += `<path class="s d" d="M${X0 - 5},${Y1 + 20} H${X1 + 4} V${Y1 + 76} H${X0 - 5} Z"/>`;
    return { svg, cap: win ? 'what the model can see' : 'text, counted in pieces' };
  },
  chunks(args, r) {
    let svg = '', y = Y1;
    for (let i = 0; i < 9; i++) {
      const w = 60 + r() * (X1 - X0 - 60);
      svg += `<path class="s m" d="M${X0},${f1(y)} H${f1(X0 + w)}"/>`;
      y += 9;
      if (i === 2 || i === 6) {
        svg += `<path class="s d" d="M${X0 - 6},${f1(y - 4)} H${X1 + 4}"/><text x="${X1 - 6}" y="${f1(y - 6)}">✂</text>`;
        y += 3;
      }
    }
    return { svg, cap: 'cut at the seams of meaning' };
  },
  scatter(args, r) {
    const centres = [[45, 40], [115, 35], [90, 82]];
    let svg = '';
    centres.forEach(([cx, cy], k) => {
      for (let i = 0; i < 11; i++) {
        const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 17;
        svg += `<circle class="${k === 0 && i === 0 ? 's' : 'f'}" cx="${f1(cx + Math.cos(a) * d)}" cy="${f1(cy + Math.sin(a) * d)}" r="${k === 0 && i === 0 ? 4 : 1.6}"/>`;
      }
    });
    return { svg, cap: 'meaning, as distance' };
  },
  branch(args) {
    const labels = args.length ? args.join(' ').split(',').map(s => s.trim()) : ['buy', 'build', 'wait'];
    const sx = X0, sy = 55, ex = 84;
    let svg = `<circle class="f" cx="${sx}" cy="${sy}" r="3"/>`;
    labels.forEach((l, i) => {
      const ey = Y1 + 8 + i * ((Y0 - Y1 - 16) / Math.max(1, labels.length - 1));
      svg += `<path class="s${i === 0 ? ' w' : ' m'}" d="M${sx},${sy} C${sx + 50},${sy} ${ex - 50},${f1(ey)} ${ex},${f1(ey)}"/><circle class="${i === 0 ? 'f' : 's'}" cx="${ex}" cy="${f1(ey)}" r="3"/><text x="${ex + 8}" y="${f1(ey + 3)}">${l}</text>`;
    });
    return { svg, cap: 'one decision, several roads' };
  },
  cross() {
    const cx = 80, cy = 55;
    const svg =
      `<path class="s m" d="M${X0},${cy} H${X1} M${cx},${Y1 - 4} V${Y0 + 4}"/>` +
      `<circle class="s" cx="${cx}" cy="${cy}" r="14"/><circle class="s m d" cx="${cx}" cy="${cy}" r="30"/><circle class="f" cx="${cx}" cy="${cy}" r="2"/>` +
      `<text x="${cx + 6}" y="${cy - 6}">36.85° S</text><text x="${cx + 6}" y="${cy + 12}">174.76° E</text>`;
    return { svg, cap: 'here, approximately' };
  },
  venn(args) {
    const apart = args[0] === 'apart';
    const labels = args.slice(1).join(' ').split(',').map(s => s.trim()).filter(Boolean);
    const [la, lb] = labels.length ? labels : ['lexical', 'semantic'];
    const ax = apart ? 46 : 62, bx = apart ? 114 : 98, r = apart ? 28 : 32;
    let svg = `<circle class="s${apart ? ' m' : ''}" cx="${ax}" cy="52" r="${r}"/><circle class="s" cx="${bx}" cy="52" r="${r}"/>`;
    if (!apart) svg = `<clipPath id="vc"><circle cx="${ax}" cy="52" r="${r}"/></clipPath><circle class="f t" cx="${bx}" cy="52" r="${r}" clip-path="url(#vc)"/>` + svg;
    svg += `<text x="${ax - 18}" y="${Y0 + 8}">${la}</text><text x="${bx - 14}" y="${Y0 + 8}">${lb}</text>`;
    return { svg, cap: apart ? 'disjoint, deliberately' : 'the overlap is the point' };
  },
  dialogue() {
    let svg = `<circle class="s" cx="30" cy="55" r="12"/><circle class="f" cx="130" cy="55" r="12"/>`;
    for (let i = 0; i < 5; i++) {
      const y = 30 + i * 12, ltr = i % 2 === 0;
      svg += `<path class="s${ltr ? '' : ' m'}" d="M${ltr ? 48 : 112},${y} H${ltr ? 104 : 56}"/><path class="s${ltr ? '' : ' m'}" d="${ltr ? `M100,${y - 3} L104,${y} L100,${y + 3}` : `M60,${y - 3} L56,${y} L60,${y + 3}`}"/>`;
    }
    return { svg, cap: 'one hour, both directions' };
  },
  lines(args, r) {
    let svg = '';
    const mark = 2 + Math.floor(r() * 4);
    for (let i = 0; i < 8; i++) {
      const y = Y1 + 4 + i * 11.5, w = 70 + r() * (X1 - X0 - 70);
      svg += `<path class="s${i === mark ? ' w' : ' m'}" d="M${X0},${f1(y)} H${f1(X0 + w)}"/>`;
      if (i === mark) svg += `<path class="s" d="M${X0 - 6},${f1(y - 6)} V${f1(y + 6)}"/><text x="${f1(X0 + w + 4)}" y="${f1(y + 3)}">?</text>`;
    }
    return { svg, cap: 'one claim worth testing' };
  },
  envelope() {
    const svg =
      `<rect class="s" x="30" y="25" width="100" height="62"/><path class="s" d="M30,25 L80,62 L130,25"/>` +
      `<path class="s m" d="M30,87 L68,54 M130,87 L92,54"/><path class="s d" d="M120,18 L150,4 M150,4 H140 M150,4 V14"/>`;
    return { svg, cap: 'eaden@superlinear.nz' };
  },
  type(args) {
    const svg =
      `<text class="big" x="${X0}" y="52">slice app</text><rect class="f" x="${X0 + 94}" y="38" width="7" height="17"/>` +
      `<path class="s w" d="M${X0},62 H${X0 + 90}"/>` +
      `<path class="s" d="M60,62 C60,78 40,74 40,92"/><path class="s m" d="M60,62 V92"/><path class="s m" d="M60,62 C60,78 80,74 80,92"/>` +
      `<text x="30" y="104">task</text><text x="50" y="104">ask</text><text x="74" y="104">go</text>`;
    return { svg, cap: 'intent, before enter' };
  },
  shell() {
    const svg =
      `<rect class="s m" x="${X0 - 4}" y="${Y1}" width="${X1 - X0 + 8}" height="${Y0 - Y1}"/>` +
      `<text class="mid" x="${X0 + 4}" y="40"># rm -rf "$DIR"/</text>` +
      `<text x="${X0 + 4}" y="58">DIR=</text><path class="s d" d="M${X0 + 24},58 H${X0 + 60}"/>` +
      `<text class="mid" x="${X0 + 4}" y="82"># rm -rf /</text><rect class="f" x="${X0 + 68}" y="73" width="6" height="11"/>`;
    return { svg, cap: 'an empty variable, expanded' };
  },
  glyph() {
    return { svg: `<text class="huge" x="${X0}" y="88">Aa</text><path class="s m d" d="M${X0},88.5 H${X1}"/><path class="s m d" d="M${X0},50 H${X1}"/>`, cap: 'Courier Prime, regular' };
  },
  wave(args, r) {
    const ref = [], gen = [];
    for (let i = 0; i <= 40; i++) {
      const x = X0 + (i / 40) * (X1 - X0);
      const y = 55 - Math.sin(i / 6) * 22;
      const drift = i > 18 ? (i - 18) * (1.2 + r() * 0.4) : 0;
      ref.push(`${f1(x)},${f1(y)}`);
      gen.push(`${f1(x)},${f1(y + drift * 0.9 - (i > 18 ? 0 : 0))}`);
    }
    return { svg: `<polyline class="s m d" points="${ref.join(' ')}"/><polyline class="s w" points="${gen.join(' ')}"/>`, cap: 'fluent, and drifting' };
  },
};

let figNo = 0;
function figure(page) {
  if (!page.meta.figure || page.meta.figure === 'none') return '';
  const spec = page.meta.figure.split(/\s+/);
  const gen = FIG[spec[0]];
  if (!gen) { fail(`${page.file}: unknown figure "${spec[0]}"`); return ''; }
  const { svg, cap } = gen(spec.slice(1), rng(page.slug));
  figNo += 1;
  return `<figure class="fig"><svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${svg}</svg><figcaption>${cap}</figcaption></figure>`;
}

// ---------------------------------------------------------------- template

const markSvg = (cls, id) => `<svg class="${cls}" viewBox="0 0 1004 1085" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" class="g1"/><stop offset=".25" class="g2"/><stop offset=".5" class="g3"/><stop offset=".75" class="g4"/><stop offset="1" class="g5"/></linearGradient></defs><path class="base" fill-rule="evenodd" d="${LOGO_D}"/><path class="glow" fill-rule="evenodd" fill="url(#${id})" d="${LOGO_D}"/></svg>`;

function header(page) {
  const nav = NAV.map(([href, label]) =>
    `<a href="${href}" class="to-${href.replace(/\//g, '')}${page.url === href || (page.section && href === `/${page.section}/`) ? ' on' : ''}">${label}</a>`).join('');
  if (page.slug === 'index') {
    return `<header class="top"><nav class="sections" aria-label="Sections">${nav}</nav></header>`;
  }
  const crumbs = ['<a class="mark" href="/" aria-label="Superlinear, home">' + markSvg('m', 'mg') + '</a>', '<a class="home" href="/">superlinear</a>'];
  if (page.section) {
    crumbs.push(`<a class="to-${page.section}" href="/${page.section}/">${SECTION_NAMES[page.section] || page.section}</a>`);
  }
  if (!page.isSectionIndex) crumbs.push(`<span aria-current="page">${esc((page.meta.crumb || page.meta.title).toLowerCase())}</span>`);
  return `<header class="top"><nav class="crumbs" aria-label="Breadcrumb">${crumbs.join('<span class="slash">/</span>')}</nav><nav class="sections" aria-label="Sections">${nav}</nav></header>`;
}

function after(page) {
  if (page.hidden || page.slug === 'index') return '';
  const rows = [];
  const from = pages.filter(p => p.links.has(page.slug) && !p.hidden).sort((a, b) => title(a).localeCompare(title(b)));
  if (from.length) rows.push(`<p><span class="label">Linked from</span> ${from.map(p => pageLink(p, esc(p.meta.title))).join('<span class="sep"> · </span>')}</p>`);
  if (page.section && !page.isSectionIndex) {
    const sibs = sectionPages(page.section);
    const i = sibs.indexOf(page);
    const prev = sibs[(i - 1 + sibs.length) % sibs.length], next = sibs[(i + 1) % sibs.length];
    rows.push(`<p class="pn"><span class="label">${esc(SECTION_NAMES[page.section])}</span> ← ${pageLink(prev, esc(prev.meta.title))}<span class="sep"> · </span>${pageLink(next, esc(next.meta.title))} →</p>`);
  }
  return rows.length ? `<aside class="after">${rows.join('')}</aside>` : '';
}

function hero() {
  return `<div class="logo" role="img" aria-label="The Superlinear mark">${markSvg('l', 'lg')}</div>`;
}

function render(page, body) {
  const home = page.slug === 'index';
  const fullTitle = home ? 'Superlinear — applied AI, Auckland' : `${page.meta.title} · Superlinear`;
  const trailingFig = !home && !page._figPlaced ? figure(page) : '';
  const head = home
    ? `${hero()}<h1 class="word">superlinear</h1>`
    : `<h1>${smart(esc(page.meta.title))}</h1>${page.meta.dek ? `<p class="dek">${smart(inline(page.meta.dek, page))}</p>` : ''}${page.meta.date ? `<p class="meta">${esc(page.meta.date)}</p>` : ''}`;
  return `<!doctype html>
<html lang="en-NZ">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${attr(page.meta.description || '')}">
${page.hidden ? '' : `<link rel="canonical" href="${SITE}${page.url}">\n`}<meta property="og:title" content="${attr(fullTitle)}">
<meta property="og:description" content="${attr(page.meta.description || '')}">
<meta name="theme-color" content="#dfded9">
<link rel="icon" href="/logo.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Courier+Prime:ital,wght@0,400;0,700;1,400;1,700&display=swap">
<link rel="stylesheet" href="/assets/site.css?v=${CSS_VER}">
</head>
<body class="${home ? 'home' : page.section ? `in-${page.section}` : 'page'}">
<div class="wrap">
<a class="skip-link" href="#main">Skip to content</a>
${header(page)}
<main id="main">
<article>
${head}
${body}
${trailingFig}
</article>
${after(page)}
</main>
<footer class="foot"><span>© ${YEAR} Superlinear®</span><span>Auckland, NZ</span><span><a href="/colophon/">colophon</a></span></footer>
</div>
</body>
</html>
`;
}

// ---------------------------------------------------------------- build

const bodies = new Map(pages.map(p => [p, blocks(p.body, p)]));
const outputs = [];
for (const p of pages) {
  const html = render(p, bodies.get(p));
  const dest = path.join(ROOT, p.out);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, html);
  outputs.push(p.out.split(path.sep).join('/'));
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.filter(p => !p.hidden).map(p => `  <url><loc>${SITE}${p.url}</loc></url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemap);
outputs.push('sitemap.xml');

// remove files generated by a previous build that no longer have a source page
if (fs.existsSync(MANIFEST)) {
  const keep = new Set(outputs);
  for (const old of fs.readFileSync(MANIFEST, 'utf8').split('\n').filter(Boolean)) {
    if (keep.has(old)) continue;
    const abs = path.join(ROOT, old);
    if (fs.existsSync(abs)) fs.rmSync(abs);
    let dir = path.dirname(abs);
    while (dir !== ROOT && fs.existsSync(dir) && fs.readdirSync(dir).length === 0) { fs.rmdirSync(dir); dir = path.dirname(dir); }
  }
}
fs.writeFileSync(MANIFEST, outputs.sort().join('\n') + '\n');

// orphan check: every visible page should be linked from somewhere in prose
for (const p of pages) {
  if (p.hidden || p.slug === 'index') continue;
  if (!pages.some(q => q.links.has(p.slug))) console.warn(`note: nothing links to ${p.url} in prose`);
}

if (errors.length) {
  console.error(errors.map(e => '✗ ' + e).join('\n'));
  process.exit(1);
}
console.log(`built ${pages.length} pages, ${figNo} figures`);
