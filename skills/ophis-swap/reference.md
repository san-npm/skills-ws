# Hosted MCP tool reference

Connect to `https://mcp.ophis.fi/mcp` and request `tools/list` for current input schemas. Prices, fees, available markets and supported chains are resolved at request time.

| Task | Tools and scope |
| --- | --- |
| Discover | `list_chains` returns configured orderbooks and settlement domains. `parse_intent` extracts user intent. `resolve_token` returns curated matches on one chain. |
| Price | `get_quote` returns a quote for a specified amount and side. `expected_surplus` returns an estimate. A fill establishes actual execution. |
| Prepare | `build_order` builds an unsigned bounded order with the owner's receiver and EIP-712 domain. `validate_order` checks the fields supplied for an externally built order. Include all available fields. |
| Submit | `submit_order` submits the exact signed order and full app data and returns an order UID. Submitting also enrolls the owner for indexing, referral attribution and trade rewards. |
| Inspect | `get_balances` and `get_portfolio` read supported balances. `get_gas` estimates transaction gas prices. `get_token_chart` provides available price history. |
| Integrator reporting | `get_integrator_earnings` reads routed volume and the applicable fee breakdown for an app code. |

[Official MCP discovery](https://ophis.fi/.well-known/mcp.json) · [Public skill index](https://ophis.fi/.well-known/agent-skills/index.json) · [Swap workflow](https://ophis.fi/.well-known/agent-skills/swap-via-ophis/SKILL.md)
