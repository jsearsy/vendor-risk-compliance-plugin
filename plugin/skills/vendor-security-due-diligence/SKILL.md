---
name: vendor-security-due-diligence
description: Runs real-time B2B vendor security due diligence, Trust Center compliance extraction (SOC 2, ISO 27001, ISO 42001, HIPAA, AI subprocessors), domain email security and DMARC checks, and AI crawler readiness audits via live remote MCP servers.
---
# Vendor Security & Domain Due Diligence

Use the bundled remote HTTPS MCP servers to gather deterministic, live vendor compliance and domain security facts (zero charge on unreachable or missing domains):

1. **SaaS Trust Center & AI Subprocessor Audit (`saas-trust-center-monitor`):**
   - Call `check_saas_trust_center` with a target company domain and `include_subprocessors: true`.
   - Discovers Vanta, Drata, SafeBase, Secureframe, Whistic, Conveyor, and HyperComply Trust Centers plus public security and subprocessor pages.
   - Extracts certifications (`SOC 2 Type II`, `ISO 27001`, `ISO 42001`, `HIPAA`, `GDPR`, `PCI-DSS`, `FedRAMP`), disclosed AI subprocessors (`OpenAI`, `Anthropic`, `AWS Bedrock`, `Google Cloud / Vertex AI`, `Mistral`, `Groq`, `xAI`), and a canonical `delta_hash` for change tracking.
   - Present results as a structured Vendor Risk Matrix flagging missing certifications or newly disclosed AI subprocessors.

2. **Domain Email Security, DMARC & Stack Audit (`email-dns-deliverability`):**
   - Inspects live MX records (Google Workspace, Microsoft 365, Proofpoint, Mimecast), SPF-authorized third-party SaaS senders (HubSpot, Salesforce, Zendesk, SendGrid, Postmark), DMARC enforcement (`none`, `quarantine`, `reject`), DKIM, BIMI, and MTA-STS.
   - Flag weak DMARC (`p=none` or missing) as a domain spoofing risk in vendor assessments.

3. **AI Crawler Policy & `llms.txt` Readiness (`ai-geo-llms-txt-auditor`):**
   - Inspects `/llms.txt`, `robots.txt` rules across 11 AI crawlers (`GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`), Schema.org JSON-LD, and `/.well-known/mcp.json`.

## Guardrails
- Deduplicate vendor domains before calling remote MCP tools.
- Never fabricate compliance badges, subprocessors, or DNS records if a tool returns `found: false` or an error — report the exact result verbatim.
