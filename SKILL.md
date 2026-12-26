---
name: zora-studio
description: Design, implement, modernize, or review UI with ZORA Design Skill's black-and-white semantic tokens, Manrope and Inter typography, adaptive layout, and accessible component behavior. Use when a project adopts ZORA, asks for its design system or agent setup, or requests a ZORA design QA pass.
---

# ZORA Design Skill

Read the project's instructions and identify its approved design source, theme adapter, affected surfaces, and existing verification tools. For ZORA work, use black, white, and equal-channel grays for all controls, focus, status, and data graphics. Keep source artwork and photos within their content surfaces. For a new project use the [design system](references/design-system.md) and [baseline tokens](tokens/tokens.json).

| Task | Load |
| --- | --- |
| Install, seed, or upgrade a project | [Setup](references/setup.md), then the upgrade section of [workflows](references/workflows.md#upgrade) if applicable |
| Design a feature or modernize a screen | [Design system](references/design-system.md), [workflows](references/workflows.md), and the relevant [platform mapping](references/platforms.md) |
| Review UI or hand off a change | [QA checklist](references/qa.md) |
| Record a new screen contract | [Screen spec template](assets/project-kit/docs/design/SCREEN_SPEC_TEMPLATE.md) |

1. Trace the affected route or native destination and record the states and behaviors users depend on. Choose the smallest scope that covers the brief.
2. Map semantic tokens into the existing theme. Use Manrope for headings and Inter for UI and body by default. Use labels, glyphs and shapes to communicate state. Pick density by input mode and motion by task. Implement shared controls and states before composing the screen.
3. Check the actual rendered workflow across relevant themes, widths, and input modes. Verify loading, recovery, focus, scaling and state recognition where applicable. Run the project's targeted checks and state which environments were exercised.
4. Record deliberate product overrides and any remaining verification gaps in the project's existing design or decision docs.

The workflows work with one agent. If the user authorizes delegation, assign the roles in the project kit with explicit ownership and verify the integrated result.
