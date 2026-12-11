#!/usr/bin/env node

/**
 * Smoke tests for skills-ws CLI
 * Run: node test/cli.test.mjs
 */

import { createHash } from "node:crypto";
import { mkdir, mkdtemp, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const exec = promisify(execFile);
const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const CLI = join(ROOT, "bin", "cli.mjs");
const SKILLS_DIR = join(ROOT, "skills");

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    passed++;
    console.log(`  \x1b[32m✓\x1b[0m ${message}`);
  } else {
    failed++;
    console.log(`  \x1b[31m✗\x1b[0m ${message}`);
  }
}

console.log("\nskills-ws CLI tests\n");

// Build the public Agent Skills tree so resource-distribution assertions inspect
// exactly what the frontend publishes.
await exec("node", [join(ROOT, "scripts", "build-agent-skills.mjs")], { cwd: ROOT, timeout: 30000 });

// ── Test 1: Skills directory exists and has skills ─────────
console.log("Skills directory:");
try {
  const entries = await readdir(SKILLS_DIR, { withFileTypes: true });
  const dirs = entries.filter((e) => e.isDirectory());
  assert(dirs.length > 0, `skills/ contains ${dirs.length} skill directories`);
  assert(dirs.length >= 80, `at least 80 skills present (found ${dirs.length})`);
} catch (err) {
  assert(false, `skills/ directory readable: ${err.message}`);
}

// ── Test 2: Every skill has a SKILL.md ─────────────────────
console.log("\nSkill integrity:");
const entries = await readdir(SKILLS_DIR, { withFileTypes: true });
const skillDirs = entries.filter((e) => e.isDirectory()).map((e) => e.name);
let allHaveSkillMd = true;
let allHaveFrontmatter = true;

for (const name of skillDirs) {
  const mdPath = join(SKILLS_DIR, name, "SKILL.md");
  try {
    const content = await readFile(mdPath, "utf8");
    if (!content.startsWith("---")) allHaveFrontmatter = false;
  } catch {
    allHaveSkillMd = false;
  }
}
assert(allHaveSkillMd, "every skill directory has a SKILL.md");
assert(allHaveFrontmatter, "every SKILL.md has YAML frontmatter");

try {
  await stat(join(ROOT, "public", ".well-known", "agent-skills", "polymarket-trading", "scripts", "scan.mjs"));
  await stat(join(ROOT, "public", ".well-known", "agent-skills", "ophis-swap", "reference.md"));
  await stat(join(ROOT, "public", ".well-known", "agent-skills", "telegram-mini-apps", "references"));
  assert(true, "frontend distribution includes scripts and references");
} catch (err) {
  assert(false, `frontend distribution includes complete skill directories: ${err.message}`);
}

// Every discovery entry names the same skill and authenticates its entry-point bytes.
const catalog = JSON.parse(await readFile(join(ROOT, "skills.json"), "utf8"));
const publicCatalog = await readFile(join(ROOT, "public", "skills.json"), "utf8");
const index = JSON.parse(await readFile(join(ROOT, "public", ".well-known", "agent-skills", "index.json"), "utf8"));
const byName = new Map(catalog.skills.map((skill) => [skill.name, skill]));
const shortIndex = await readFile(join(ROOT, "public", "llms.txt"), "utf8");
assert(publicCatalog === await readFile(join(ROOT, "skills.json"), "utf8"), "public and canonical catalogs agree");
assert(index.skills.length === byName.size && byName.size === skillDirs.length, "all skill directories are listed");
for (const entry of index.skills) {
  const skill = byName.get(entry.name);
  const bytes = await readFile(join(SKILLS_DIR, entry.name, "SKILL.md"));
  const digest = "sha256:" + createHash("sha256").update(bytes).digest("hex");
  assert(entry.description === skill?.description && entry.digest === digest &&
    shortIndex.includes(`[${entry.name}](https://www.skills.ws${entry.url})`),
    `${entry.name} matches the discovery index and llms.txt`);
}

// ── Test 3: CLI bin exists and is valid JS ─────────────────
console.log("\nCLI binary:");
try {
  await stat(CLI);
  assert(true, "bin/cli.mjs exists");
  const content = await readFile(CLI, "utf8");
  assert(content.startsWith("#!/usr/bin/env node"), "has node shebang");
  assert(content.includes("import"), "uses ESM imports");
  assert(!content.includes("eval("), "no eval() usage");
  assert(!content.includes("exec(") || content.includes("execFile"), "no dangerous exec patterns");
} catch (err) {
  assert(false, `CLI binary check: ${err.message}`);
}

// ── Test 4: CLI --help runs without error ──────────────────
console.log("\nCLI execution:");
try {
  const { stdout } = await exec("node", [CLI, "help"], {
    env: { ...process.env, NO_COLOR: "1" },
    timeout: 10000,
  });
  assert(stdout.includes("npx skills-ws"), "help output contains usage info");
  assert(stdout.includes("install"), "help mentions install command");
} catch (err) {
  assert(false, `CLI help: ${err.message}`);
}

// ── Test 5: CLI list runs without error ────────────────────
try {
  const { stdout } = await exec("node", [CLI, "list"], {
    env: { ...process.env, NO_COLOR: "1" },
    timeout: 10000,
  });
  assert(stdout.includes("skills"), "list output mentions skills");
  assert(stdout.split("\n").length > 10, "list output has multiple lines");
} catch (err) {
  assert(false, `CLI list: ${err.message}`);
}

// ── Test 6: --dir rejects path traversal ───────────────────
console.log("\nSecurity:");
try {
  await exec("node", [CLI, "install", "seo-geo", "--dir", "../../etc"], {
    env: { ...process.env, NO_COLOR: "1" },
    timeout: 10000,
  });
  assert(false, "--dir with '..' should fail");
} catch (err) {
  assert(
    err.stderr?.includes("relative path") || err.code === 1,
    "--dir rejects path traversal (..)"
  );
}

try {
  await exec("node", [CLI, "install", "seo-geo", "--dir", "/tmp/evil"], {
    env: { ...process.env, NO_COLOR: "1" },
    timeout: 10000,
  });
  assert(false, "--dir with absolute path should fail");
} catch (err) {
  assert(
    err.stderr?.includes("relative path") || err.code === 1,
    "--dir rejects absolute paths"
  );
}

// ── Test 6b: install places SKILL.md byte-for-byte ─────────
console.log("\nInstall:");
{
  const tmp = await mkdtemp(join(tmpdir(), "skills-ws-test-"));
  try {
    await exec("node", [CLI, "install", "seo-geo", "--dir", "target"], {
      cwd: tmp,
      env: { ...process.env, NO_COLOR: "1" },
      timeout: 15000,
    });
    const installed = await readFile(join(tmp, "target", "seo-geo", "SKILL.md"), "utf8");
    const source = await readFile(join(SKILLS_DIR, "seo-geo", "SKILL.md"), "utf8");
    assert(installed === source, "install seo-geo copies SKILL.md byte-for-byte");
  } catch (err) {
    assert(false, `install test: ${err.message}`);
  } finally {
    await rm(tmp, { recursive: true, force: true });
  }
}

// A conflicting local resource must survive an attempted update, including its entry point.
{
  const cwd = await mkdtemp(join(tmpdir(), "skills-ws-reinstall-"));
  try {
    const dir = join(cwd, ".agents", "skills", "design-system");
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, "SKILL.md"), "existing instructions");
    await writeFile(join(dir, "references"), "user file");
    for (const args of [["install", "design-system", "--dir"], ["install", "design-system", "--dir", ".agents/skills"]]) {
      const result = await exec("node", [CLI, ...args], { cwd }).then(() => 0, (error) => error.code);
      assert(result !== 0 && await readFile(join(dir, "SKILL.md"), "utf8") === "existing instructions" &&
        await readFile(join(dir, "references"), "utf8") === "user file",
        `rejected install preserves existing files (${args.join(" ")})`);
    }
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
}

// ── Test 6c: unknown arguments fail loudly ─────────────────
try {
  await exec("node", [CLI, "definitely-not-a-command"], {
    env: { ...process.env, NO_COLOR: "1" },
    timeout: 10000,
  });
  assert(false, "unknown command should exit nonzero");
} catch (err) {
  assert(err.code === 1, "unknown command exits 1 with usage message");
}

// ── Test 7: No self-replication language in metadata ───────
console.log("\nContent safety:");
const skillMd = await readFile(
  join(SKILLS_DIR, "aleph-cloud-self-deployment", "SKILL.md"),
  "utf8"
);
const frontmatter = skillMd.split("---")[1] || "";
assert(
  !frontmatter.toLowerCase().includes("self-replic"),
  'frontmatter does not contain "self-replic" language'
);

// ── Summary ────────────────────────────────────────────────
console.log(`\n${"─".repeat(40)}`);
console.log(
  `${passed} passed, ${failed} failed, ${passed + failed} total\n`
);

process.exit(failed > 0 ? 1 : 0);
