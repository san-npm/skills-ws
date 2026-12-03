import Link from "next/link";
import { getSkills, getSkillSummaries, getCategories } from "@/lib/skills";
import { skillDisplayName, categoryDisplayName } from "@/lib/display";
import InstallBox from "@/components/InstallBox";
import SkillsGrid from "@/components/SkillsGrid";
import NpmDownloads from "@/components/NpmDownloads";
import AsciiBackground from "@/components/AsciiBackgroundClient";
import JsonLd from "@/components/JsonLd";

const BASE_URL = "https://www.skills.ws";

const ASCII = `███████╗██╗  ██╗██╗██╗     ██╗     ███████╗   ██╗    ██╗███████╗
██╔════╝██║ ██╔╝██║██║     ██║     ██╔════╝   ██║    ██║██╔════╝
███████╗█████╔╝ ██║██║     ██║     ███████╗   ██║ █╗ ██║███████╗
╚════██║██╔═██╗ ██║██║     ██║     ╚════██║   ██║███╗██║╚════██║
███████║██║  ██╗██║███████╗███████╗███████║██╗╚███╔███╔╝███████║
╚══════╝╚═╝  ╚═╝╚═╝╚══════╝╚══════╝╚══════╝╚═╝ ╚══╝╚══╝ ╚══════╝`;

const platforms = ["OpenClaw", "Claude Code", "Cursor", "Codex"];

export default function Home() {
  const skills = getSkills();
  const skillSummaries = getSkillSummaries();
  const categories = getCategories();

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Agent Skills for AI Coding Assistants",
    description: `${skills.length} agent skills for AI coding assistants — marketing, growth, web3, dev, design, conversion, analytics, operations.`,
    numberOfItems: skills.length,
    itemListOrder: "https://schema.org/ItemListUnordered",
    itemListElement: skills.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${BASE_URL}/skills/${s.name}`,
      name: skillDisplayName(s.name),
      description: s.description,
    })),
  };

  return (
    <div className="max-w-[900px] mx-auto px-4 sm:px-6">
      <header className="pt-20 pb-10 text-center sm:pt-20 max-sm:pt-12 relative overflow-visible">
        <div className="absolute inset-0 -mx-4 sm:-mx-6 overflow-hidden pointer-events-none" style={{ height: "500px", top: "-40px" }}>
          <AsciiBackground />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0a]" />
        </div>
        <pre aria-hidden="true" className="relative z-10 text-[11px] leading-tight text-accent opacity-80 mb-6 overflow-x-auto max-sm:text-[7px]">
          {ASCII}
        </pre>
        <h1 className="relative z-10 font-sans text-lg text-text-dim mb-3">
          Agent skills built for{" "}
          <strong className="text-text-main font-semibold">marketing, growth, web3, dev, design & operations</strong>
        </h1>
        <div className="relative z-10">
          <InstallBox command="npx skills-ws" />
        </div>

        <div className="relative z-10 flex justify-center gap-5 mt-8 mb-12 flex-wrap">
          {platforms.map((p) => (
            <span key={p} className="text-[13px] text-text-dim flex items-center gap-1.5">
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-accent opacity-60" />
              {p}
            </span>
          ))}
        </div>
      </header>

      <div className="relative z-10">
        <SkillsGrid skills={skillSummaries} categories={categories} />
      </div>

      <div className="bg-bg-card border border-border rounded-xl px-6 py-6 mt-12">
        <h2 className="text-sm font-semibold text-text-main font-sans mb-3">Security</h2>
        <p className="text-[13px] text-text-dim font-sans leading-relaxed mb-3">
          Every skill is built in-house — no third-party code, no external dependencies at runtime.
          All scripts read credentials from environment variables only. No eval(), no exec(), no child_process.
        </p>
        <div className="flex flex-wrap gap-4 text-[12px] text-text-muted">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
            Security scanned
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
            No external dependencies
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
            Env-only credentials
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
            No code execution patterns
          </span>
        </div>
      </div>

      <div className="flex justify-center gap-10 py-8 mt-12 border-t border-border max-sm:gap-6">
        <div className="text-center">
          <div className="text-[28px] font-bold text-accent font-sans max-sm:text-[22px]">
            {skills.length}
          </div>
          <div className="text-xs text-text-muted mt-1">skills</div>
        </div>
        <div className="text-center">
          <div className="text-[28px] font-bold text-accent font-sans max-sm:text-[22px]">
            {categories.length}
          </div>
          <div className="text-xs text-text-muted mt-1">categories</div>
        </div>
        <div className="text-center">
          <div className="text-[28px] font-bold text-accent font-sans max-sm:text-[22px]">
            {platforms.length}
          </div>
          <div className="text-xs text-text-muted mt-1">platforms</div>
        </div>
        <div className="text-center">
          <div className="text-[28px] font-bold font-sans max-sm:text-[22px]">
            <NpmDownloads />
          </div>
          <div className="text-xs text-text-muted mt-1">npm downloads</div>
        </div>

      </div>

      <nav aria-labelledby="browse-heading" className="mt-12 pt-8 border-t border-border">
        <h2 id="browse-heading" className="text-sm font-semibold text-text-main font-sans mb-4">
          Browse by category
        </h2>
        <ul className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const count = skills.filter((s) => s.category === cat).length;
            return (
              <li key={cat}>
                <Link prefetch={false}
                  href={`/skills/category/${cat}`}
                  className="inline-flex items-center gap-2 text-[13px] text-text-dim bg-bg-card border border-border rounded-md px-3 py-1.5 hover:border-accent hover:text-accent transition-colors capitalize"
                >
                  {categoryDisplayName(cat)}
                  <span className="text-[11px] text-text-muted">{count}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <footer className="text-center py-12 border-t border-border mt-12">
        <p className="text-text-muted text-[13px] leading-8">
          Built by{" "}
          <a
            href="https://openletz.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-dim hover:text-accent transition-colors"
          >
            Commit Media
          </a>
        </p>
        <p className="text-text-muted text-[13px]">Agent skills for humans & agents alike</p>
        <div className="flex justify-center gap-6 mt-4 flex-wrap">
          {[
            ["GitHub", "https://github.com/san-npm/skills-ws"],
            ["API", "/skills.json"],
            ["llms.txt", "/llms.txt"],
            ["OpenClaw", "https://docs.openclaw.ai"],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="text-text-dim text-[13px] hover:text-accent transition-colors"
            >
              {label}
            </a>
          ))}
        </div>
      </footer>

      <JsonLd schema={itemListSchema} />
    </div>
  );
}
