# VendorRisk & Compliance Toolkit

Run **B2B vendor security due diligence** and **repository compliance checks** directly inside Claude, Cowork, and Claude Code — combining **3 live remote HTTPS MCP connectors**, **3 turnkey slash commands**, a **read-only GRC reviewer subagent**, and **3 local compliance skills**.

Published by **Hypnotic Assembly LLC**.

## Turnkey Slash Commands (`commands/`)
- **`vet-vendor`** — Runs all 3 live remote MCP checks on a SaaS vendor domain, outputs a 0–100 security scorecard, lists disclosed AI subprocessors, and generates tailored SIG Lite / CAIQ follow-up questions.
- **`compare-vendors`** — Builds a side-by-side security and AI-subprocessor comparison matrix across 2 to 5 competing SaaS vendors for procurement sign-off.
- **`audit-repo-compliance`** — Runs a unified local sweep across dependency lockfiles (`MITNC-1.0`, `SSPL-1.0`, `BSL-1.1`, `AGPL-3.0`) and AI instruction files for context bloat and secret hygiene.

## Read-Only Subagent (`agents/`)
- **`grc-reviewer`** — Independent SOC 2, ISO 27001, ISO 42001, and EU AI Act supply-chain reviewer that keeps vendor risk assessments isolated from your active coding session.

## Remote HTTPS MCP Connectors (`.mcp.json`)
- **`saas-trust-center-monitor`** — Discovers Vanta, Drata, SafeBase, Secureframe, Whistic, Conveyor, and HyperComply Trust Centers and extracts compliance badges plus disclosed AI subprocessors ($0.005 per found domain; $0 if unreachable).
- **`email-dns-deliverability`** — Live MX, SPF SaaS stack, DMARC spoofing policy, DKIM, BIMI, and MTA-STS security audit ($0.0015 per domain).
- **`ai-geo-llms-txt-auditor`** — Audits `/llms.txt`, 11 AI crawler `robots.txt` policies, Schema.org JSON-LD, and `/.well-known/mcp.json` ($0.003 per site).

Configure `apify_token` in the plugin settings prompt using your personal token from [Apify Console Integrations](https://console.apify.com/settings/integrations) (new Apify accounts include $5/mo in free credits).

## Local Compliance Skills (`skills/`)
- **`vendor-security-due-diligence`** — Orchestrates live vendor security posture, AI subprocessor disclosure, DMARC, and AI-readiness assessments.
- **`oss-license-drift-guard`** — Flags `MITNC-1.0`, `SSPL-1.0`, `BSL-1.1`, `AGPL-3.0`, and `NOASSERTION` lockfile drift.
- **`icm-context-architect`** — Modularizes bloated or duplicated AI instruction files to reduce uncached token spend.

## Companion Enterprise Tools
- **TokenGuard IDE** (Local AI Secret Firewall & Budget Guard): [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=tokenguard-dev.tokenguard-ide)
- **LicenseDrift CI** (PR Blocking Action & Instant Lockfile Scanner): [GitHub Marketplace](https://github.com/marketplace/actions/licensedrift-ci-anti-ai-mitnc-1-0-guard)

## License
MIT License — Copyright 2026–2027 Hypnotic Assembly LLC.
