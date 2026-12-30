# Components and states

![ZORA component board: primary, secondary, focus, loading, and disabled actions; focused, default, and invalid fields; checkboxes, radios, a switch, a segmented control, and chips; tabs and a bottom navigation bar; four status messages; an empty state; offline recovery; and a delete confirmation dialog](../docs/images/zora-components-dark.png)

This board uses the same card grid as the [product showcases](README.md) and shows each component in its main states. A [light edition](../docs/images/zora-components.png) is rendered from the same source. It is a visual reference, not a runtime capture or an accessibility test result.

## Actions

Each row names its state. Primary is filled; secondary is outlined. Focus adds a ring offset from the button. Loading keeps the label visible next to a spinner. Disabled uses a subtle fill with muted text. In implementation, keep the button width while loading, prevent duplicate submission, and explain unavailable actions when the reason matters.

## Fields

Labels sit above every field and stay visible. The focused field has a 2-unit outline. The invalid field pairs a stronger outline with a warning glyph and a specific correction: "Use letters, numbers, and hyphens only." Associate hints and errors with their fields and verify keyboard and screen-reader behaviour.

## Selection

Checked state is shown by a filled box with a check glyph, radio selection by a filled ring, and switch state by thumb position. The segmented control raises the selected option; the selected chip is filled and also carries a check. Expose selected and checked state through platform semantics and allow for longer or translated labels.

## Navigation

Tabs mark the current page with a heavier weight and an underline. The bottom navigation bar pairs every icon with a label and raises the current destination. Preserve the current route for assistive technology and keep destinations reachable on small screens.

## Status messages

Success, warning, information, and error share one surface. Each has its own glyph and specific wording: Settings saved, Storage almost full, New version available, and Upload failed. Announce relevant changes and provide a recovery action where needed.

## Empty states and recovery

The empty state explains what will appear and offers one action, Add your first item. Offline recovery says saved work is still available and offers Retry and Open saved work. Preserve existing input and progress when recovery can reuse them.

## Destructive confirmation

The dialog names the collection, states the consequence and that it cannot be undone, and puts Cancel next to Delete collection. A real dialog needs focus management, dismissal, and focus return, with confirmation proportionate to the impact.

Use the [component contracts](../references/components.md) for behaviour and the [QA guide](../references/qa.md) for rendered verification. The board's source is in [docs/images/source](../docs/images/source/).
