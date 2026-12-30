# ZORA Design Skill — Signature Design System
Version 2.2.0 · 2026-12-30

## Identity
ZORA uses black, white, and grayscale across the UI. ARIA informs the ink-and-paper themes, foreground focus, selected glyphs, and separation of artwork from controls. MoMoney informs the modular layout, inverse primary actions, tabular figures, and preservation of trading and chart interactions. The soft modular style informs consumer home screens: borderless tonal cards, one inverse hero panel, pill controls, and a floating dock (see [Soft modular surfaces](#soft-modular-surfaces)). For product context, see the [product references](#product-references).

## Typography
- **Manrope**: display, headings, prominent balances, key metrics, editorial titles. Use 600–800 for hierarchy; avoid overuse of ultra-bold.
- **Inter**: body, descriptions, labels, buttons, navigation, tables, forms, financial figures and system messages. Use 400–600 with 700 for emphasis. Use tabular lining numerals when supported for financial/comparable data; balance headings may use Manrope if numerals align.
- **Optional role**: IBM Plex Mono (code/technical identifiers only); Newsreader (explicit editorial variant only). Neither replaces the default pairing.
- Prefer bundled licensed font files for mobile/desktop and optimized self-hosted assets on web; retain license notices. Do not assume fonts are installed or download at runtime. Document fallback (native sans-serif, Noto Sans Bengali or supported script-appropriate face). Respect Dynamic Type/font scaling and line reflow.
- Default type scale (logical units, adapt to platform): display 48/56, H1 36/44, H2 28/36, H3 22/30, title 18/26, body 16/24, secondary 14/20, label 12/16. Avoid shrinking text to fit; mobile display may use 32/40, desktop hero up to 64/72. Preserve relative hierarchy.

## Black-and-white palette

Use the [canonical tokens](../tokens/tokens.json) through the product theme adapter. Every UI role uses equal red, green, and blue channels. Apply this to shells, controls, focus, overlays, illustrations made from UI primitives, and chart marks.

| Role | Light | Dark | Use |
| --- | --- | --- | --- |
| Canvas | `#F4F4F4` | `#080808` | Page and app shell |
| Surface | `#FFFFFF` | `#121212` | Cards, panels, rows |
| Raised | `#FAFAFA` | `#181818` | Floating surfaces |
| Subtle / strong | `#EBEBEB` / `#DEDEDE` | `#242424` / `#2E2E2E` | Grouping and interactive states |
| Text, primary, focus | `#161616` | `#F5F5F5` | Foreground ink and primary fills |
| Text secondary / muted | `#545454` / `#5E5E5E` | `#B8B8B8` / `#A3A3A3` | Supporting copy, captions, and metadata |
| Text disabled | `#9A9A9A` | `#707070` | Unavailable controls only, paired with semantics |
| Border subtle / strong | `#D9D9D9` / `#787878` | `#292929` / `#7D7D7D` | Decorative separators / meaningful boundaries and outlines |
| On primary | `#FFFFFF` | `#080808` | Copy and glyphs on primary fills |

Use `borderStrong` when a boundary conveys meaning and `borderSubtle` for decorative separators. Offset the focus ring so it contrasts with the surrounding surface on both filled and outlined controls. Use neutral scrims or an opaque surface for controls over media and measure the effective contrast on the result.

Keep source photography, cover art, and product images in their content regions. Set navigation, controls, text, and focus from the ZORA theme, including on screens that contain artwork. Keep content-derived ambience scoped to its own media region. Turn off OS accent or artwork seeding wherever it would tint the UI theme.

## State and data semantics

| State | Visible treatment |
| --- | --- |
| Success | Check glyph and a specific confirmation such as “Settings saved” |
| Error | Error glyph, explicit message, and a nearby recovery action or field hint |
| Warning | Triangle glyph and a description of what needs attention |
| Information | Information glyph and useful context |
| Selected / active | Filled glyph, position, or outline plus selected semantics |
| Destructive | Explicit action name, meaningful icon where present, and confirmation proportionate to the impact |

Use the semantic `*Text`, `*Fill`, and `*Soft` roles for copy, marks, and backgrounds. The baseline shares tones across status roles. Provide accessible state or message announcements where needed.

For finance, keep signed values and tabular figures. Use filled versus hollow or patterned candles with a labeled legend, and show open, high, low and close in the crosshair readout. Use distinct strokes, markers, and labels for comparable series. Preserve chart gestures, axes, units, and accessible summaries. On trading screens, distinguish Buy and Sell through explicit labels and action hierarchy.

## Geometry and composition
Use 4-unit rhythm, 8/12/16/24/32/48/64 as common spacing; web sections 80–120 when space allows. Start with 16–24 mobile insets; responsive grids (4/8/12 columns where useful), max content width ~1280 on broad marketing pages. Establish page hierarchy with natural spacing, structured grids, dividers and negative space. Align comparable data and labels; allow long text and localization. Card radius 16, compact 8–12, modal 24, pills fully round. Use rectangular/smaller-radius panels for dense tables or editorial content. Do not put every element in a card, nest needless containers, or make every control a pill.
Elevation: flat canvas and surface first, fine separators where needed, subtle shadow only for popovers/overlays. Keep visual focus on content.

## Soft modular surfaces

Use this style for consumer home and dashboard screens such as an everyday account, a group savings goal, or live delivery tracking. It stays within the grayscale palette and the existing radius, spacing, and elevation tokens. Dense tables, editorial layouts, and trading screens keep the flatter treatment above.

**Structure.** Stack modules on the canvas with 16-unit insets and 12–16 units between them. Give a module a surface fill and the `sheet` radius (24). Do not add a border; tone separates it. Group related tiles inside a `surfaceSubtle` container, with the tiles on `surface` or `surfaceRaised`, so the grouping reads without lines. Allow one inverse hero panel per screen.

| Pattern | Treatment | Notes |
| --- | --- | --- |
| Hero panel | `primary` fill, `onPrimary` text, `hero` radius (32), 20-unit padding. Secondary copy is `onPrimary` at about 72% opacity. | One per screen. It holds the headline amount, a freshness line, and at most one pair of actions. |
| Hero actions | Two pills of equal width, 48 high (`control.lg`). The primary is filled with `onPrimary`; the secondary is outlined with `onPrimary` at about 50%. | The filled pill is the screen's primary action. Never fill both. A small light pill such as Add funds may sit in the panel's corner for a single related action. |
| Amount | Manrope 700, tabular lining figures, 40–48 on the hero and 22–28 in modules. Minor units (`.00`) drop to half size at about 50% opacity. | Keep the currency symbol and the sign. A hidden amount becomes a row of bullets with an eye-off glyph and the visibility button keeps its label. |
| Circular icon button | 40 (32 compact, 48 large) circle on `surface` or `surfaceSubtle`; on the hero use `onPrimary` at 24%. | Visibility, notifications, menu, filter. Name each one. A notification dot needs an accessible count or label. |
| Pill selectors | Tab pills: selected is a `surfaceSubtle` pill with heavier text. Range pills: a track with a `primary` selected pill. | Use for a real grouping such as 1W / 1M / 3M or Upcoming / Paid. Expose selected state; do not rely on fill alone. |
| Status pill | 28 high, `soft` fill, glyph and word. Actionable pills use the `primary` fill. Add an outline for an attention state and a dashed edge for a pending state. | Replaces colour-coded badges such as Remind, Due 14 Mar, On the way, Delivered. |
| Quick-action tile | `surface` tile, `sheet` radius, a 40 circle glyph, a 16/600 title, and a 13 muted description. Two columns on phones. | The whole tile is one target. Keep descriptions to one line and allow wrapping. |
| Transaction row | 20-radius row on `surface`: a 40 circle with a direction glyph, name and time, a signed amount, and a status word. | Direction is carried by the arrow, the sign, and the word (Received, Debit, Income), never by hue. |
| Gauge | A semicircle ring in up to three segments, with a centered amount and caption. Filled `primary` is complete, mid-gray `textMuted` is in progress, and `surfaceStrong` is outstanding. | Key each segment in the adjacent tiles with a filled, mid, or hollow marker and a label. Give the gauge an accessible summary. |
| Progress tracker | A 4-unit line with 28-unit nodes. Completed nodes are filled with a check; the pending node is hollow. Time or "Pending" sits below each label. | The line fills up to the current step. Read the current step as text, not position alone. |
| Search | A 52-high pill with a leading search glyph and a trailing circular filter button filled with `primary`. | Keep a visible or accessible label. The filter button names what it opens. |
| Floating dock | A pill on `surfaceRaised` with the overlay shadow, inset 16 from the screen edge and above the safe area. The labelled dock shows an icon and label for every item and raises the current item in `surfaceSubtle`. The expanding dock fills the current item with `primary` and shows its label; other items are icon-only with accessible names. | Use three to five destinations. Content scrolls beneath it, so fade or pad the end of the list. |

**More soft patterns.** The same tonal, pill-and-circle language extends to other kinds of apps. Each pattern pairs its state with a glyph, word, shape, or position.

| Scenario | Components | Treatment |
| --- | --- | --- |
| Ordering and commerce | Menu or product tile, quantity stepper, filter chips, cart bar, fare or plan card, price breakdown, promo field | Stepper in a `surfaceSubtle` pill with 36-unit circular buttons. Selected chips and plan cards carry a check and a heavier outline. The cart bar is a `primary` pill with the total and one action. Price rows use dotted leaders and a signed discount. |
| Health and activity | Progress ring, week dots, streak pill, workout row | A ring with a rounded `primary` arc over a `surfaceStrong` track and the value in the centre. Completed days are filled with a check, today is a ring, and future days are empty. Say the remaining amount in words. |
| Media | Player, mini player, progress bar | A 6-unit progress bar with elapsed and total time. The mini player is a raised pill with a circular play or pause button. Name the transport controls. |
| Smart home | Dial, device tile, slider, lock status | Reuse the gauge for a dial. Device tiles pair a switch with a label and state text such as On · 70% or Locked, not tone alone. |
| Messaging | Bubbles, attachment, typing indicator, composer, read receipt | Sent messages use the `primary` fill and sit to the right. Received messages use `surfaceSubtle` and sit to the left. A receipt says Read with a check. The composer is a pill with a circular send button. |
| Planning | Week strip, event card, task row, progress bar | The selected day is a filled `primary` tile and a dot marks days with events. The current event uses a raised surface with a leading bar and the word Now. A finished task has a check and a strikethrough. |
| Feedback | Toast, banner, notification row | A toast is a `primary` pill with a short message and an Undo action. A banner uses an outline and a glyph. An unread notification has a filled dot and the word New; a read one has a hollow dot. |
| Tickets and sheets | Ticket card, bottom sheet, rating | A ticket has notched edges, a dashed divider, large route codes, and a scannable code. A sheet has a handle, a title, a consequence, and a filled primary action over an outlined secondary one. Ratings give the number and count, and stars are filled or outlined. |

**Colour stays out of meaning.** Banking, group-payment, and delivery apps often use green, red, blue, and amber chips. In ZORA, express the same meanings as follows:

| Meaning | ZORA treatment |
| --- | --- |
| Money in or out | Sign (+ or −), direction arrow, and a word such as Received or Debit |
| Needs action | Filled `primary` pill with a verb, such as Remind |
| Upcoming or due | Soft pill with a clock glyph and the date |
| In progress | Soft pill with an activity glyph (truck) and a partly filled tracker line |
| Complete | Check glyph, filled node, and the word Delivered or Paid |
| Attention or overdue | Outlined pill with a triangle glyph and the word Overdue |
| Pending | Dashed outline with an information glyph and the word Pending |

Contrast applies to the inverse hero as it does elsewhere. Check `onPrimary` text and the reduced-opacity secondary copy against `primary`, and measure the outlined pill's edge as a meaningful boundary.

## Density

- **Comfortable** is the default for touch. Aim for 48-unit hit areas and allow additional height for scaling and localization.
- **Compact** fits pointer-first desktop views with 32-unit controls and 40-unit rows. Confirm reliable keyboard navigation and apply the comfortable target size when touch is primary.
- **Operational** supports staff workflows with 40-unit controls and 44-unit rows. Maintain scan alignment, visible action names where needed and adequate separation for destructive actions.

## Components and behavior
- Buttons: monochrome primary, quiet/outlined secondary, destructive semantic variant; icon-only buttons have accessible names. Loading state preserves width; disabled reason visible when needed.
- Fields: label, leading/trailing affordances only where useful, clear error/helper text; focus and invalid states, correct input type. Do not rely on placeholder as label.
- Cards/metrics: meaningful title, value and context, optional small trend; use tabular numbers. Use flat lists or tables for dense repeating content.
- Navigation: consistent labels and active state, a floating dock for three to five top-level destinations on phones, adaptive bottom navigation/rail/sidebar or top nav based on platform and task; correct back behavior. Avoid hidden critical destinations.
- Soft modular components (hero panel, amount display, pills, tiles, transaction rows, gauge, tracker): follow [Soft modular surfaces](#soft-modular-surfaces).
- Segmented controls, tabs, chips and filters: use only for real grouping or selection. Show focus and selected state.
- Data viz: readable axes/units/periods, accessible summary, labeled comparison, explicit empty/loading/error; use honest scales and realistic data. Finance-specific candlesticks must remain when required.
- Modals/sheets, popovers, menus: purposeful hierarchy, dismiss/back semantics, focus return, safe areas.
- System states: loading/skeleton, populated, empty (useful next action), error (recovery), offline, disabled, permissions, success, refresh and destructive confirmation where applicable.
- Media: authentic product imagery, thoughtful crop, appropriate aspect ratio; don't use decorative assets that distract from tasks.

## Motion
100–350 ms range; 100 for press/hover, 150–200 for state transitions, 200–250 for navigation and expansion, up to 350 for meaningful larger transitions. Ease-out entering, ease-in exiting, standard eased movement for relocation. Preserve continuity and spatial orientation. Animate opacity/translation/scale subtly, avoid spring overshoot and repeated flourish. Avoid delays to core actions. Public editorial and marketing surfaces may opt into the expressive profile for entrance and route transitions. Keep staggered entrances bounded, leave content accessible immediately, and use the calm profile for task flows. Under reduced motion show the final state immediately and stop continuous decoration.

## Accessibility and responsive review
Target WCAG 2.2 AA: 4.5:1 normal text, 3:1 large text and meaningful non-text UI against adjacent colors (verify actual pairs, incl. all states); 48 logical-unit touch targets where possible, clear 2-unit focus ring with adequate contrast, labels and semantics, keyboard/TV remote navigation, screen reader status feedback. Test 200% web text zoom/mobile font scaling, long labels, RTL and platform text fallback as relevant; no clipped/truncated critical info. Use system theme and reduced motion settings. Review contrast on actual rendered components, not tokens alone.

## Implementation and governance
Maintain one canonical semantic token source and stack-native adapter; theme primitives must be reused. No raw colors/type in feature code unless documented exception. Choose meaningful patterns and native controls rather than visual clones across platforms. Version token and component contract changes. Log project-specific overrides and keep ZORA UI roles grayscale. Every screen spec should define states, responsiveness, accessibility, motion and data contracts. Preserve behavior, architecture, public routes and API contracts during redesign unless explicitly authorized.

## Product references

- **ARIA:** Use its near-black desktop settings shell, ink/paper switches, and foreground focus as references. Its product light theme retains an Ivory cast and some legacy status roles. ZORA uses equal-channel gray for both themes and every UI status.
- **WorkWith-Afridi:** Use the portfolio's display hierarchy, paired actions, modular metrics, and project archive to guide editorial interfaces. On smaller widths, keep the introduction and primary actions ahead of supporting modules. Treat colorful project media as content within grayscale navigation and filters.
- **Home and dashboard patterns:** Account, group-savings, and delivery-tracking home screens inform the soft modular style: an inverse hero panel with pill actions, dimmed minor units, tonal tiles, status pills, a semicircle gauge, a step tracker, and a floating dock. The source apps use green, red, blue, and amber chips. ZORA replaces these with the glyph, word, and sign treatments above.
- **MoMoney:** Use the modular market layout, monochrome primary actions, tabular figures, and OHLCV candlestick behavior. The existing app uses red and green graphic accents. Use the grayscale encodings above when applying ZORA to the same patterns.
