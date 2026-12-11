# skills.ws — Agent Skills for AI Coding Assistants

> Curated library of SKILL.md files that plug into OpenClaw, Claude Code, Cursor, and Codex. Marketing, growth, web3, dev, design and operations skills.

Site: https://www.skills.ws
Package: `npx skills-ws`
Repository: https://github.com/san-npm/skills-ws

## Machine-readable entry points

- Full skill registry — https://www.skills.ws/skills.json
- Agent Skills discovery index — https://www.skills.ws/.well-known/agent-skills/index.json
- Canonical SKILL.md files — https://www.skills.ws/.well-known/agent-skills/{name}/SKILL.md
- API catalog — https://www.skills.ws/.well-known/api-catalog
- OpenAPI spec — https://www.skills.ws/.well-known/openapi.yaml
- Skill directory — https://www.skills.ws/llms.txt
- Long-form reference — https://www.skills.ws/llms-full.txt

## Using skills

Each skill has a SKILL.md entry point. Some skills include references or optional scripts. To install all skills locally:

    npx skills-ws install all

This drops skills into the platform-appropriate location for OpenClaw, Claude Code, Cursor or Codex. Individual skills can also be fetched by URL; `digest` values in the discovery index let clients cache and verify the SKILL.md bytes.

## Categories

`analytics`, `conversion`, `design`, `dev`, `growth`, `marketing`, `operations`, `web3`.

See /skills.json for the authoritative list with descriptions, features, and use cases.
