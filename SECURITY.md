# Security Policy — VendorRisk & Compliance Toolkit

**Publisher:** Hypnotic Assembly LLC  
**Security Contact:** `jsears1505@gmail.com`

## Architecture & Credential Isolation
- **No Local Code Execution in Directory Bundle:** The Anthropic Directory bundle (`plugin/`) contains exclusively UTF-8 Markdown skills, slash commands, a read-only GRC agent prompt, and declarative remote HTTPS MCP endpoint definitions.
- **Direct User-to-Apify Authentication:** Your `apify_token` is stored in Claude's encrypted `userConfig` and transmitted directly to `https://hypnotic-assembly--*.apify.actor/mcp` over TLS. Hypnotic Assembly LLC never operates an intermediary token proxy and never logs or persists customer API tokens.
- **Public Data Only:** Remote MCP connectors query only publicly accessible Trust Center pages, public DNS records, and public `/llms.txt` / `robots.txt` endpoints.

## Reporting a Vulnerability
Please report suspected security vulnerabilities privately to `jsears1505@gmail.com` with steps to reproduce. Do not open public GitHub issues for undisclosed vulnerabilities. We aim to acknowledge reports within 2 business days.
