# Portfolio architecture and parallel development mandate

Approved by Barry, 2026-12-03. Architecture and efficiency are the next development priority; pause new feature assignments while the architecture wave is underway. Existing branches and evidence must be preserved. This is a handoff for Codex cloud, not authorization to bypass existing review or publication rules.

## Execution
1. Coordinator inventories actual source, dependency graph, file sizes/churn, active claims, shared-file blockers, test timings and baseline build/play/save evidence. Read existing README, AGENTS.md/CLAUDE.md and design rules. Reconcile scheduled workers and active branches before edits.
2. Allocate architecture, modularization, interfaces, integration, testing and workflow roles according to actual capacity. Reserve interfaces and shared manifests to an integration owner. Give workers independent modules and explicit contracts; permit disjoint same-file edits only with coordination. Use separate branches/worktrees, never duplicate production state.
3. Extract behavior-preserving vertical slices. Use explicit registration APIs, stable IDs, deterministic ordering and documented dependency direction; avoid global state duplication, speculative abstractions and broad rewrites. Add contract tests and compatibility adapters. Keep game-specific rules independent.
4. Measure baseline versus after: shared-file edits per feature, blocked tasks, test wall time, context/read scope, dependency cycles and merge conflicts. Use targeted tests during iteration and retain required full gates before review. Do not weaken tests to improve speed.
5. Demonstrate at least two independent extensions in separate branches using the new interface without editing the same central file. Reconcile existing gameplay branches with migration instructions. Preserve saves, world behavior, UI, performance and approved design. Report exact base/head, tests, screenshots and unresolved risks.
6. Create a reusable lightweight standard for future games: AGENTS.md guidance, architecture map, ownership/claims, module contract template, test commands, review checklist and task queue. Propose a standalone template repository after the pilot; keep runtime dependencies optional and games independently deployable.
7. Continue through eligible checkpoints without repeated prompts; stop on genuine blockers, limits or user instruction. No direct main pushes, merges or live publication; existing Claude review and user approval remain. Do not change scheduled jobs silently; coordinate their owners.

## Repository-specific first pass
Audit game/js match rules, franchise, UI and rendering. Preserve pixelsoccer-* / ps / IndexedDB keys and separate game identity. Coordinate live artifact source of truth and nightly runs.
