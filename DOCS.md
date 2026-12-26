# Documentation — VendorRisk & Compliance Toolkit

## Quick Start
1. Install **VendorRisk & Compliance Toolkit** from the Claude Plugin Directory (or via `/plugin marketplace add jsearsy/vendor-risk-compliance-plugin`).
2. When prompted for **Apify API Token** (`apify_token`), paste your personal token from [Apify Console → Settings → Integrations](https://console.apify.com/settings/integrations) to enable the 3 live remote MCP connectors.

## Slash Commands
| Command | Purpose |
| :--- | :--- |
| `/vendor-risk-compliance:vet-vendor <domain>` | Runs all 3 live MCP connectors on one SaaS vendor, computes a 0–100 security scorecard, lists disclosed AI subprocessors, and generates SIG Lite / CAIQ follow-up questions. |
| `/vendor-risk-compliance:compare-vendors <d1> <d2> ...` | Compares 2–5 competing SaaS vendors side-by-side for CISO/procurement approval. |
| `/vendor-risk-compliance:audit-repo-compliance` | Audits repository lockfiles for `MITNC-1.0` / copyleft license drift and checks AI instruction files for context bloat. |

## Subagent
- **`grc-reviewer`**: Read-only third-party vendor risk & ISO 42001 / SOC 2 specialist agent that keeps compliance reviews isolated from your main coding thread.

## Remote MCP Endpoints
All endpoints run on Apify Standby over HTTPS with Pay-Per-Event pricing ($0 on unreachable or missing domains):
1. `https://hypnotic-assembly--saas-trust-center-monitor.apify.actor/mcp` — $0.005 / found domain
2. `https://hypnotic-assembly--email-dns-deliverability-mcp.apify.actor/mcp` — $0.0015 / domain
3. `https://hypnotic-assembly--ai-geo-llms-txt-auditor.apify.actor/mcp` — $0.003 / site
