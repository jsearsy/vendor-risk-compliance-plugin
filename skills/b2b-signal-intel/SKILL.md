---
name: b2b-signal-intel
description: Runs real-time enterprise B2B compliance, email DNS/DMARC technographics, and AI search GEO/llms.txt audits via Hypnotic Assembly's Pay-Per-Event Apify MCP servers. Use when evaluating SaaS vendor security posture (SOC 2, ISO 27001, ISO 42001, HIPAA, AI subprocessors), auditing outbound email deliverability/SPF stacks, or scoring a site's AI search readiness.
---
# B2B Enterprise Signal Intelligence (MCP)

Use the bundled remote MCP tools to pull deterministic, live enterprise intelligence with strict zero-charge guards ($0 on unreachable or missing domains):

1. **Vendor Security & AI Subprocessor Due Diligence (`saas-trust-center-monitor` — $0.005/found):**
   - Call `check_saas_trust_center` with `{ "domain": "<company.com>", "include_subprocessors": true }`.
   - Returns Trust Center URL, vendor (Vanta, Drata, SafeBase, Secureframe, Whistic, Conveyor, HyperComply), compliance certifications (`SOC 2 Type II`, `ISO 27001`, `ISO 42001`, `HIPAA`, `GDPR`, `PCI-DSS`, `FedRAMP`), detected AI subprocessors (`OpenAI`, `Anthropic`, `AWS Bedrock`, `Google Cloud / Vertex AI`, `Mistral`, `Groq`, `xAI`), and a canonical `delta_hash`.
   - Summarize findings in a concise vendor-risk matrix highlighting missing certifications or newly disclosed AI subprocessors.

2. **Email Deliverability, DMARC & SPF Technographics (`email-dns-deliverability` — $0.0015/domain):**
   - Call the email DNS audit tool for prospect or vendor domains.
   - Returns MX provider (Google Workspace, Microsoft 365, Proofpoint, Mimecast), SPF-inferred SaaS stack (HubSpot, Salesforce, Klaviyo, Zendesk, Marketo, SendGrid, Postmark), DMARC enforcement policy (`none`/`quarantine`/`reject`), DKIM, BIMI, and MTA-STS readiness.

3. **AI Search GEO / AEO & `llms.txt` Readiness (`ai-geo-llms-txt-auditor` — $0.003/site):**
   - Call the GEO audit tool to inspect `/llms.txt`, `robots.txt` access rules across 11 AI crawlers (`GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, etc.), Schema.org JSON-LD, and `/.well-known/mcp.json`.

## Cost Hygiene
- Deduplicate domains before calling MCP tools.
- Never fabricate compliance badges or DNS records if a tool returns `found: false` or an error — report the exact result verbatim.
