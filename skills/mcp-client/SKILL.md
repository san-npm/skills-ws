---
name: mcp-client
description: "Consume MCP (Model Context Protocol) servers over stdio (local) or Streamable HTTP (remote): protocol discovery and legacy initialization, call tools, read resources, get prompts, pagination/timeouts/errors, OAuth/bearer auth, plus Claude Desktop/Code, Cursor, OpenClaw config. Use when wiring an agent to an MCP server or debugging a transport/auth failure."
---
# MCP Client — Consuming Model Context Protocol Servers

Use stdio for a local process or Streamable HTTP for a remote server. In [MCP 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28/changelog), each request specifies its protocol version and client capabilities in `_meta`. Use `server/discover` for the server’s versions and capabilities. The current binding has no initialize handshake or session-ID header. The SDK v1 examples in the references cover peers using the 2025-11-25 protocol.

This skill makes an agent expert at being an **MCP client**: discovering a server's capabilities, calling its tools, reading its resources, using its prompts, and doing so safely with auth, timeouts, retries, and cost control. The remote example lists the capabilities exposed by a server selected by the operator.

For building the *server* side, see the sibling skill `mcp-server-builder`. For agent orchestration around these tool calls, see `ai-agent-building`. For wallet/payment flows (x402), see `wallet-integration` and `defi-integration`.

## Reference guide

Read only the references needed for the current request:

- **What this skill covers**: [references/what-this-skill-covers.md](references/what-this-skill-covers.md)
- **1. Transports**: [references/1-transports.md](references/1-transports.md)
- **2. Programmatic client (official SDK)**: [references/2-programmatic-client-official-sdk.md](references/2-programmatic-client-official-sdk.md)
- **3. Using server capabilities**: [references/3-using-server-capabilities.md](references/3-using-server-capabilities.md)
- **4. Configuring AI clients**: [references/4-configuring-ai-clients.md](references/4-configuring-ai-clients.md)
- **5. Authentication**: [references/5-authentication.md](references/5-authentication.md)
- **6. Robustness patterns**: [references/6-robustness-patterns.md](references/6-robustness-patterns.md)
- **7. Cost control**: [references/7-cost-control.md](references/7-cost-control.md)
- **8. Pay-per-call (x402) — handle the challenge safely**: [references/8-pay-per-call-x402-handle-the-challenge-safely.md](references/8-pay-per-call-x402-handle-the-challenge-safely.md)
- **9. Discover tools on a remote server**: [references/9-remote-tool-discovery.md](references/9-remote-tool-discovery.md)
- **10. Troubleshooting**: [references/10-troubleshooting.md](references/10-troubleshooting.md)
- **Quick reference**: [references/quick-reference.md](references/quick-reference.md)
