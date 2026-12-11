# Security Policy

## Supported Versions

| Version | Supported |
|---------|-----------|
| 1.x     | ✅ Current |
| < 1.0   | ❌ No longer supported |

## Reporting a Vulnerability

If you discover a security vulnerability in skills-ws, please report it responsibly:

**Email:** bob@openletz.com
**Subject:** `[SECURITY] skills-ws: <brief description>`

Please include:
- Description of the vulnerability
- Steps to reproduce
- Potential impact
- Suggested fix (if any)

We will acknowledge receipt within 48 hours and provide a timeline for a fix.

**Do NOT open a public GitHub issue for security vulnerabilities.**

## Security Model

- The published npm installer uses Node.js built-ins and copies skill bundles into the selected skills directory.
- Bundles include Markdown instructions and can include executable helpers. Review the helper and its credential requirements before running it.
- The website is a separate Next.js application with its own dependency lockfile.

## Scope

This policy covers:
- The `skills-ws` npm package
- The CLI tool (`npx skills-ws`)
- Skill content in the `skills/` directory, including bundled `scripts/`

This policy does NOT cover:
- Third-party tools referenced in skill documentation (e.g., Google Analytics, VirusTotal)
- User-modified skill files after installation
