---
name: icm-context-architect
description: Audits repository AI instruction files for context bloat and duplicated rules, and applies Instruction & Context Modularization (ICM) architecture patterns to cut uncached token spend and improve prompt-cache hit rates.
---
# ICM Context Architect

Audit repository AI guidance files safely and apply **Instruction & Context Modularization (ICM)** so coding agents load only the smallest relevant context for the active phase.

## Security & Scope Invariants
- Inspect only project instruction files and skill directory names.
- Ignore symlinks, skip files over 512 KiB, never execute discovered skill contents during auditing, and never print secrets or raw duplicated snippets in reports.
- Byte sizes (~4 bytes per token) are heuristics, not exact tokenizer counts.

## ICM Playbook (Apply in Order)
1. **Layered Context Routing (`< 2 KiB` Root Router):** When always-loaded instruction files exceed **4 KiB**, slim the root instruction file to a concise routing index (repo map, verification commands, hard safety invariants) and move deep playbooks into scoped stage folders (`docs/research/`, `docs/design/`, `docs/implementation/`).
2. **Canonical Single-Source Policy + Thin Client Shims:** When long lines repeat across multiple client entry points, pick one canonical policy document and leave short pointer shims in secondary client files. Verify each client before deleting text.
3. **Progressive Disclosure via On-Demand Skills:** Move repeatable workflows (deploy, security audit, release checklist) out of root context into on-demand skills so agents pay minimal metadata tokens at idle instead of thousands of tokens every turn.
4. **Prompt-Cache Prefix Stability:** Keep static invariants at the top of root instruction files and never embed volatile timestamps or active task logs that bust provider prompt caches.
5. **Measured A/B Verification:** Compare total input, cached input, output, and retry tokens across matched tasks (for example via [TokenGuard IDE](https://marketplace.visualstudio.com/items?itemName=tokenguard-dev.tokenguard-ide)) before locking in compaction changes.
