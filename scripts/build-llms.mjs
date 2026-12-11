#!/usr/bin/env node
// Generate public/llms.txt and public/llms-full.txt from skills.json so the
// LLM-facing indexes can never drift from the real catalog again.
// Runs as part of prebuild (see package.json).

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const SITE = 'https://www.skills.ws';

async function markdownResources(skillName) {
  const skillDir = path.join(ROOT, 'skills', skillName);
  const files = [];
  async function walk(directory) {
    for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
      const target = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        if (entry.name !== 'agents' && entry.name !== 'assets') await walk(target);
      } else if (entry.name.endsWith('.md') && entry.name !== 'SKILL.md') {
        files.push(target);
      }
    }
  }
  await walk(skillDir);
  files.sort();
  return Promise.all(files.map(async (file) => ({
    name: path.relative(skillDir, file),
    content: await fs.readFile(file, 'utf8'),
  })));
}

// A relative link in a bundled reference resolves against that file, not /llms-full.txt.
// Leave example code untouched when assembling the combined document.
function resolveResourceLinks(markdown, source) {
  let fence = "";
  return markdown.split("\n").map((line) => {
    const marker = line.match(/^\s*(`{3,}|~{3,})/u)?.[1];
    if (marker && !fence) { fence = marker; return line; }
    if (fence) {
      if (marker?.startsWith(fence) && line.trim() === marker) fence = "";
      return line;
    }
    return line.replace(/(\[[^\]\n]*\]\()((?:\.\.?\/|references\/|scripts\/|assets\/|reference\.md)[^\s)]*)(\))/gu,
      (_, open, target, close) => open + new URL(target, source).href + close);
  }).join("\n");
}

const { skills, revised } = JSON.parse(await fs.readFile(path.join(ROOT, 'skills.json'), 'utf-8'));
const sorted = [...skills].sort((a, b) => a.name.localeCompare(b.name));
// The catalog's own revision date, not the build clock: prebuild runs on every
// deploy, so `new Date()` advertised a fresh catalog on days nothing changed.
const today = revised;

// ── llms.txt ─────────────────────────────────────────────────
const short = [];
short.push('# skills.ws', '');
short.push(`> ${sorted.length} agent skills for AI coding assistants. Marketing, growth, web3, dev, design, security, ops, and EU compliance.`, '');
short.push('Skills work with OpenClaw, Claude Code, Cursor, Codex, GitHub Copilot, and any agent that supports the SKILL.md standard. Install with: `npx skills-ws install all` (or `npx skills-ws install <name>` for one skill).', '');
short.push(`Last updated: ${today}`, '');
short.push('## Skills', '');
for (const s of sorted) {
  short.push(`- [${s.name}](${SITE}/.well-known/agent-skills/${s.name}/SKILL.md): ${s.description}`);
}
short.push('', '## Catalog resources', '');
short.push(`- [llms-full.txt](${SITE}/llms-full.txt): Instructions and Markdown references for every skill.`);
short.push(`- [skills.json](${SITE}/skills.json): Machine-readable catalog.`);
short.push(`- [sitemap.xml](${SITE}/sitemap.xml): All indexable URLs.`);
short.push('');
await fs.writeFile(path.join(ROOT, 'public', 'llms.txt'), short.join('\n').replace(/[ \t]+$/gm, ''));

// ── llms-full.txt ────────────────────────────────────────────
const full = [];
full.push('# skills.ws — Full Skill Index', '');
full.push(`> ${sorted.length} agent skills for AI coding assistants.`, '');
for (const s of sorted) {
  full.push(`## ${s.name}`);
  const source = `${SITE}/.well-known/agent-skills/${s.name}/SKILL.md`;
  full.push(`Source: ${source}`);
  full.push(`Category: ${s.category}`);
  full.push(`Description: ${s.description}`);
  if (s.features?.length) {
    full.push('Features:');
    for (const f of s.features) full.push(`  - ${f}`);
  }
  if (s.useCases?.length) {
    full.push('Use Cases:');
    for (const u of s.useCases) full.push(`  - ${u}`);
  }
  full.push('');
  if (s.content) full.push(resolveResourceLinks(s.content.trim(), source), '');
  const resources = await markdownResources(s.name);
  for (const resource of resources) {
    full.push(`### Resource: ${resource.name}`, '', resolveResourceLinks(resource.content.trim(), new URL(resource.name, source)), '');
  }
  full.push('---', '');
}
await fs.writeFile(path.join(ROOT, 'public', 'llms-full.txt'), full.join('\n').replace(/[ \t]+$/gm, ''));

console.log(`llms.txt + llms-full.txt regenerated for ${sorted.length} skills`);
