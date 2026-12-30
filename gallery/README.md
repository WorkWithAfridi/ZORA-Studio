# ZORA in action

Seven boards show ZORA applied to real interface patterns. Each one uses the same structure: a near-black or light-gray canvas, a twelve-column card grid, and Manrope headings over Inter labels and figures. Every gray comes from the canonical theme. Status, selection, and direction are carried by words, glyphs, position, and fill, never by colour.

[Foundations](#foundations) · [Media](#media--aria-and-stillwave) · [Portfolio](#portfolio) · [Finance](#finance--momoney) · [Commerce](#commerce--pixiepicks) · [Mobile home](#mobile-home--soft-modular-style) · [Components and states](components.md) · [Light and dark](#light-and-dark)

The boards are rendered from HTML, so the text, alignment, and gray values are exact. Product names identify the workflows that inspired each board. The boards do not show the current appearance or implemented behaviour of those apps. All names, figures, products, and artwork are illustrative. Use the [canonical tokens](../tokens/tokens.json), [design system](../references/design-system.md), and [component contracts](../references/components.md) when implementing them.

## Foundations

![ZORA foundations board: a Manrope and Inter type scale, eight semantic grays with hex values, a primary and secondary button, a focused email field, a checkbox and switch, spacing and radius steps, sixteen line icons, and four status messages](../docs/images/zora-foundations-dark.png)

The type scale lists each step with its size and line height. The palette labels show each role's hex value, read directly from the theme. Controls show the primary/secondary pair and a focused field. The four status messages share one surface and are told apart only by glyph and wording.

## Media · ARIA and StillWave

![Media board: library navigation with Library selected, playlists, a now-playing card with waveform progress and transport controls, an up-next queue, playback switches, and an offline recovery card](../docs/images/zora-media-dark.png)

The selected navigation item uses a raised surface and a heavier weight. Waveform progress is shown by filled versus unfilled bars, and the queue marks the playing track with a glyph and the word "Playing". Switches pair position with a label and a short description. The offline card says what still works and offers Retry and Open downloads.

An implementation still needs checks for playback, queue changes, keyboard access, slider semantics, and reading order at narrow widths.

## Portfolio

![Portfolio board: an editorial introduction with paired actions, three headline metrics, a case-study card, a filterable project archive, and a compact layout showing reading order on a narrow screen](../docs/images/zora-portfolio-dark.png)

The introduction and primary action lead, with metrics and the case study beside them. The archive lists each project's name, summary, platform, and year, with the selected filter shown as a filled chip. The compact specimen shows the reading order on narrow screens: introduction, actions, then supporting content. It is a layout guide, not a tested mobile viewport.

## Finance · MoMoney

![Finance board: portfolio value with a signed daily change, a watchlist with arrow glyphs and signed percentages, a candlestick chart with OHLCV readout and hollow/filled legend, recent activity, a buy order form, and a price alert](../docs/images/zora-finance-dark.png)

Every change carries a sign and an arrow glyph. Candles are hollow when the close is at or above the open and filled when it is below, as the legend explains. The crosshair readout shows open, high, low, close, and volume. Buy and Sell are named segments, and the order form shows the estimated total before review. Chart data is schematic.

An implementation must preserve pan, zoom, crosshair values, OHLCV consistency, units, and accessible summaries. See [state and data semantics](../references/design-system.md#state-and-data-semantics).

## Commerce · PixiePicks

![Commerce board: a collection hero, a six-item product grid with filters, a product detail card with size selection and a sold-out size, a bag with quantity steppers and total, and an order confirmation](../docs/images/zora-commerce-dark.png)

Products are comparable tiles with name, price, and a short status such as "Only 3 left" or "Sold out". In the size picker, the selected size has a heavier outline and the sold-out size is marked with a dashed outline and words. The bag shows quantities, a tax-inclusive total, and one Checkout action. The confirmation uses a check glyph and a named next step. The artwork is abstract placeholder art; ZORA allows full-colour product photography inside content regions.

## Mobile home · soft modular style

![Mobile home board: three phone screens. an everyday-account screen with an inverse balance panel, round quick actions, a weekly spending chart, and signed transactions; a group savings goal with a semicircle gauge, status tiles, and a share panel; and a delivery screen with an arrival countdown, a vertical step tracker, and an expanding dock](../docs/images/zora-mobile-dark.png)

The three screens share one structure: a greeting or title row with circular icon buttons, an inverse hero panel, tonal modules, and a floating dock. The hero panel pairs one filled action with a secondary action. Minor units are dimmed, a visibility button hides the amount, and a freshness line says how current it is. Money in and out is told apart by arrow, sign, and word. The gauge segments are keyed in the tiles below by filled, mid, and hollow markers, status pills pair a glyph with a word, and the delivery tracker shows its current step with a ring and a time. The delivery screen uses the expanding dock, where the current item shows its label.

The patterns are defined in [soft modular surfaces](../references/design-system.md#soft-modular-surfaces). The board is a visual reference, not a tested mobile viewport.

## Light and dark

Every board renders in both themes from the same source. The README and galleries use the dark editions. Light editions:

[Foundations](../docs/images/zora-foundations.png) · [Media](../docs/images/zora-media.png) · [Portfolio](../docs/images/zora-portfolio.png) · [Finance](../docs/images/zora-finance.png) · [Commerce](../docs/images/zora-commerce.png) · [Mobile home](../docs/images/zora-mobile.png) · [Components](../docs/images/zora-components.png) · [Soft components](../docs/images/zora-soft.png)

![ZORA foundations board in the light theme](../docs/images/zora-foundations.png)

## Asset notes

The boards are built from HTML and CSS in [docs/images/source](../docs/images/source/) and rendered with headless Chrome at 2400 × 1800. To update them after a token change, edit `showcase.css` and run `python docs/images/source/render.py`. The images illustrate the visual system. They do not establish accessibility conformance or behaviour coverage; use the [QA guide](../references/qa.md) for rendered verification.
