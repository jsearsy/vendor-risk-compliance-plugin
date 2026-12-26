---
description: Run a full 3-point B2B SaaS vendor security due-diligence audit (Trust Center SOC 2/AI subprocessors, Email DMARC/SPF stack, and AI crawler policy) with a 0-100 scorecard and SIG Lite follow-up questions.
---
Perform a comprehensive third-party vendor security due-diligence assessment on the target vendor domain provided by the user:

1. Normalize the input to a single root domain (for example, strip protocol and path). If no domain was provided, ask the user for the vendor domain first.
2. Call all three bundled remote MCP connectors for that domain:
   - `saas-trust-center-monitor` with `include_subprocessors: true` to inspect certifications (`SOC 2 Type II`, `ISO 27001`, `ISO 42001`, `HIPAA`, `GDPR`, `PCI-DSS`, `FedRAMP`), Trust Center platform, and disclosed AI subprocessors (`OpenAI`, `Anthropic`, `AWS Bedrock`, `Vertex AI`, `Mistral`, `Groq`, `xAI`).
   - `email-dns-deliverability` to inspect MX provider, SPF-authorized SaaS senders, DMARC enforcement policy (`none`, `quarantine`, `reject`), DKIM, BIMI, and MTA-STS.
   - `ai-geo-llms-txt-auditor` to inspect `/llms.txt`, AI crawler policies in `robots.txt`, structured metadata, and `/.well-known/mcp.json`.
3. Never fabricate missing certifications, DNS records, or subprocessors — report exact returned values verbatim.
4. Score the vendor from **0 to 100** using transparent weights:
   - Certifications & Trust Center visibility (40 points)
   - AI subprocessor transparency & ISO 42001 / governance disclosures (20 points)
   - Email & domain spoofing defense — DMARC `p=reject`, SPF, DKIM, MTA-STS (25 points)
   - Public AI-crawler & security/policy clarity (15 points)
5. Output a crisp executive report with:
   - **Verdict:** `APPROVE`, `APPROVE WITH CONDITIONS`, or `ESCALATE TO SECURITY`
   - **Scorecard Table** (category, evidence, status)
   - **Disclosed AI Subprocessors & Supply-Chain Risks**
   - **3–5 Tailored SIG Lite / CAIQ Follow-Up Questions** targeting only the gaps actually found.
