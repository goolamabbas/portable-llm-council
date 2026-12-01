import { readFileSync, copyFileSync, mkdirSync, writeFileSync, readdirSync, rmSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = resolve(root, '_site');
const example = 'examples/commercial-laundry/';
const siteBase = 'https://goolamabbas.github.io/portable-llm-council';

const read = path => readFileSync(resolve(root, path), 'utf8');
const escapeHtml = text =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const write = (path, text) => {
  const target = resolve(output, path);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, text);
};

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[`*_[\]()]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function extLink(href, label) {
  return `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${label} <span aria-hidden="true">↗</span><span class="sr-only">(opens in a new tab)</span></a>`;
}

function formatInline(raw, linkTransform) {
  const tokens = [];
  const stash = html => {
    const idx = tokens.length;
    tokens.push(html);
    return `\u0000T${idx}\u0000`;
  };

  let text = escapeHtml(raw);

  // Inline code first so markdown syntax inside code stays literal.
  text = text.replace(/`([^`]+)`/g, (_, code) => stash(`<code>${code}</code>`));

  // Links [label](url)
  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
    const unescapedHref = href.replaceAll('&amp;', '&');
    const resolved = linkTransform ? linkTransform(unescapedHref) : unescapedHref;
    const inner = formatInline(label.replaceAll('&amp;', '&').replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"'), null);
    if (/^https?:\/\//.test(resolved)) {
      return stash(extLink(resolved, inner));
    }
    return stash(`<a href="${escapeHtml(resolved)}">${inner}</a>`);
  });

  // Bold and italic (never single-tilde strikethrough).
  text = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  text = text.replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, '$1<em>$2</em>');

  return text.replace(/\u0000T(\d+)\u0000/g, (_, i) => tokens[Number(i)]);
}

function renderMarkdown(markdown, { linkTransform = null, copyableTextBlocks = false, idPrefix = 'md' } = {}) {
  // Strip YAML frontmatter if present.
  const stripped = markdown.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n*/, '');
  const lines = stripped.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  const usedIds = new Map();
  let codeCounter = 0;

  const uniqueId = text => {
    const base = slugify(text) || 'section';
    const count = usedIds.get(base) || 0;
    usedIds.set(base, count + 1);
    return count === 0 ? base : `${base}-${count}`;
  };

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];

    if (/^\s*$/.test(line)) {
      i += 1;
      continue;
    }

    // Fenced code blocks (3 or 4 backticks)
    const fence = line.match(/^(`{3,4})(.*)$/);
    if (fence) {
      const marker = fence[1];
      const lang = fence[2].trim().toLowerCase();
      const body = [];
      i += 1;
      while (i < lines.length && !lines[i].startsWith(marker)) {
        body.push(lines[i]);
        i += 1;
      }
      if (i < lines.length) i += 1;
      const codeText = body.join('\n');
      if (copyableTextBlocks && (lang === 'text' || lang === 'bash' || lang === 'sh')) {
        codeCounter += 1;
        const cid = `${idPrefix}-code-${codeCounter}`;
        const btnLabel = lang === 'text' ? 'Copy prompt' : 'Copy command';
        out.push(
          `<div class="codebox"><div class="codebox-bar"><button type="button" class="copy" data-copy="${cid}">${btnLabel}</button><span class="copy-status" role="status" aria-live="polite"></span></div><pre id="${cid}">${escapeHtml(codeText)}</pre></div>`
        );
      } else {
        out.push(`<pre><code>${escapeHtml(codeText)}</code></pre>`);
      }
      continue;
    }

    // Headings
    const heading = line.match(/^(#{1,4})\s+(.+?)\s*$/);
    if (heading) {
      const level = heading[1].length;
      const text = heading[2];
      const id = uniqueId(text);
      out.push(`<h${level} id="${id}">${formatInline(text, linkTransform)}</h${level}>`);
      i += 1;
      continue;
    }

    // Horizontal rule
    if (/^---+$/.test(line.trim())) {
      out.push('<hr>');
      i += 1;
      continue;
    }

    // Markdown table
    if (line.includes('|') && i + 1 < lines.length && /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1])) {
      const splitRow = row =>
        row
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map(cell => cell.trim());
      const headers = splitRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].includes('|') && !/^\s*$/.test(lines[i])) {
        rows.push(splitRow(lines[i]));
        i += 1;
      }
      const headHtml = headers.map(h => `<th>${formatInline(h, linkTransform)}</th>`).join('');
      const bodyHtml = rows
        .map(r => `<tr>${r.map(cell => `<td>${formatInline(cell, linkTransform)}</td>`).join('')}</tr>`)
        .join('');
      out.push(
        `<div class="table-scroll" role="region" tabindex="0"><table><thead><tr>${headHtml}</tr></thead><tbody>${bodyHtml}</tbody></table></div>`
      );
      continue;
    }

    // Blockquote
    if (line.startsWith('>')) {
      const quoteLines = [];
      while (i < lines.length && lines[i].startsWith('>')) {
        quoteLines.push(lines[i].replace(/^>\s?/, ''));
        i += 1;
      }
      out.push(`<blockquote>${formatInline(quoteLines.join(' '), linkTransform)}</blockquote>`);
      continue;
    }

    // Unordered list
    if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*]\s+/, ''));
        i += 1;
      }
      out.push(`<ul>${items.map(item => `<li>${formatInline(item, linkTransform)}</li>`).join('')}</ul>`);
      continue;
    }

    // Ordered list
    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+\.\s+/, ''));
        i += 1;
      }
      out.push(`<ol>${items.map(item => `<li>${formatInline(item, linkTransform)}</li>`).join('')}</ol>`);
      continue;
    }

    // Paragraph
    const para = [];
    while (
      i < lines.length &&
      !/^\s*$/.test(lines[i]) &&
      !/^(#{1,4})\s+/.test(lines[i]) &&
      !/^(`{3,4})/.test(lines[i]) &&
      !/^\s*[-*]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i]) &&
      !lines[i].startsWith('>') &&
      !(lines[i].includes('|') && i + 1 < lines.length && /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1]))
    ) {
      para.push(lines[i].trim());
      i += 1;
    }
    out.push(`<p>${formatInline(para.join(' '), linkTransform)}</p>`);
  }

  return out.join('\n');
}

function pageChrome({ title, description, canonicalPath, depth = 1, activeNav = '', breadcrumbHref, breadcrumbLabel, eyebrow, heading, lead = '', bodyHtml }) {
  const prefix = depth === 0 ? './' : '../'.repeat(depth);
  const canonical = `${siteBase}${canonicalPath}`;
  const navItems = [
    { key: 'how', href: `${prefix}#how-it-works`, label: 'How it works' },
    { key: 'sample', href: `${prefix}sample/`, label: 'Example' },
    { key: 'when', href: `${prefix}when-to-use/`, label: 'When to use' },
    { key: 'start', href: `${prefix}get-started/`, label: 'Get started' },
  ];
  const navHtml = navItems
    .map(item => `<a${item.key === activeNav ? ' aria-current="page"' : ''} href="${item.href}">${item.label}</a>`)
    .join('');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="description" content="${escapeHtml(description)}">
  <title>${escapeHtml(title)} · Portable LLM Council</title>
  <link rel="stylesheet" href="${prefix}assets/style.css">
  <script src="${prefix}assets/site.js" defer></script>
  <link rel="canonical" href="${canonical}">
  <link rel="icon" href="${prefix}assets/favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtml(title)} · Portable LLM Council">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${siteBase}/assets/social-card.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Portable LLM Council: five advisors, five blind reviews, one chair.">
  <meta name="twitter:card" content="summary_large_image">
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header>
    <div class="wrap">
      <a class="brand" href="${prefix}"><span class="mark" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>Portable LLM Council</a>
      <nav aria-label="Main navigation">${navHtml}</nav>
    </div>
  </header>
  <main id="main">
    <div class="wrap reading">
      <section class="subhero">
        <p class="breadcrumb"><a href="${breadcrumbHref}">← ${escapeHtml(breadcrumbLabel)}</a></p>
        <div class="eyebrow">${escapeHtml(eyebrow)}</div>
        <h1>${escapeHtml(heading)}</h1>
        ${lead ? `<p class="lead">${escapeHtml(lead)}</p>` : ''}
      </section>
      <section class="section rendered-md">
        ${bodyHtml}
      </section>
    </div>
  </main>
  <footer>
    <div class="wrap">
      <div>
        <p>Adapted from ${extLink('https://x.com/itsolelehmann/status/2038661433626333649', 'Ole Lehmann’s council workflow')}, which draws on ${extLink('https://github.com/karpathy/llm-council', 'Andrej Karpathy’s LLM Council')}.</p>
        <p>By Yusuf Goolamabbas · <a href="${prefix}license/">MIT License</a> for the author’s contributions.</p>
      </div>
      <div class="footerlinks">
        <a href="${prefix}skill/">Skill &amp; roles</a>
        <a href="${prefix}credits/">Credits</a>
        <a href="${prefix}license/">License</a>
        ${extLink('https://github.com/goolamabbas/portable-llm-council/releases', 'Releases')}
        ${extLink('https://github.com/goolamabbas/portable-llm-council', 'GitHub')}
      </div>
    </div>
  </footer>
</body>
</html>
`;
}

// Clean output dir
rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });

const transcript = read(example + 'council-transcript-20260928T231041Z.md');
const factoryTranscript = read(example + 'factory-droid/council-transcript-20261120T113220Z.md');
const readme = read('README.md');
const scenario = read(example + 'decision-brief.md');
const skillMd = read('llm-council/SKILL.md');

// Extract skill version from SKILL.md metadata.version
const versionMatch = skillMd.match(/^---\r?\n[\s\S]*?^\s+version:\s*["']?([^"'\r\n]+)["']?\s*$/m);
if (!versionMatch) throw new Error('Missing metadata.version in llm-council/SKILL.md');
const skillVersion = versionMatch[1].trim();

// Ensure deterministic bundle checksum is present and read it
const sumsPath = resolve(root, 'dist/SHA256SUMS');
if (!existsSync(sumsPath)) {
  execFileSync('python3', [resolve(root, 'scripts/package-release.py')], { stdio: 'inherit' });
}
const sumsText = readFileSync(sumsPath, 'utf8');
const bundleHashMatch = sumsText.match(/^([0-9a-f]{64})\s+portable-llm-council-bundle\.zip$/m);
if (!bundleHashMatch) throw new Error('Missing portable-llm-council-bundle.zip entry in dist/SHA256SUMS');
const bundleSha256 = bundleHashMatch[1];

// Extract only explicitly labeled returned text from Claude transcript, never repeated answers in packets.
const returns = [...transcript.matchAll(/````text\n([\s\S]*?)\n````/g)]
  .filter(m => /return/i.test(transcript.slice(Math.max(0, m.index - 170), m.index)))
  .map(m => m[1]);
if (returns.length !== 12) throw new Error('Expected five advisors, five reviews, two chair attempts');

// Extract all 11 returned answers from Factory Droid transcript
function sectionBetween(text, startRe, endRe) {
  const m1 = startRe.exec(text);
  if (!m1) throw new Error('Missing section: ' + startRe);
  const tail = text.slice(m1.index + m1[0].length);
  const m2 = endRe ? endRe.exec(tail) : null;
  return (m2 ? tail.slice(0, m2.index) : tail).trim();
}
const fRound1 = sectionBetween(factoryTranscript, /^## Round 1: Independent Advisor Responses\s*$/m, /^## Revealed Identity Mapping\s*$/m);
const fRound2 = sectionBetween(factoryTranscript, /^## Round 2: Blind Peer Reviews\s*$/m, /^## Round 3: Chair Synthesis/m);
const fChair = sectionBetween(factoryTranscript, /^## Round 3: Chair Synthesis[^\n]*\n+/m, /^## Independent Verification/m);
const fAdvisors = fRound1.split(/^### Advisor \d+ [^\n]+\n+/m).slice(1).map(s => s.trim());
const fReviews = fRound2.split(/^### Reviewer \d+ [^\n]+\n+/m).slice(1).map(s => s.trim());
if (fAdvisors.length !== 5 || fReviews.length !== 5 || !fChair) {
  throw new Error(`Expected 5 Droid advisors, 5 reviews, 1 chair; got ${fAdvisors.length}/${fReviews.length}`);
}
const factoryReturns = [...fAdvisors, ...fReviews, fChair];

function promptStarting(prefix) {
  const blocks = [...readme.matchAll(/```text\n([\s\S]*?)\n```/g)].map(match => match[1]);
  const found = blocks.filter(block => block.startsWith(prefix));
  if (found.length !== 1) throw new Error('Expected one README prompt: ' + prefix);
  return found[0];
}

const replacements = {
  SKILL_VERSION: escapeHtml(skillVersion),
  BUNDLE_SHA256: escapeHtml(bundleSha256),
  SCENARIO_HTML: renderMarkdown(scenario, { idPrefix: 'brief' }),
  INSTALL_PROMPT: escapeHtml(promptStarting(`Read https://raw.githubusercontent.com/goolamabbas/portable-llm-council/v${skillVersion}/install.md`)),
  DISCOVERY_PROMPT: escapeHtml(promptStarting('Check whether you discover the llm-council skill')),
  ...Object.fromEntries(
    [...returns.slice(0, 10), returns[11]].map((text, i) => [
      'ANSWER_' + i,
      renderMarkdown(text, { idPrefix: `ans-${i}` }),
    ])
  ),
  ...Object.fromEntries(
    factoryReturns.map((text, i) => [
      'FACTORY_ANSWER_' + i,
      renderMarkdown(text, { idPrefix: `fans-${i}` }),
    ])
  ),
};

for (const path of ['index.html', 'sample/index.html', 'get-started/index.html']) {
  const html = read('site/templates/' + path).replace(/\{\{([A-Z_0-9]+)\}\}/g, (_, token) => {
    if (!(token in replacements)) throw new Error('Unknown template token: ' + token);
    return replacements[token];
  });
  if (/\{\{[A-Z_0-9]+\}\}/.test(html)) throw new Error('Unresolved template in ' + path);
  write(path, html);
}

// Rendered subpages inside site chrome
write(
  'when-to-use/index.html',
  pageChrome({
    title: 'When to use the council',
    description: 'Decide when a decision warrants a five-advisor blind council, a single AI reply, or a small experiment, with copyable example prompts.',
    canonicalPath: '/when-to-use/',
    depth: 1,
    activeNav: 'when',
    breadcrumbHref: '../',
    breadcrumbLabel: 'Back to overview',
    eyebrow: 'Decision guide',
    heading: 'When to use the council',
    lead: 'How to pick between a full council, a quick single chat, and a small real-world test, plus copyable decision prompts.',
    bodyHtml: renderMarkdown(read('docs/when-to-use.md').replace(/^#\s+.*\n+/, ''), {
      copyableTextBlocks: true,
      idPrefix: 'when',
    }),
  })
);

const refLinkTransform = href => {
  const m = href.match(/^(?:references\/)?([a-z0-9-]+)\.md(#.*)?$/);
  if (m) return `${m[1]}.html${m[2] || ''}`;
  return href;
};

const adapterList = [
  ['subagents', 'Shared assignments & dispatch templates', 'references/subagents.md'],
  ['claude-code', 'Claude Code', 'references/claude-code.md'],
  ['factory-droid', 'Droid (Factory)', 'references/factory-droid.md'],
  ['opencode', 'OpenCode 2.x', 'references/opencode.md'],
  ['commandcode', 'Command Code', 'references/commandcode.md'],
  ['codex', 'Codex & ChatGPT Desktop', 'references/codex.md'],
];

const skillCards = `<div class="agent-links">${adapterList
  .map(([slug, label]) => `<a href="${slug}.html">${escapeHtml(label)} →</a>`)
  .join('')}</div>`;

write(
  'skill/index.html',
  pageChrome({
    title: 'Skill & roles',
    description: 'Read the llm-council SKILL.md instructions, shared subagent assignments, and harness execution notes.',
    canonicalPath: '/skill/',
    depth: 1,
    activeNav: '',
    breadcrumbHref: '../',
    breadcrumbLabel: 'Back to overview',
    eyebrow: 'Source methodology',
    heading: 'The llm-council skill & roles',
    lead: 'One shared Agent Skill (SKILL.md) defines the council method, paired with three required native role files (advisor, reviewer, chair) across five supported harnesses (tool restrictions vary by app). If any role is missing, your assistant stops and tells you what to install instead of quietly downgrading.',
    bodyHtml:
      `<p>Inspect the exact skill instructions below or open the shared assignment contract and harness execution notes:</p>${skillCards}` +
      renderMarkdown(read('llm-council/SKILL.md').replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n*/, '').replace(/^#\s+.*\n+/, ''), {
        linkTransform: refLinkTransform,
        idPrefix: 'skill',
      }) +
      `<div class="actions"><a class="button" href="../get-started/">Install the council →</a><a class="button secondary" href="../sample/">See a real example →</a></div>`,
  })
);

for (const [slug, label, relPath] of adapterList) {
  const md = read('llm-council/' + relPath).replace(/^#\s+.*\n+/, '');
  write(
    `skill/${slug}.html`,
    pageChrome({
      title: label,
      description: `${label} — execution and isolation notes for Portable LLM Council.`,
      canonicalPath: `/skill/${slug}.html`,
      depth: 1,
      activeNav: '',
      breadcrumbHref: './',
      breadcrumbLabel: 'Back to Skill & roles',
      eyebrow: slug === 'subagents' ? 'Shared contract' : 'App execution notes',
      heading: label,
      bodyHtml: renderMarkdown(md, { linkTransform: refLinkTransform, idPrefix: slug }),
    })
  );
}

write(
  'credits/index.html',
  pageChrome({
    title: 'Credits & attribution',
    description: 'Origins, methodological lineage, and source terms for Portable LLM Council.',
    canonicalPath: '/credits/',
    depth: 1,
    activeNav: '',
    breadcrumbHref: '../',
    breadcrumbLabel: 'Back to overview',
    eyebrow: 'Attribution',
    heading: 'Credits & source terms',
    bodyHtml: renderMarkdown(read('docs/attribution.md').replace(/^#\s+.*\n+/, ''), { idPrefix: 'credits' }),
  })
);

write(
  'license/index.html',
  pageChrome({
    title: 'MIT License',
    description: 'MIT License for Yusuf Goolamabbas’s contributions to Portable LLM Council.',
    canonicalPath: '/license/',
    depth: 1,
    activeNav: '',
    breadcrumbHref: '../',
    breadcrumbLabel: 'Back to overview',
    eyebrow: 'Open-source license',
    heading: 'MIT License',
    lead: 'MIT License for Yusuf Goolamabbas’s contributions. See Credits & source terms for upstream attribution.',
    bodyHtml: `<pre class="license-text">${escapeHtml(read('LICENSE'))}</pre><p><a href="../credits/">Read credits &amp; source terms →</a></p>`,
  })
);

write(
  'sample/claude-check.html',
  pageChrome({
    title: 'Claude Code verification notes',
    description: 'Publication review and verification notes for the September 28, 2026 Claude Code ClearFold run.',
    canonicalPath: '/sample/claude-check.html',
    depth: 1,
    activeNav: 'sample',
    breadcrumbHref: './',
    breadcrumbLabel: 'Back to ClearFold example',
    eyebrow: 'Verification notes · Claude Code run',
    heading: 'Claude Code publication check',
    bodyHtml:
      renderMarkdown(read(example + 'publication-review.md').replace(/^#\s+.*\n+/, ''), { idPrefix: 'claude-check' }) +
      `<div class="actions"><a class="button secondary" href="original-report.html">Open the Claude Code report →</a><a class="button secondary" href="transcript.md" download>Download transcript ↓</a></div>`,
  })
);

write(
  'sample/factory-check.html',
  pageChrome({
    title: 'Factory Droid verification notes',
    description: 'Verification notes for the November 20, 2026 Factory Droid ClearFold run.',
    canonicalPath: '/sample/factory-check.html',
    depth: 1,
    activeNav: 'sample',
    breadcrumbHref: './',
    breadcrumbLabel: 'Back to ClearFold example',
    eyebrow: 'Verification notes · Factory Droid run',
    heading: 'Factory Droid verification check',
    bodyHtml:
      renderMarkdown(read(example + 'factory-droid/verification.md').replace(/^#\s+.*\n+/, ''), { idPrefix: 'factory-check' }) +
      `<div class="actions"><a class="button secondary" href="factory-report.html">Open the Factory Droid report →</a><a class="button secondary" href="factory-transcript.md" download>Download transcript ↓</a></div>`,
  })
);

// Copy static assets and render sample artifacts (adding a non-invasive return bar + mobile table wrapper to built report copies while leaving examples/ untouched)
mkdirSync(resolve(output, 'assets'), { recursive: true });
for (const filename of readdirSync(resolve(root, 'site/assets'))) {
  copyFileSync(resolve(root, 'site/assets', filename), resolve(output, 'assets', filename));
}

function decorateSavedReport(html, label, backHref = './', backLabel = 'Back to ClearFold example') {
  const styleBlock = `<style data-site-wrapper>
.site-return-bar{background:#202f2a;color:#f7f5ee;font:600 14px/1.4 system-ui,-apple-system,sans-serif;padding:10px 16px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between}
.site-return-bar a{color:#e9efbb;text-decoration:underline;text-underline-offset:3px}
.site-table-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch;max-width:100%}
</style>`;
  const bar = `<div class="site-return-bar"><a href="${backHref}">← ${escapeHtml(backLabel)}</a><span>Saved HTML report (${escapeHtml(label)})</span></div>`;
  let out = html.replace(/<\/head>/i, `${styleBlock}\n</head>`);
  out = out.replace(/<body([^>]*)>/i, `<body$1>\n${bar}`);
  out = out.replace(/<table\b/gi, '<div class="site-table-wrap"><table').replace(/<\/table>/gi, '</table></div>');
  return out;
}

write(
  'sample/original-report.html',
  decorateSavedReport(read(example + 'council-report-20260928T231041Z.html'), 'Claude Code · Sep 28, 2026')
);
const factoryExample = resolve(root, example, 'factory-droid');
write(
  'sample/factory-report.html',
  decorateSavedReport(readFileSync(resolve(factoryExample, 'council-report-20261120T113220Z.html'), 'utf8'), 'Factory Droid · Nov 20, 2026')
);
for (const [source, destination] of [
  ['council-transcript-20261120T113220Z.md', 'factory-transcript.md'],
  ['verification.md', 'factory-verification.md'],
]) {
  copyFileSync(resolve(factoryExample, source), resolve(output, 'sample', destination));
}
write('sample/transcript.md', transcript);
write('sample/publication-review.md', read(example + 'publication-review.md'));
write('sample/decision-brief.md', scenario);

// Second worked example: Solo Consultant Retainer (3x2 comparison: OpenCode 2.4.3 + Codex 0.172.0 + Command Code 1.93.6, each with single-prompt baseline)
const retainerDir = 'examples/consultant-retainer/';
const retainerBaseline = read(retainerDir + 'single-prompt-baseline.md');
const retainerVerification = read(retainerDir + 'verification.md');
const retainerTranscript = read(retainerDir + 'council-transcript-20261130T222829Z.md');
const retainerReport = read(retainerDir + 'council-report-20261130T222829Z.html');
const retainerCodexBaseline = read(retainerDir + 'codex/single-prompt-baseline.md');
const retainerCodexTranscript = read(retainerDir + 'codex/council-transcript-20261130T234504Z.md');
const retainerCodexReport = read(retainerDir + 'codex/council-report-20261130T234504Z.html');
const retainerCcBaseline = read(retainerDir + 'commandcode/single-prompt-baseline.md');
const retainerCcTranscript = read(retainerDir + 'commandcode/council-transcript-20261201T061158Z.md');
const retainerCcReport = read(retainerDir + 'commandcode/council-report-20261201T061158Z.html');

write(
  'sample/retainer/index.html',
  pageChrome({
    title: 'Solo consultant retainer: 3×2 comparison (OpenCode, Codex & Command Code)',
    description: '3×2 comparison from a raw 3-sentence prompt across OpenCode 2.4.3 (DeepSeek v4.1 Flash), Codex 0.172.0 (gpt-6.2-sol high), and Command Code 1.93.6 (GLM-5.3 on $10 GOAT): fair single-prompt baselines vs. 11-worker blind councils.',
    canonicalPath: '/sample/retainer/',
    depth: 2,
    activeNav: 'sample',
    breadcrumbHref: '../',
    breadcrumbLabel: 'Back to ClearFold example',
    eyebrow: 'Example 2 · Raw 3-sentence prompt · 3×2 OpenCode, Codex & Command Code comparison',
    heading: 'Single prompt vs. blind council across three harnesses and models',
    lead: 'Same messy 3-sentence solo consultant retainer question run six ways across three distinct model families: OpenCode 2.4.3 (DeepSeek v4.1 Flash: 55.2 s vs. 7.2 min), Codex 0.172.0 (gpt-6.2-sol high: 108.5 s vs. 20.8 min), and Command Code 1.93.6 ($10/mo GOAT, GLM-5.3: 111.9 s vs. 27.6 min). Inspect how model choice changed the verdict and how blind peer review even caught a coordinator brief defect in real time.',
    bodyHtml:
      `<div class="actions" style="margin-bottom:14px">` +
      `<a class="button" href="report.html">Open OpenCode report →</a>` +
      `<a class="button" href="codex-report.html">Open Codex report →</a>` +
      `<a class="button" href="commandcode-report.html">Open Command Code report →</a>` +
      `</div>` +
      `<div class="actions" style="margin-bottom:24px">` +
      `<a class="button secondary" href="transcript.md" download>OpenCode transcript ↓</a>` +
      `<a class="button secondary" href="single-prompt-baseline.md" download>OpenCode baseline ↓</a>` +
      `<a class="button secondary" href="codex-transcript.md" download>Codex transcript ↓</a>` +
      `<a class="button secondary" href="codex-baseline.md" download>Codex baseline ↓</a>` +
      `<a class="button secondary" href="commandcode-transcript.md" download>Command Code transcript ↓</a>` +
      `<a class="button secondary" href="commandcode-baseline.md" download>Command Code baseline ↓</a>` +
      `</div>` +
      renderMarkdown(retainerVerification.replace(/^#\s+.*\n+/, ''), { idPrefix: 'retainer' }) +
      `<details class="card-drawer" id="opencode-baseline-full" style="margin-top:24px"><summary>Read the verbatim OpenCode 2.4.3 single-prompt baseline (55.2 s)</summary><div class="rendered-md">${renderMarkdown(retainerBaseline, { idPrefix: 'oc-baseline' })}</div></details>` +
      `<details class="card-drawer" id="codex-baseline-full" style="margin-top:16px"><summary>Read the verbatim Codex 0.172.0 single-prompt baseline (108.5 s)</summary><div class="rendered-md">${renderMarkdown(retainerCodexBaseline, { idPrefix: 'cx-baseline' })}</div></details>` +
      `<details class="card-drawer" id="commandcode-baseline-full" style="margin-top:16px"><summary>Read the verbatim Command Code 1.93.6 single-prompt baseline (111.9 s)</summary><div class="rendered-md">${renderMarkdown(retainerCcBaseline, { idPrefix: 'cc-baseline' })}</div></details>` +
      `<div class="actions" style="margin-top:24px"><a class="button" href="../../get-started/">Install the council →</a><a class="button secondary" href="../">See ClearFold Laundry example →</a></div>`,
  })
);
write(
  'sample/retainer/report.html',
  decorateSavedReport(retainerReport, 'OpenCode 2.4.3 · DeepSeek v4.1 Flash · Nov 30, 2026', './', 'Back to Retainer 3×2 comparison')
);
write('sample/retainer/transcript.md', retainerTranscript);
write('sample/retainer/single-prompt-baseline.md', retainerBaseline);
write(
  'sample/retainer/codex-report.html',
  decorateSavedReport(retainerCodexReport, 'Codex 0.172.0 · gpt-6.2-sol (high) · Nov 30, 2026', './', 'Back to Retainer 3×2 comparison')
);
write('sample/retainer/codex-transcript.md', retainerCodexTranscript);
write('sample/retainer/codex-baseline.md', retainerCodexBaseline);
write(
  'sample/retainer/commandcode-report.html',
  decorateSavedReport(retainerCcReport, 'Command Code 1.93.6 · GLM-5.3 ($10 GOAT) · Dec 1, 2026', './', 'Back to Retainer 3×2 comparison')
);
write('sample/retainer/commandcode-transcript.md', retainerCcTranscript);
write('sample/retainer/commandcode-baseline.md', retainerCcBaseline);

// robots.txt & sitemap.xml
const canonicalPages = [
  '/',
  '/get-started/',
  '/sample/',
  '/sample/claude-check.html',
  '/sample/factory-check.html',
  '/sample/original-report.html',
  '/sample/factory-report.html',
  '/sample/retainer/',
  '/sample/retainer/report.html',
  '/sample/retainer/codex-report.html',
  '/sample/retainer/commandcode-report.html',
  '/when-to-use/',
  '/skill/',
  ...adapterList.map(([slug]) => `/skill/${slug}.html`),
  '/credits/',
  '/license/',
];
write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${siteBase}/sitemap.xml\n`);
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${canonicalPages
    .map(p => `  <url><loc>${siteBase}${p}</loc></url>`)
    .join('\n')}\n</urlset>\n`
);
write('.nojekyll', '');

console.log('Built Portable LLM Council site into _site/.');
