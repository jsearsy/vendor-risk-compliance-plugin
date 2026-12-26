---
name: vendor-security-due-diligence
description: Runs real-time B2B vendor security due diligence, Trust Center compliance extraction (SOC 2, ISO 27001, ISO 42001, HIPAA, AI subprocessors), domain email security/DMARC checks, and AI crawler readiness audits via live Pay-Per-Event MCP servers. Use when vetting a SaaS vendor, reviewing security posture, checking subprocessor AI disclosures, or auditing domain security.
---
# Vendor Security & Domain Due Diligence (MCP)

Use the bundled remote MCP servers to pull deterministic, live vendor compliance and domain security facts with strict zero-charge guards ($0 on unreachable or missing domains):

1. **SaaS Trust Center & AI Subprocessor Audit (`saas-trust-center-monitor` — $0.005/found):**
   - Call `check_saas_trust_center` with `{ "domain": "<vendor.com>", "include_subprocessors": true }`.
   - Discovers Vanta, Drata, SafeBase, Secureframe, Whistic, Conveyor, and HyperComply Trust Centers plus public `/security` and `/subprocessors` pages.
   - Extracts certifications (`SOC 2 Type II`, `ISO 27001`, `ISO 42001`, `HIPAA`, `GDPR`, `PCI-DSS`, `FedRAMP`), disclosed AI subprocessors (`OpenAI`, `Anthropic`, `AWS Bedrock`, `Google Cloud / Vertex AI`, `Mistral`, `Groq`, `xAI`), and a canonical `delta_hash` for change tracking.
   - Present results as a structured Vendor Risk Matrix flagging missing certifications or newly disclosed AI subprocessors.

2. **Domain Email Security, DMARC & Stack Audit (`email-dns-deliverability` — $0.0015/domain):**
   - Inspects live MX records (Google Workspace, Microsoft 365, Proofpoint, Mimecast), SPF-authorized third-party SaaS senders (HubSpot, Salesforce, Zendesk, SendGrid, Postmark, etc.), DMARC enforcement (`none`/`quarantine`/`reject`), DKIM, BIMI, and MTA-STS.
   - Flag weak DMARC (`p=none` or missing) as a domain spoofing risk in vendor assessments.

3. **AI Crawler Policy & `llms.txt` Readiness (`ai-geo-llms-txt-auditor` — $0.003/site):**
   - Inspects `/llms.txt`, `robots.txt` policies across 11 AI crawlers (`GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, etc.), Schema.org JSON-LD, and `/.well-known/mcp.json`.

## Guardrails
- Deduplicate vendor domains before calling MCP tools.
- Never fabricate compliance badges, subprocessors, or DNS records if a tool returns `found: false` or an error — report the exact result verbatim.
