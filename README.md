# VendorRisk & Compliance Toolkit (Claude Plugin)

Run **B2B vendor security due diligence** and **repository compliance checks** directly inside Claude Code — with **3 live Pay-Per-Event MCP security/domain connectors** and **local zero-egress compliance skills**.

Published by **Hypnotic Assembly LLC**.

---

## What You Can Ask Claude After Installing
- *"Run a SOC 2, ISO 42001, and AI subprocessor due-diligence check on `vanta.com`, `linear.app`, and `posthog.com`."*
- *"Check whether `vendor.com` enforces DMARC `p=reject` and list the SaaS tools authorized in their SPF record."*
- *"Audit our `package-lock.json` / `pnpm-lock.yaml` / `uv.lock` for `MITNC-1.0` ('MIT + NO CLAUDE') or copyleft license drift."*
- *"Audit our `CLAUDE.md` and `.cursorrules` for instruction bloat and duplicate rules."*

---

## Included Tools

### 1. Live Remote MCP Connectors (`.mcp.json`)
| MCP Server | What It Checks | Pay-Per-Event Pricing |
| :--- | :--- | :--- |
| **`saas-trust-center-monitor`** | Discovers Vanta, Drata, SafeBase, Secureframe, Whistic, Conveyor & HyperComply Trust Centers; extracts `SOC 2 Type II`, `ISO 27001`, `ISO 42001`, `HIPAA`, `GDPR`, `PCI-DSS`, `FedRAMP` badges + AI subprocessors (`OpenAI`, `Anthropic`, `Vertex AI`, `AWS Bedrock`, `Mistral`, `Groq`, `xAI`). | **$0.005 / found domain** ($0 if unreachable) |
| **`email-dns-deliverability`** | Audits live MX provider, SPF-authorized SaaS stack, DMARC spoofing enforcement (`none`/`quarantine`/`reject`), DKIM, BIMI & MTA-STS. | **$0.0015 / domain** |
| **`ai-geo-llms-txt-auditor`** | Audits `/llms.txt`, `robots.txt` policies across 11 AI crawlers, Schema.org JSON-LD & `/.well-known/mcp.json`. | **$0.003 / site** |

### 2. Local Zero-Egress Compliance Skills (`skills/`)
- **`vendor-security-due-diligence`** — Orchestrates live vendor security posture, AI subprocessor disclosure, DMARC/SPF, and AI-readiness assessments.
- **`oss-license-drift-guard`** — Detects `MITNC-1.0` ("MIT + NO CLAUDE"), `SSPL-1.0`, `BSL-1.1`, `AGPL-3.0`, and `NOASSERTION` license drift across npm, pnpm, Yarn, Python `uv`, Rust, and Go lockfiles.
- **`icm-context-architect`** — Audits `CLAUDE.md`, `AGENTS.md`, `.cursorrules`, and `.github/copilot-instructions.md` for >4 KB context bloat and duplicate rules.

---

## Install in Claude Code (30 Seconds)

```bash
/plugin marketplace add jsearsy/vendor-risk-compliance-plugin
/plugin install vendor-risk-compliance@vendor-risk-compliance
```

When prompted for `apify_token`, paste your personal token from [Apify Console → Settings → Integrations](https://console.apify.com/settings/integrations) (new Apify accounts include $5/mo in free credits).

---

## Companion Enterprise Tools
- **TokenGuard IDE** (Local AI Secret Firewall, Cost/Cache Proxy & ICM Audit): [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=tokenguard-dev.tokenguard-ide)
- **LicenseDrift CI** (PR Blocking GitHub Action + Instant Lockfile Scanner): [GitHub Marketplace](https://github.com/marketplace/actions/licensedrift-ci-anti-ai-mitnc-1-0-guard) · [Live Web Scanner](https://licensedrift-ci.cloud.run)

## License
MIT © 2026–2027 Hypnotic Assembly LLC.
