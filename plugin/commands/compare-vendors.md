---
description: Compare 2 to 5 competing SaaS vendors side-by-side across SOC 2, ISO 42001, AI subprocessors, DMARC security, and AI crawler posture for procurement sign-off.
---
Run a structured side-by-side security and compliance comparison across 2 to 5 competing SaaS vendor domains provided by the user:

1. Deduplicate the requested domains and cap a single comparison batch at 5 domains so tool usage stays predictable and cost-effective.
2. For each vendor domain, run the bundled remote MCP connectors (`saas-trust-center-monitor` with `include_subprocessors: true`, `email-dns-deliverability`, and `ai-geo-llms-txt-auditor`).
3. Present a single **Side-by-Side Procurement Matrix** with columns for each vendor covering:
   - Trust Center Platform & Public Evidence Availability
   - Core Certifications (`SOC 2 Type II`, `ISO 27001`, `ISO 42001`, `HIPAA`, `GDPR`, `PCI-DSS`, `FedRAMP`)
   - Disclosed AI Subprocessors
   - Email Spoofing Defense (MX provider, DMARC policy, MTA-STS)
   - AI Crawler & `llms.txt` Policy
   - Overall Vendor Risk Score (0–100)
4. Conclude with a brief **Procurement Recommendation** highlighting the lowest-risk vendor and specific contractual or DPA addenda needed for any runner-up.
