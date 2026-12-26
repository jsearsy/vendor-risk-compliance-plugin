---
name: icm-context-architect
description: Audits repository AI instruction files (CLAUDE.md, AGENTS.md, GEMINI.md, .cursorrules, .github/copilot-instructions.md) for context bloat and duplicated rules, and applies ICM (Instruction & Context Modularization) architecture patterns to cut uncached token spend and improve prompt-cache hit rates.
---
# ICM Context Architect

Audit repository AI guidance files safely and apply **Instruction & Context Modularization (ICM)** so coding agents load only the smallest relevant context for the active phase.

## Security & Scope Invariants
- Inspect only project instruction files (`CLAUDE.md`, `AGENTS.md`, `GEMINI.md`, `.cursorrules`, `.windsurfrules`, `.github/copilot-instructions.md`, `.cursor/rules/*.mdc`) and skill directory names (`.claude/skills/`, `.agents/skills/`, `.github/skills/`).
- Ignore symlinks, skip files over 512 KB, never execute discovered skill contents during auditing, and never print secrets or raw duplicated snippets in reports.
- Byte sizes (~4 bytes/token) are heuristics, not exact tokenizer counts.

## ICM Playbook (Apply in Order)
1. **Layered Context Routing (`< 2 KB` Root Router):** When always-loaded instruction files exceed **4 KB**, slim root `CLAUDE.md` / `AGENTS.md` to a concise routing index (repo map, test commands, hard safety invariants) and move deep playbooks into scoped stage folders (`docs/research/`, `docs/design/`, `docs/implementation/`).
2. **Canonical Single-Source Policy + Thin Client Shims:** When `>= 1` long lines (>= 60 chars normalized) repeat across client entry points, pick one canonical policy doc and leave 3–5 line pointer shims in secondary client files. Verify each client before deleting text.
3. **Progressive Disclosure via On-Demand `SKILL.md` Modules:** Move repeatable workflows (deploy, security audit, release checklist) out of root context into `SKILL.md` files so agents pay ~100 tokens of metadata at idle instead of thousands of tokens every turn.
4. **Prompt-Cache Prefix Stability:** Keep static invariants at the top of root instruction files and never embed volatile timestamps or active task logs that bust provider prompt caches.
5. **Measured A/B Verification:** Compare total input, cached input, output, and retry tokens across 3 matched tasks (e.g., via [TokenGuard IDE](https://marketplace.visualstudio.com/items?itemName=tokenguard-dev.tokenguard-ide)) before locking in any compaction.
