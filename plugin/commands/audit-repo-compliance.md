---
description: Run a unified repository compliance sweep covering OSS license drift (MITNC-1.0, SSPL, BSL, AGPL), AI instruction context bloat, and secret-file hygiene.
---
Perform a read-only repository compliance audit combining the bundled `oss-license-drift-guard` and `icm-context-architect` skills:

1. **OSS License-Drift Sweep:** Inspect repository dependency lockfiles and manifests for `MITNC-1.0` Anti-AI riders, `SSPL-1.0`, `BSL-1.1`, `Elastic-2.0`, `AGPL-3.0`, and `NOASSERTION` entries.
2. **AI Instruction & Context Hygiene (ICM):** Inspect project AI instruction files for >4 KiB bloat, duplicated policy lines across client entry points, and missing progressive disclosure. Ignore symlinks and files over 512 KiB.
3. **Secret & Hard-Rule Hygiene:** Note whether environment files appear tracked in version control or whether hard security rules are written only in prose instruction files instead of deterministic tool deny rules. Never print secret values.
4. Output a structured **SOC 2 / ISO 42001 Repo Readiness Scorecard** categorized into `CRITICAL`, `HIGH`, `WARN`, and `PASS` findings with prioritized remediation steps.
