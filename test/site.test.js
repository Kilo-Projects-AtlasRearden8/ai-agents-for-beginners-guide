import { test } from 'node:test';
import { ok, strictEqual, deepStrictEqual } from 'node:assert';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();

function read(p) {
  return readFileSync(join(ROOT, p), 'utf8');
}

test('LICENSE exists with exact Asdale Dynamics copyright line', () => {
  ok(existsSync(join(ROOT, 'LICENSE')), 'LICENSE file must exist');
  const license = read('LICENSE');
  ok(license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'), 'LICENSE must contain exact copyright line');
});

test('README exists and credits Asdale Dynamics, LLC', () => {
  ok(existsSync(join(ROOT, 'README.md')), 'README.md must exist');
  const readme = read('README.md');
  ok(/Asdale Dynamics, LLC/.test(readme), 'README must credit Asdale Dynamics, LLC');
});

test('README has a Usage section with copy-paste commands', () => {
  const readme = read('README.md');
  ok(/# Usage|## Usage/.test(readme), 'README must have a Usage section');
  ok(/```/.test(readme), 'README must contain a code block');
});

test('docs folder has 3+ markdown docs with 3000+ total words', () => {
  const docs = ['docs/01-what-are-ai-agents.md', 'docs/02-what-is-mcp.md', 'docs/03-connecting-tools.md', 'docs/04-starter-skills.md'];
  let totalWords = 0;
  for (const d of docs) {
    ok(existsSync(join(ROOT, d)), `${d} must exist`);
    const words = read(d).split(/\s+/).filter((w) => w.length > 0).length;
    totalWords += words;
  }
  ok(docs.length >= 3, 'there must be 3+ docs');
  ok(totalWords >= 3000, `docs must contain 3000+ words, found ${totalWords}`);
});

test('site HTML files exist', () => {
  const pages = ['site/index.html', 'site/agents.html', 'site/mcp.html', 'site/connecting-tools.html', 'site/starter-skills.html', 'site/worksheet.html', 'site/style.css'];
  for (const p of pages) {
    ok(existsSync(join(ROOT, p)), `${p} must exist`);
  }
});

test('internal HTML links resolve to existing files', () => {
  const pages = [
    'site/index.html',
    'site/agents.html',
    'site/mcp.html',
    'site/connecting-tools.html',
    'site/starter-skills.html',
    'site/worksheet.html',
  ];
  for (const p of pages) {
    const html = read(p);
    const links = [...html.matchAll(/href="([^"]+)"\b/g)].map((m) => m[1]);
    for (const link of links) {
      if (link.startsWith('http') || link.startsWith('#') || link.startsWith('mailto:')) continue;
      const target = join(ROOT, 'site', link);
      ok(existsSync(target), `${p} links to ${link} which does not exist`);
    }
  }
});

test('style.css is linked from every HTML page', () => {
  const pages = [
    'site/index.html',
    'site/agents.html',
    'site/mcp.html',
    'site/connecting-tools.html',
    'site/starter-skills.html',
    'site/worksheet.html',
  ];
  for (const p of pages) {
    const html = read(p);
    ok(html.includes('href="style.css"'), `${p} must link style.css`);
  }
});

test('no TODO / stub / placeholder content in docs or site', () => {
  const files = [
    'docs/01-what-are-ai-agents.md',
    'docs/02-what-is-mcp.md',
    'docs/03-connecting-tools.md',
    'docs/04-starter-skills.md',
    'README.md',
    'site/index.html',
    'site/agents.html',
    'site/mcp.html',
    'site/connecting-tools.html',
    'site/starter-skills.html',
    'site/worksheet.html',
  ];
  const bad = /TODO|FIXME|XXX|placeholder|Lorem ipsum|stub/i;
  for (const f of files) {
    const content = read(f);
    ok(!bad.test(content), `${f} must not contain TODO/stub/placeholder content`);
  }
});

test('no .github/workflows directory', () => {
  ok(!existsSync(join(ROOT, '.github', 'workflows')), 'must not contain .github/workflows');
});

test('package.json test script points to node --test', () => {
  const pkg = JSON.parse(read('package.json'));
  ok(/node --test/.test(pkg.scripts.test), 'test script must use node --test');
});
