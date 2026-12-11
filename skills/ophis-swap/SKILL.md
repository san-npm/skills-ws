---
name: ophis-swap
description: "Quote same-chain ERC-20 swaps on Ophis, verify bounded orders, and submit a wallet-signed order. Use for EVM token resolution, quotes, approvals, order preflight, balances and order status."
---

# Ophis Swap

Ophis routes signed token orders through a solver competition. The hosted MCP endpoint is `https://mcp.ophis.fi/mcp`. Connect it in your MCP client to use the tools. The public endpoint accepts requests without an API key. Wallet signatures authorize orders. Approvals and wrapping native tokens can require gas.

## Quote and verify

1. Call `list_chains` and choose a chain in `tradeable`. Confirm the configured orderbook and settlement domain against the published policy. A configured chain can still lack a route for the requested amount.
2. Resolve both token symbols with `resolve_token`. Present ambiguous matches for selection. Verify unfamiliar addresses against the issuer's registry on the selected chain. ERC-20 metadata can be copied by another token.
3. Use integer amounts in the token's smallest unit. For a sell order, `get_quote` takes the sell amount. For a buy order it takes the desired buy amount. Obtain a fresh quote and apply an explicit user-approved slippage limit. Lower the minimum received for sell orders or raise the maximum spend for buy orders. Reject a zero bound.
4. Use `build_order` with the owner's address. Inspect the returned order, typed-data domain and full app data. Verify chain, settlement, receiver, token addresses, amounts, fees, validity and partial-fill policy. For externally built orders pass those fields to `validate_order` and resolve any errors before signing.
5. Check the existing allowance. If needed, approve the exact sell amount to the verified vault relayer on the selected chain. Confirm the spender and gas separately. For a native sell, verify that this route supports the asset or use an explicitly approved wrap into its ERC-20 counterpart.
6. Show the user the fee, limit price, exact maximum spend or minimum received and expiry. After approval, sign the EIP-712 order in the user's wallet and pass the exact order, full app data and signature to `submit_order`. Keep the returned UID. Confirm its status and executed amounts before reporting a fill.

## Status, fees and discovery

The public Intent API parses requests. The MCP workflow here builds same-chain ERC-20 orders. Use the live fee schedule and the quote for the actual pair and chain. For a submitted order, the Ophis skill family documents status, signed cancellation, and settlement surplus. A cancellation can race with a fill. [Ophis skill family](https://ophis.fi/.well-known/agent-skills/ophis/SKILL.md) · [Fee schedule](https://docs.ophis.fi/fees) · [MCP tool reference](reference.md)
