# VendorRisk & Compliance Toolkit

Run **B2B vendor security due diligence** and **open-source license compliance checks** directly inside Claude, Cowork, and Claude Code — combining **3 live remote HTTPS connectors**, **3 turnkey slash commands**, a **read-only GRC reviewer**, and **2 compliance skills**.

Published by **Hypnotic Assembly LLC**.

## Included Slash Commands
- **`vet-vendor`** — Runs all 3 live remote checks on a SaaS vendor domain, outputs a 0–100 security scorecard, lists disclosed AI subprocessors, and generates tailored SIG Lite / CAIQ follow-up questions.
- **`compare-vendors`** — Builds a side-by-side security and AI-subprocessor comparison matrix across 2 to 5 competing SaaS vendors for procurement sign-off.
- **`audit-repo-compliance`** — Runs a read-only sweep across dependency lockfiles (`MITNC-1.0`, `SSPL-1.0`, `BSL-1.1`, `AGPL-3.0`) and repository compliance hygiene.

## Read-Only GRC Reviewer
- **`grc-reviewer`** — Independent SOC 2, ISO 27001, ISO 42001, and EU AI Act supply-chain reviewer that keeps vendor risk assessments isolated from your active coding session.

## Remote HTTPS Connectors
- **`saas-trust-center-monitor`** — Discovers Vanta, Drata, SafeBase, Secureframe, Whistic, Conveyor, and HyperComply Trust Centers and extracts compliance badges plus disclosed AI subprocessors (USD 0.005 per found domain; USD 0 if unreachable).
- **`email-dns-deliverability`** — Live MX, SPF SaaS stack, DMARC spoofing policy, DKIM, BIMI, and MTA-STS security audit (USD 0.0015 per domain).
- **`ai-geo-llms-txt-auditor`** — Audits `/llms.txt`, 11 AI crawler `robots.txt` policies, Schema.org JSON-LD, and `/.well-known/mcp.json` (USD 0.003 per site).

Enter your personal token from [Apify Console Integrations](https://console.apify.com/settings/integrations) in the plugin configuration prompt (new Apify accounts include USD 5/month in free credits).

## Included Compliance Skills
- **`vendor-security-due-diligence`** — Orchestrates live vendor security posture, AI subprocessor disclosure, DMARC, and AI-readiness assessments.
- **`oss-license-drift-guard`** — Flags `MITNC-1.0`, `SSPL-1.0`, `BSL-1.1`, `AGPL-3.0`, and `NOASSERTION` lockfile drift.

## Source Repository
Source code, documentation, and issue tracking are hosted at [github.com/jsearsy/vendor-risk-compliance-plugin](https://github.com/jsearsy/vendor-risk-compliance-plugin).

## License
MIT License — Copyright 2026–2027 Hypnotic Assembly LLC.
