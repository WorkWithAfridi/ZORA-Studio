# ZORA Design Skill

A portable design-system skill for designing, implementing, and reviewing web, mobile, and desktop UI. ZORA pairs Manrope and Inter with semantic light and dark themes, adaptive density, and purposeful motion. Projects keep their own brand and platform conventions through documented overrides.

![ARIA desktop home with library sections and a persistent player](docs/images/aria-desktop-dark.webp)

## Get started

Use Python 3.10 or later. From this folder, run:

```sh
python scripts/studio.py install /path/to/project --dry-run
python scripts/studio.py install /path/to/project
python scripts/studio.py init /path/to/project --dry-run
```

Install defaults to Codex and Claude Code. Add `--agents all` for the full set of project adapters. Run init without `--dry-run` when you want the project starter files. The [setup guide](references/setup.md) covers each agent, offline installation, and token generation.

Ask your agent:

> Follow .agents/skills/zora-studio/SKILL.md. Redesign the settings screen using our documented theme and existing controls. Preserve navigation and settings behavior. Verify both themes, keyboard focus, and narrow layout. Report what you checked.

This prompt also works in tools with file access and no skill discovery. Codex can invoke the skill with `$zora-studio`. Claude Code can use the installed `zora-studio` skill.

## Use the system

| Resource | Use |
| --- | --- |
| [Skill entry point](SKILL.md) | Instructions for agents working on ZORA UI |
| [Design system](references/design-system.md) | Typography, surfaces, components, density and motion |
| [Token source](tokens/tokens.json) | Baseline values and declared contrast pairs |
| [Platform mappings](references/platforms.md) | Integration for web, Tailwind v4, Flutter, Compose, SwiftUI and token-consuming tools |
| [Agent workflows](references/workflows.md) | Design, implementation, review, upgrade and handoff |
| [QA checklist](references/qa.md) | Rendered checks for accessibility, themes, states and regressions |
| [Design gallery](gallery/README.md) | Seven captures from ARIA, WorkWith-Afridi and PixiePicks |
| [Offline installer](install-zora-studio.py) | Single-file distribution with the same install options |

## Maintain the package

Update the baseline source and relevant references together. Run:

```sh
python scripts/studio.py tokens
python scripts/studio.py bundle
python scripts/studio.py doctor
python scripts/smoke_test.py
```

Generated files live in `tokens/dist/`. For a project review, run `python scripts/studio.py check /path/to/project` and follow up on reported findings. The original v1 release is preserved in `.archive/v1.0.0/`. See the [upgrade workflow](references/workflows.md#upgrade) before migrating existing projects.
