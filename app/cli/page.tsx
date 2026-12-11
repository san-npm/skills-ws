import type { Metadata } from "next";
import { getSkills } from "@/lib/skills";
import JsonLd from "@/components/JsonLd";

const skillCount = getSkills().length;

export const metadata: Metadata = {
  title: "npx skills-ws — CLI Reference for skills-ws",
  description: `npx skills-ws installs ${skillCount} agent skills for AI coding assistants from the command line. Run npx skills-ws install all to install every skill, or npx skills-ws install name for a single one. Works with Claude Code, OpenClaw, Cursor, Codex, and GitHub Copilot.`,
  keywords: [
    "npx skills-ws",
    "skills-ws CLI",
    "install agent skills",
    "SKILL.md installer",
    "AI skills command line",
  ],
  openGraph: {
    title: "npx skills-ws — CLI Reference",
    description: `Install and manage ${skillCount} agent skills from the command line with npx skills-ws.`,
    url: "https://www.skills.ws/cli",
    type: "article",
    siteName: "skills.ws",
    images: [{ url: "https://www.skills.ws/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "npx skills-ws — CLI Reference",
    description: `Install ${skillCount} agent skills with npx skills-ws.`,
    images: ["https://www.skills.ws/og.png"],
  },
  alternates: { canonical: "https://www.skills.ws/cli" },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.skills.ws" },
    { "@type": "ListItem", position: 2, name: "CLI Reference", item: "https://www.skills.ws/cli" },
  ],
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to use the skills-ws CLI",
  description:
    "Use npx skills-ws to install one or all agent skills for AI coding assistants directly from your terminal.",
  tool: [{ "@type": "HowToTool", name: "Node.js 18 or later with npx" }],
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Install all skills",
      text: "Run npx skills-ws install all inside your project directory. This installs every skill in the catalog into your agent's skills directory.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Install a single skill",
      text: "Run npx skills-ws install seo-geo (replace seo-geo with any skill name from skills.ws/skills.json) to add just one skill.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Verify the install location",
      text: "Claude Code installs to .claude/skills/, OpenClaw to the workspace skills/ directory (or ~/.openclaw/skills/ globally), Cursor to .cursor/skills/, Codex to .agents/skills/.",
    },
  ],
};

export default function CliPage() {
  const skillCount = getSkills().length;

  return (
    <div className="max-w-[700px] mx-auto px-6 py-16">
      <h1 className="text-2xl font-bold font-sans text-text-main mb-3">npx skills-ws — CLI Reference</h1>
      <p className="text-[15px] text-text-dim font-sans leading-relaxed mb-10">
        <strong className="text-text-main">npx skills-ws</strong> installs agent skills for AI coding assistants —
        Claude Code, OpenClaw, Cursor, Codex, and GitHub Copilot. Run <code className="bg-bg border border-border rounded px-1.5 py-0.5 text-[13px] font-mono text-accent">install all</code> inside any project to install all {skillCount} skills, or <code className="bg-bg border border-border rounded px-1.5 py-0.5 text-[13px] font-mono text-accent">install name</code> for one.
      </p>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-text-main font-sans mb-3">Install all skills</h2>
        <div className="bg-bg border border-border rounded-lg px-5 py-3 font-mono text-[13px] mb-3">
          <span className="text-accent select-none">$ </span>
          <span className="text-text-main">npx skills-ws install all</span>
        </div>
        <p className="text-[14px] text-text-dim font-sans leading-relaxed">
          Copies all {skillCount} skills into the detected skills directory. Works with any SKILL.md-compatible agent. Running <code className="bg-bg border border-border rounded px-1.5 py-0.5 text-[13px] font-mono text-accent">npx skills-ws</code> with no arguments opens an interactive picker instead.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-text-main font-sans mb-3">Install a single skill</h2>
        <div className="bg-bg border border-border rounded-lg px-5 py-3 font-mono text-[13px] mb-3">
          <span className="text-accent select-none">$ </span>
          <span className="text-text-main">npx skills-ws install seo-geo</span>
        </div>
        <p className="text-[14px] text-text-dim font-sans leading-relaxed">
          Install only the skill you need. Replace <code className="bg-bg border border-border rounded px-1.5 py-0.5 text-[13px] font-mono text-accent">seo-geo</code> with any skill name.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-text-main font-sans mb-3">What gets installed</h2>
        <p className="text-[14px] text-text-dim font-sans leading-relaxed mb-3">
          The CLI checks project and user directories for supported agents and falls back to ~/.agents/skills.
        </p>
        <div className="bg-bg border border-border rounded-lg p-5 font-mono text-[13px] text-text-dim space-y-1">
          <div><span className="text-text-muted">Claude Code:</span> <span className="text-text-main">.claude/skills/</span></div>
          <div><span className="text-text-muted">OpenClaw:</span> <span className="text-text-main">skills/</span> <span className="text-text-muted">(workspace) or</span> <span className="text-text-main">~/.openclaw/skills/</span></div>
          <div><span className="text-text-muted">Cursor:</span> <span className="text-text-main">.cursor/skills/</span></div>
          <div><span className="text-text-muted">Codex:</span> <span className="text-text-main">.agents/skills/</span></div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-text-main font-sans mb-3">SKILL.md format</h2>
        <p className="text-[14px] text-text-dim font-sans leading-relaxed mb-4">
          Every skill follows the same structure. The frontmatter tells the agent when to activate,
          the body tells it what to do:
        </p>
        <div className="bg-bg border border-border rounded-lg p-5 font-mono text-[13px] text-text-main overflow-x-auto">
          <pre>{`---
name: seo-geo
description: "SEO & GEO optimization for websites.
  Use when the user wants to improve search
  visibility, audit SEO, or optimize for AI
  search engines."
---

# SEO & GEO Optimization

## Initial Assessment
Understand the site context before auditing:
- What type of site? (SaaS, e-commerce, blog)
- What keywords are priorities?
- Current organic traffic level?

## Technical SEO Audit
### Crawlability
- Check robots.txt for unintentional blocks
- Verify XML sitemap exists and is submitted
...`}</pre>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-text-main font-sans mb-3">CLI commands</h2>
        <p className="text-[14px] text-text-dim font-sans leading-relaxed mb-4">
          These commands use the package <code className="bg-bg border border-border rounded px-1.5 py-0.5 text-[13px] font-mono text-accent">skills-ws</code> on npm.
        </p>
        <div className="space-y-2 text-[13px] font-mono">
          {[
            ["npx skills-ws", "Canonical form. Opens the interactive picker."],
            ["npx skills-ws install all", "Install the full catalog."],
            ["npx skills-ws list", "List available skills."],
            ["npx skills-ws install seo-geo", "Install one specific skill."],
            ["npx skills-ws@latest", "Force the latest version on npm."],
          ].map(([cmd, note]) => (
            <div key={cmd} className="bg-bg border border-border rounded-lg px-4 py-2.5">
              <div><span className="text-accent select-none">$ </span><span className="text-text-main">{cmd}</span></div>
              <div className="text-[12px] text-text-muted font-sans mt-1">{note}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-text-main font-sans mb-3">How do I list installed skills?</h2>
        <p className="text-[14px] text-text-dim font-sans leading-relaxed mb-3">
          Skills install as SKILL.md files in your agent&apos;s skills directory. List them with your file explorer or:
        </p>
        <div className="bg-bg border border-border rounded-lg px-5 py-3 font-mono text-[13px]">
          <div><span className="text-accent select-none">$ </span><span className="text-text-main">ls .claude/skills</span><span className="text-text-muted">      # Claude Code</span></div>
          <div><span className="text-accent select-none">$ </span><span className="text-text-main">ls ~/.openclaw/skills</span><span className="text-text-muted">  # OpenClaw</span></div>
          <div><span className="text-accent select-none">$ </span><span className="text-text-main">ls .cursor/skills</span><span className="text-text-muted">      # Cursor</span></div>
          <div><span className="text-accent select-none">$ </span><span className="text-text-main">ls .agents/skills</span><span className="text-text-muted">      # Codex</span></div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-text-main font-sans mb-3">Compatible agents</h2>
        <p className="text-[14px] text-text-dim font-sans leading-relaxed mb-3">
          These skills work with any agent that supports the SKILL.md standard:
        </p>
        <div className="grid grid-cols-2 gap-2 max-sm:grid-cols-1">
          {["OpenClaw", "Claude Code", "Cursor", "Codex", "GitHub Copilot", "Any SKILL.md agent"].map((agent) => (
            <div key={agent} className="bg-bg-card border border-border rounded-lg px-4 py-2.5 text-[13px] text-text-dim font-sans">
              {agent}
            </div>
          ))}
        </div>
      </section>
      <JsonLd schema={breadcrumbSchema} />
      <JsonLd schema={howToSchema} />
    </div>
  );
}
