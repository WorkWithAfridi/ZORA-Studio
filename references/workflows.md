# Agent workflows

## Design and implementation

- **Inputs:** task, approved product identity, affected screens, current theme source and existing flows. For a new or changed interaction, use the [screen spec](../assets/project-kit/docs/design/SCREEN_SPEC_TEMPLATE.md) to describe state, recovery, and adaptive behavior.
- **Design:** pick the grayscale token roles, density, hierarchy, navigation, and representative viewports. Specify how to distinguish status, selection, and data series through copy, shapes, or patterns. Identify product exceptions and confirm the existing components that can carry the design.
- **Implementation:** generate or map tokens, wire the theme once, and build a complete slice from normal entry point through success and recovery. Preserve route, data, and accessibility contracts unless the brief changes them.
- **Review:** follow [QA](qa.md), repair findings within scope, then rerun affected checks. Leave the project with commands and evidence links that another agent can reproduce.

## Review-only

Start from the requested screens and their normal entry points. Inspect code and rendered behavior, report findings in severity order with the path or screen, reproduction steps, and user impact. Mark checks that need a device, account, or unavailable fixture. Change implementation only within the requested scope.

## Upgrade

Existing installs under `afridi-studio` can install `zora-studio` alongside them. Update saved prompts, hardcoded paths, and agent rules to use the new ID. If the installer flags `GEMINI.md`, update the skill path in your existing file and preserve its project instructions. Verify discovery of the new ID before archiving the previous skill directory and its agent-specific rules.

1. Run the new installer with `--dry-run` and compare the installed release to the incoming files. If installing over v1, keep a copy of the old installation and reconcile conflicts before using the new entrypoint. An older install can remain usable during a parallel evaluation in a temporary project.
2. Compare the project’s token contract with the 2.1 baseline. Map older names to semantic roles before changing adapters. For a ZORA migration, replace tinted surfaces, focus, status colors and chart accents with grayscale roles. Add explicit state labels and chart shapes before dropping hue. The 2.0 role keys still apply in 2.1. Review project overrides for grayscale compatibility.
3. Regenerate the intended platform output, update the adapter and call sites together, run contrast and [QA](qa.md), and record the version, overrides, evidence and rollback point. Revert source and generated output together if the migration is rolled back.

## Handoff

A single agent can perform design, implementation, and QA in sequence. With authorized delegation, share the screen spec, interfaces, file ownership, and acceptance checks before work starts. The integrating agent verifies the combined changes.

Report the screens and behaviors delivered, the product decisions made, the commands and render checks run, and any remaining verification gaps. Use fixtures or public data in shared screenshots.
