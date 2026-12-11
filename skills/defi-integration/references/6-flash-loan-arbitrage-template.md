## 6. Flash-loan strategy review

Aave V3 supplies the amount and premium in its authenticated callback. Keep the receiver entry point restricted to the intended strategy operator. Verify the callback sender against the configured pool and the initiator against the receiver. Resolve pools, tokens and routers against the chain's deployment registries before granting allowances.

Before the transaction, commit an independent minimum output for each leg, a minimum profit in the borrowed token, and a deadline. Verify that route endpoints link and that the last swap returns the borrowed asset. Size each approval to the intended input. Record the pre-loan balance separately so that existing receiver funds cannot silently subsidize a losing route or its premium.

In a local fork test, compare balances after repayment with the pre-loan balance plus the minimum profit, after accounting for asset decimals. Check expired quotes, insufficient output, unavailable liquidity and an unexpected callback sender. Network gas is a separate operator cost even on revert.

[Aave Pool](https://aave.com/docs/developers/smart-contracts/pool) · [Uniswap pricing guidance](https://docs.uniswap.org/contracts/v2/concepts/advanced-topics/pricing)
