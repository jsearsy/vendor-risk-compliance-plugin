# Privacy Policy — VendorRisk & Compliance Toolkit

**Effective Date:** December 26, 2026  
**Publisher:** Hypnotic Assembly LLC (Pennsylvania, United States)  
**Contact:** `jsears1505@gmail.com`

## 1. Data Processed
The **VendorRisk & Compliance Toolkit** Claude Plugin processes only the business domain names you explicitly ask Claude to inspect (such as `company.com`) and queries publicly accessible endpoints:
- Public SaaS Trust Center pages and subprocessor disclosures (`saas-trust-center-monitor`)
- Public DNS records (MX, SPF, DMARC, DKIM, BIMI, MTA-STS) (`email-dns-deliverability`)
- Public `/llms.txt`, `robots.txt`, and structured page metadata (`ai-geo-llms-txt-auditor`)

The plugin's local skills (`oss-license-drift-guard` and `icm-context-architect`) operate solely on files you inspect inside your Claude session and do not transmit data to external services.

## 2. Personal Data (PII)
This plugin is designed exclusively for public B2B domain, security-posture, and repository compliance analysis. It does **not** read, collect, or store personal data (names, personal email addresses, phone numbers, or home addresses).

## 3. Authentication & Third-Party Processing
Remote MCP tool calls are executed directly on the Apify platform (`*.apify.actor`) using your own personal `apify_token` configured via Claude's encrypted `userConfig`. Hypnotic Assembly LLC does not operate any intermediate proxy server and does not receive or store your `apify_token`.

## 4. Data Retention
Hypnotic Assembly LLC does **not** retain any data sent from Claude. Execution logs for remote MCP runs are governed by your own Apify account's standard retention settings (default 7 days on Apify Free/Starter plans) and can be deleted at any time from your Apify Console.

## 5. Children's Privacy
This developer and enterprise compliance plugin is not directed to individuals under 18 years of age.
