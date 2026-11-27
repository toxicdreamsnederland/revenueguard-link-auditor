# RevenueGuard Link Auditor (V001)

[![Verified Clean Links](https://pay.dynonode.com/api/widget/clean-links/revenueguard.dynonode.com.svg)](https://revenueguard.dynonode.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-10b981.svg)](./LICENSE)

Zero-dependency CLI & GitHub Action that catches **broken HTTP 404 links**, **silent HTTP 200 Out-of-Stock SKUs** (`schema.org/OutOfStock`, Amazon *"Currently unavailable"*, Bol.com *"Niet leverbaar"*), and **stripped `?tag=` / `?ref=` affiliate redirects**.

## CLI Quickstart
```bash
npx -y github:toxicdreamsnederland/revenueguard-link-auditor https://example.com --fail-on-leak
```

## Full Browser Extension & 24/7 Cloud Monitor
- **Chrome / Edge MV3 Extension (50 checks/day Free) & Lifetime Pro (€29 once):** [https://revenueguard.dynonode.com](https://revenueguard.dynonode.com)
- **24/7 Automated Cloud Monitor (€19/mo, 250 URLs/day cap):** [https://revenueguard.dynonode.com/#pricing](https://revenueguard.dynonode.com/#pricing)
