---
description: Run a read-only repository compliance sweep covering OSS license drift (MITNC-1.0, SSPL, BSL, AGPL) and secret-file hygiene.
---
Perform a read-only repository compliance audit using the bundled `oss-license-drift-guard` skill:

1. **OSS License-Drift Sweep:** Inspect repository dependency lockfiles and manifests for `MITNC-1.0` Anti-AI riders, `SSPL-1.0`, `BSL-1.1`, `Elastic-2.0`, `AGPL-3.0`, and `NOASSERTION` entries.
2. **Secret & Environment-File Hygiene:** Check whether environment files or private key files appear tracked in version control. Never print secret values.
3. **Remediation Guidance:** Recommend exact version pinning or permissive replacements for flagged packages and suggest adding an automated SPDX license gate in CI.
4. Output a structured **SOC 2 / ISO 42001 Repo Compliance Scorecard** categorized into `CRITICAL`, `HIGH`, `WARN`, and `PASS` findings.
