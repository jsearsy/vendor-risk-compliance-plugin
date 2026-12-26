# Hypnotic Assembly — Enterprise Signals, LicenseDrift & ICM Architect (Claude Plugin)

One-command Claude Code / Claude Plugin bundling **3 live Pay-Per-Event B2B MCP intelligence connectors** with **zero-egress OSS license-drift** and **ICM (Instruction & Context Modularization)** skills.

Built by **Hypnotic Assembly LLC**.

## What's Included

### Live Remote MCP Connectors (`.mcp.json`)
| MCP Server | Capability | Pay-Per-Event Pricing |
| :--- | :--- | :--- |
| **`saas-trust-center-monitor`** | Discovers Vanta, Drata, SafeBase, Secureframe, Whistic, Conveyor & HyperComply Trust Centers; extracts `SOC 2 Type II`, `ISO 27001`, `ISO 42001`, `HIPAA`, `GDPR`, `PCI-DSS`, `FedRAMP` badges + AI subprocessors (`OpenAI`, `Anthropic`, `Vertex AI`, `AWS Bedrock`, `Mistral`, `Groq`, `xAI`). | **\$0.005 / found domain** (\$0 unreachable) |
| **`email-dns-deliverability`** | Live MX provider, SPF SaaS technographics, DMARC security, DKIM, BIMI & MTA-STS audit. | **\$0.0015 / domain** |
| **`ai-geo-llms-txt-auditor`** | Audits `/llms.txt`, 11 AI crawler `robots.txt` rules, Schema.org JSON-LD & `/.well-known/mcp.json`. | **\$0.003 / site** |

### Bundled Agent Skills (`skills/`)
- **`b2b-signal-intel`** — Orchestrates live vendor security due diligence, DNS technographics, and AI GEO audits.
- **`icm-context-architect`** — Audits `CLAUDE.md`, `AGENTS.md`, `.cursorrules`, and `.github/copilot-instructions.md` for >4 KB bloat and duplicated lines, applying ICM Layered Routing and Prompt-Cache Prefix Stability.
- **`oss-license-drift-guard`** — Detects `MITNC-1.0` ("MIT + NO CLAUDE"), `SSPL-1.0`, `BSL-1.1`, `AGPL-3.0`, and `NOASSERTION` license drift across npm, pnpm, Yarn, Python `uv`, Rust, and Go lockfiles.

## Install in Claude Code (30 Seconds)

```bash
/plugin marketplace add jsearsy/hypnotic-assembly-claude-plugin
/plugin install hypnotic-assembly-enterprise-signals@hypnotic-assembly
```

When prompted for `apify_token`, paste your personal token from [Apify Console → Settings → Integrations](https://console.apify.com/settings/integrations) (new Apify accounts include \$5/mo free credits).

## Companion Enterprise Tools
- **TokenGuard IDE** (Local AI Secret Firewall, Cost/Cache Proxy & ICM Bloat Audit): [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=tokenguard-dev.tokenguard-ide)
- **LicenseDrift CI** (PR Blocking Action + Instant Lockfile Scanner): [GitHub Marketplace](https://github.com/marketplace/actions/licensedrift-ci-anti-ai-mitnc-1-0-guard) · [Live Web Scanner](https://licensedrift-ci.cloud.run)

## License
MIT © 2026–2027 Hypnotic Assembly LLC.
