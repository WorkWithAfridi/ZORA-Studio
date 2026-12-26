# Component close-ups

ARIA and WorkWith-Afridi use the same underlying ideas at different scales. ARIA makes repeated actions fast to recognize. The portfolio gives one decision at a time room to breathe. These are crops from the original captures in the [showcase](README.md).

## Primary actions

| ARIA transport | WorkWith-Afridi introduction |
| --- | --- |
| ![Waveform and playback row with a prominent circular play button](../docs/images/aria-detail-transport.webp) | ![Solid Explore my work button beside a tonal Book a conversation button](../docs/images/portfolio-detail-actions.webp) |

ARIA uses a larger inverse play button and quieter adjacent icons. WorkWith-Afridi uses one solid navigation action and a tonal secondary action with full labels. In a new implementation, verify a visible focus indicator on both surfaces, accessible names for the glyphs, and enough space for translated labels.

## Selection and filtering

| ARIA equalizer | WorkWith-Afridi project filters |
| --- | --- |
| ![Preset and frequency-band groups with filled selected options, checkmarks, and a labeled slider](../docs/images/aria-detail-equalizer.webp) | ![Project category pills in two rows with All shown selected](../docs/images/portfolio-detail-filters.webp) |

ARIA uses both the inverse fill and a checkmark, and displays the current slider value with its unit. The portfolio uses consistent filter labels and clear tonal separation. When sharing the pattern across projects, expose selection through the control's semantics and test what focus does when filtering changes the result list.

## Surfaces and information hierarchy

![Portfolio profile card and two metric tiles with distinct labels](../docs/images/portfolio-detail-metrics.webp)

WorkWith-Afridi gives each figure a label and uses matching dimensions so the numbers read as a set. The softer portrait panel keeps the white metric cards distinct. Use flat content when a boundary adds little, and give grouped metrics enough width for long labels or large text.

## Persistent controls

| ARIA settings | WorkWith-Afridi navigation |
| --- | --- |
| ![Download settings with labeled switches in both on and off positions](../docs/images/aria-detail-switches.webp) | ![Desktop navigation with Projects selected and a separate appearance button](../docs/images/portfolio-detail-navigation.webp) |

ARIA's switches communicate through position, track tone, and a nearby label. The portfolio keeps route selection separate from the global appearance action. On small screens, preserve access to the same destinations and expose the current route or checked state to assistive technology.

## Recovery

![No internet status with explanatory copy, Retry, and Open offline library](../docs/images/aria-detail-recovery.webp)

ARIA names the condition, tells the user what is still available, and offers two concrete next actions. Reuse that order for recovery in forms, search, and data views. Preserve inputs when a retry can reuse them and place focus where recovery continues.

See the [component contracts](../references/components.md) for implementation and verification guidance.
