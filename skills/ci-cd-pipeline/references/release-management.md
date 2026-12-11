## Contents

- Release Management
- Semantic Versioning with Changesets

## Release Management

### Semantic Versioning with Changesets

```bash
npm install -D @changesets/cli
npx changeset init
```

```yaml
# .github/workflows/release.yml
name: Release
on:
  push:
    branches: [main]
jobs:
  release:
    runs-on: ubuntu-latest
    permissions:
      contents: write     # push version-bump commit / create release
      pull-requests: write # open or update the version PR
      id-token: write      # npm Trusted Publishing (OIDC) — no NPM_TOKEN needed
    steps:
      - uses: actions/checkout@v7
        with:
          fetch-depth: 0
      - uses: actions/setup-node@v7
        with: { node-version: '24', package-manager-cache: false }
      - run: npm ci
      - name: Create Release PR or Publish
        uses: changesets/action@v2
        with:
          publish-script: npx changeset publish
          version-script: npx changeset version
          commit-message: 'chore: version packages'
          pr-title: 'chore: version packages'
          # Configure the workflow as the package’s trusted publisher on npm.
```

> **Trusted Publishing.** As of 2026, npm (and PyPI/RubyGems) support OIDC-based "trusted publishing": you register the GitHub repo+workflow as a trusted publisher on the registry, and CI mints a short-lived token at publish time instead of storing a long-lived `NPM_TOKEN`. npm also stamps published packages with provenance linking back to the build. Verify current CLI/flow at https://docs.npmjs.com/trusted-publishers.

---
