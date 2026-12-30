# ZORA Design Skill

ZORA is a black-and-white design system and an agent skill for building, modernizing, and reviewing web, mobile, and desktop interfaces. It ships with a semantic token source, platform exports, a project starter kit, and workflows for implementation and QA. The skill ID is `zora-studio`.

[Get started](#get-started) · [Give your agent a task](#give-your-agent-a-task) · [Design system](references/design-system.md) · [Showcases](gallery/README.md) · [Component specimens](gallery/components.md)

![ZORA foundations board in the dark theme: type scale, semantic gray palette with hex values, controls, spacing and radius, line icons, and status messages with glyphs](docs/images/zora-foundations-dark.png)

Every board pairs ZORA's tokens with real interface patterns: aligned cards, layered surfaces, one primary action per group, and meaning carried by words and glyphs instead of colour. Explore the [media, portfolio, finance, commerce, and soft component boards for everyday, messaging, and travel apps](gallery/README.md) or inspect [components and states](gallery/components.md).

The boards are rendered from HTML that uses the canonical theme values, in [light and dark](gallery/README.md#light-and-dark). They show the visual system; they are not screenshots of shipped apps. The [canonical tokens](tokens/tokens.json) and [component contracts](references/components.md) define the implementation.

## Component showcases

ZORA's soft modular style applies to many kinds of products. Each board shows individual components, not full screens, in both themes. See [every board](gallery/README.md) and [component notes](gallery/components.md#soft-components-across-apps).

![ZORA soft modular components in the dark theme: an inverse hero panel, gauge, pills and status pills, tiles, transaction rows, a progress tracker, a search pill, floating docks, and icon buttons](docs/images/zora-soft-dark.png)

![Everyday app components in the dark theme: a menu item with a stepper, filter chips with a cart bar, an activity ring with streak days, a workout list, a music player, and climate and device controls](docs/images/zora-daily-dark.png)

![Messaging and planning components in the dark theme: a conversation, a week strip with events, a task list, a toast, a banner, and notification rows](docs/images/zora-connect-dark.png)

![Travel and booking components in the dark theme: a boarding pass, a fare selector, a price breakdown, traveller details, ratings, and a confirmation sheet](docs/images/zora-travel-dark.png)

## The ZORA mindset

- **Build hierarchy with tone and structure.** Use black, white, and equal-channel grays for the interface. Use spacing, surface levels, and typography to guide attention. Manrope is the default for headings and Inter for body text, controls, and data.
- **Make meaning visible.** Give success, errors, warnings, and selection recognizable wording and glyphs. Use signed values, labeled series, and filled or hollow marks in charts. Keep product photography and cover art within their own content areas.
- **Start with the workflow.** Identify the primary action, recovery paths, and existing behavior. Map roles into the project's theme and reuse its controls. Choose touch or pointer density to suit the interface and use motion to clarify changes.
- **Review the rendered result.** Check both themes, representative widths, and the input methods people use. Test focus, scaling, reduced motion, and real state transitions. Record what was checked and where verification is incomplete.

## What ZORA gives your project

| Goal | What to use |
| --- | --- |
| Ship a new screen with a consistent visual hierarchy | The grayscale token source, typography scale, and platform mapping give the theme a starting point. The [component contracts](references/components.md) explain the behavior shared controls need to preserve. |
| Modernize an existing UI in place | The [workflow](references/workflows.md) starts from existing routes, tokens, and components. It covers a first usable slice, migration from older roles, and verification across affected states. |
| Give an agent a reproducible review brief | The [QA guide](references/qa.md) covers rendered checks and what evidence to report when a runtime or device is unavailable. |
| See the patterns before adopting them | The [showcases](gallery/README.md) include media, portfolio, finance, commerce, and soft component boards in both themes, plus a [component specimen gallery](gallery/components.md). |
| Build consumer home screens with a hero balance, tiles, and a floating dock | The [soft modular surfaces](references/design-system.md#soft-modular-surfaces) section defines the hero panel, pills, tiles, gauge, tracker, and dock in grayscale, with the [component specimens](gallery/components.md#soft-modular-components) as a reference. |

## Get started

You need Python 3.10 or later. The CLI uses the standard library. The examples use a sibling project named `my-app`. Use the path to your own project folder.

### 1. Install the skill

Clone this repository and run the installer from the ZORA folder:

```sh
git clone https://github.com/WorkWithAfridi/ZORA-Studio.git
cd ZORA-Studio
python scripts/studio.py install "../my-app" --dry-run
python scripts/studio.py install "../my-app"
```

The default install adds project entries for Codex and Claude Code. Pass `--agents all` for the complete set of project adapters, including Cursor, Copilot, Gemini CLI, Windsurf, and Cline. For a user-wide Codex and Claude Code install, use `python scripts/studio.py install --global`. The [setup guide](references/setup.md) lists the discovery paths and options for each client.

For an offline setup, download [`install-zora-studio.py`](install-zora-studio.py) and run `python install-zora-studio.py "/path/to/my-app"`. It takes the same install options.

### 2. Choose a starting point

| Your project | What to do next |
| --- | --- |
| New project adopting ZORA | Preview and apply the starter kit. Fill in the product design doc and connect the platform tokens. |
| Existing project with its own theme | Start with the skill installation. Ask the agent to map the existing theme and components before changing the UI. Use the starter kit for missing documents where it fits. |
| Existing ZORA or Afridi Studio project | Follow the [upgrade workflow](references/workflows.md#upgrade) to update the token source, generated output, and agent paths together. |

To add the starter kit, run these commands from the ZORA source folder:

```sh
python scripts/studio.py init "../my-app" --dry-run
python scripts/studio.py init "../my-app"
```

The kit includes project agent instructions, a design document and local token source under `docs/design/`, a screen specification template, and decision and status logs under `docs/agents/`. It also supplies project skills for design, engineering, and QA.

Install and init preserve differing files and report conflicts. Use `--stage-conflicts` to get incoming `.studio-new` copies for a manual merge. Once conflicts are resolved, rerun the command.

### 3. Connect the tokens to your app

Run these commands **from the target project root** after installing the skill and creating the local token source:

```sh
python .agents/skills/zora-studio/scripts/studio.py contrast --tokens docs/design/tokens.json
python .agents/skills/zora-studio/scripts/studio.py tokens --tokens docs/design/tokens.json --out src/theme --format css
```

This example writes `src/theme/studio.css`. Import it once in the app's shared stylesheet and use semantic roles like `--color-canvas`, `--color-text`, and `--color-focus` in shared components. For another stack, choose `tailwind`, `dart`, `kotlin`, `swift`, or `dtcg` and use the destination described in the [platform mappings](references/platforms.md).

Make changes in the project's canonical token source, then regenerate the artifacts. Keep `"palette": "grayscale"` in a ZORA token source so the CLI checks that every theme role stays grayscale.

## Give your agent a task

In Codex, invoke `$zora-studio`. In Claude Code, ask the agent to use the installed `zora-studio` skill. For any agent with file access, give it the [skill entry point](SKILL.md) explicitly. In an installed project, use this prompt:

> Read `.agents/skills/zora-studio/SKILL.md` and follow its implementation workflow. Update the settings screen to use our existing theme adapter and shared controls. Apply the ZORA palette, preserve all routes and setting behavior, and verify loading, errors, keyboard focus, and narrow layouts in both themes. Report the checks you ran and what still needs verification.

For a design brief, provide the screen's audience, primary action, supported platforms, and required states. For a review, name the screen or flow and ask for findings with reproduction steps and evidence. The [agent workflows](references/workflows.md) and [screen spec template](assets/project-kit/docs/design/SCREEN_SPEC_TEMPLATE.md) cover both.

## Check the result

From the installed project root, run the advisory audit:

```sh
python .agents/skills/zora-studio/scripts/studio.py check .
```

The audit looks for missing design docs, token drift, and likely raw color literals. Use `--strict` once the repository is ready to run that audit in CI. The [QA checklist](references/qa.md) covers the rendered checks, including actual contrast over artwork, text scaling, selection cues, and keyboard, touch, or remote navigation.

## Repository guide

| Resource | What it contains |
| --- | --- |
| [Skill entry point](SKILL.md) | Instructions and reference routing for agents |
| [Design system](references/design-system.md) | Palette roles, type, geometry, component states, density, and motion |
| [Token source](tokens/tokens.json) and [exports](tokens/dist/) | Canonical values, contrast rules, and generated platform representations |
| [Setup](references/setup.md) and [platform mappings](references/platforms.md) | Install options, discovery paths, and theme integration |
| [Agent workflows](references/workflows.md) and [QA](references/qa.md) | Design, implementation, review, migration, and handoff |
| [Showcases](gallery/README.md) and [component specimens](gallery/components.md) | Foundation, media, portfolio, finance, commerce, soft component, and component-state boards in light and dark, rendered from [HTML sources](docs/images/source/) |

## Maintain the package

Update the baseline token source and affected guides together. From this repository root, regenerate the exports and offline installer, then validate the package and smoke-test installation:

```sh
python scripts/studio.py tokens
python scripts/studio.py bundle
python scripts/studio.py doctor
python scripts/smoke_test.py
```

When theme values change, update `docs/images/source/showcase.css` to match and re-render the showcase boards with `python docs/images/source/render.py`. The smoke test fails if the stylesheet drifts from the token source.

The original v1 release is preserved under `.archive/v1.0.0/`.
