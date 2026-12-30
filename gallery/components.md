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

## Soft modular components

![ZORA soft modular components board: an inverse hero panel with an amount and paired actions, a semicircle gauge with a legend, tab and range pills with status pills, quick-action and stat tiles, signed transaction rows, a progress tracker, a search pill, two floating docks, circular icon buttons, an avatar stack, and a hidden amount](../docs/images/zora-soft-dark.png)

A [light edition](../docs/images/zora-soft.png) is rendered from the same source. The board follows [soft modular surfaces](../references/design-system.md#soft-modular-surfaces).

**Hero panel and amount.** The inverse panel holds the headline figure, a freshness line, and paired actions: filled for the primary, outlined for the secondary. Minor units are dimmed. The hidden state shows bullets and an eye-off glyph.

**Pills and status.** Tab pills raise the selected option, and range pills fill it. Status pills pair a glyph with a word. Remind is filled, Overdue is outlined, and Pending has a dashed edge.

**Tiles and rows.** Quick-action tiles use a glyph circle, a title, and one description line. Transaction rows show a direction arrow, a signed amount, and a status word.

**Gauge and tracker.** The gauge keys filled, mid, and hollow segments to labels. The tracker fills completed steps with a check and leaves the pending step hollow.

**Dock and icon buttons.** The labelled dock raises the current item. The expanding dock fills the current item and shows its label while the others stay icon-only with accessible names. Circular icon buttons carry a visible focus ring and a count or label for any notification dot.

## Soft components across apps

The same style covers other kinds of products. Each board is a set of individual components, not full screens. Names, figures and artwork are illustrative.

### Everyday apps

![Everyday apps board: a menu item with a quantity stepper, filter chips with a cart bar, an activity ring with a week of streak dots, a workout list, a music player with a mini player, and climate and device controls](../docs/images/zora-daily-dark.png)

Food ordering, fitness, music, and a smart home. Filter chips and the delivery-time selector show their selection with a check or a filled pill. The activity ring states the remaining steps in words, completed days carry a check, and device tiles say On · 70% or Locked. [Light edition](../docs/images/zora-daily.png).

### Messaging and planning

![Messaging and planning board: a conversation with sent and received bubbles, an attachment, a read receipt and a typing indicator; a week strip with event cards; a task list with progress; and a toast, an offline banner and notification rows](../docs/images/zora-connect-dark.png)

Sent messages are filled and right-aligned, received messages are tonal and left-aligned, and a receipt reads "Read". The selected day is a filled tile, the current event has a leading bar and the word Now, and an overdue task is outlined with a warning glyph. Unread notifications have a filled dot and the word New. [Light edition](../docs/images/zora-connect.png).

### Travel and booking

![Travel and booking board: a boarding pass with route, gate, seat and a code; a three-plan fare selector with Standard selected; a price breakdown with a promo code; traveller details with an invalid email; a ratings summary; and a confirm-booking sheet](../docs/images/zora-travel-dark.png)

A notched ticket, a fare selector where the chosen plan has a check and a heavier outline, a price breakdown with a signed discount, a form with a specific error, a rating that states its value and count, and a confirmation sheet with one filled action. [Light edition](../docs/images/zora-travel.png).

Use the [component contracts](../references/components.md) for behaviour and the [QA guide](../references/qa.md) for rendered verification. The board's source is in [docs/images/source](../docs/images/source/).
