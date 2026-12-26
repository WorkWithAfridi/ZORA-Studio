---
name: afridi-studio
description: Apply Afridi's signature Studio design system and project-agent conventions by default when creating, redesigning, extending, or auditing his apps, websites, portfolios, dashboards, admin consoles, mobile, desktop, and other visual products, or establishing AI-ready repository scaffolding. Use Manrope and Inter, semantic neutral tokens, modular layouts, purposeful motion, accessibility, and stack-native implementation. Respect explicit product branding, existing approved design systems, repository instructions and user overrides; do not silently migrate unrelated existing products.
---

# Afridi Studio

## Workflow
1. Inspect repository instructions, stack, architecture, existing theme, routes, public contracts, tests, and verified UI. Respect the current brief and product identity. For code-only or backend work, apply engineering conventions without introducing a UI.
2. Read `assets/project-kit/docs/design/DESIGN_SYSTEM.md` and `assets/project-kit/docs/design/tokens.json` before visual implementation. These are the canonical Studio baseline. Read `references/platforms.md` for framework-specific mapping.
3. For new projects, seed the repository with the applicable files in `assets/project-kit/` before feature work. Copy each applicable file in `assets/project-kit/skill-templates/` to `.agents/skills/<stem>/SKILL.md` in the target project; use equivalent supported discovery paths when needed. Do not copy the staging skill-templates folder itself. For existing projects, inspect and merge, never overwrite existing AGENTS.md, CLAUDE.md, skill documentation, customized tokens, or established decisions. Keep the canonical upstream version and log deviations. Explicit user direction and project-specific identity take precedence.
4. Define product-specific semantic accent(s), light/dark theme, density profile, information architecture, component inventory and screen states. Keep core typography and design behavior consistent; preserve functions and contracts. Ensure a coherent system across public pages, authentication, admin, settings and edge states.
5. Build native reusable primitives and semantic theme adapters before composing screens; avoid decorative or redundant UI. Implement purposeful motion, keyboard, screen reader, focus, reduced-motion, localization and responsive behavior. Do not import finance metaphors or green buy/sell semantics into unrelated domains.
6. Work in verified vertical slices. When explicitly authorized and supported, use agent roles in `docs/agents/` with distinct ownership. Don't pretend agents ran, commands passed, or an implementation was completed.
7. Review every changed screen in its relevant modes and viewport sizes. Run available checks and capture evidence; distinguish verified results, limitations and deferred work. Update the project design docs and decision/status log as appropriate.

## Bundled project kit
- `assets/project-kit/AGENTS.md` — portable engineering and design contract.
- `assets/project-kit/CLAUDE.md` — compatibility entry point for Claude-based agents.
- `assets/project-kit/docs/design/` — design specification, semantic tokens and screen template.
- `assets/project-kit/docs/agents/` — role briefs and decision/status templates.
- `assets/project-kit/skill-templates/` — repository-scoped SKILL.md templates to install in the target project (design implementation, engineering delivery, design QA).
- `references/platforms.md` — implementation notes across Flutter, Compose/KMP, SwiftUI and web.

Treat these as mergeable starter assets, not a replacement for repository-specific instructions. Never manufacture a runtime agent configuration; use the tool's supported discovery format, adapting only after inspecting the environment.
