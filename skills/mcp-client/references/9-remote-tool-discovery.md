## Discover tools on a remote server

Use a remote HTTPS endpoint from the provider’s documentation. Verify its origin before configuring credentials. When it supports OAuth, complete the provider’s authorization flow in the client.

```bash
claude mcp add --transport http example-docs "${MCP_SERVER_URL:?Set the documented HTTPS endpoint}"
```

List tools using the MCP client and follow pagination. Inspect each tool’s input schema, permissions and documented side effects before selecting it. Check rate limits and pricing in the provider’s documentation before invoking a paid tool. [Claude Code MCP configuration](https://code.claude.com/docs/en/mcp)
