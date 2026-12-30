# ZORA in action

Six concept boards present ZORA through a consistent showcase pattern: a near-black canvas, aligned columns, varied card heights, generous gutters, and strong editorial hierarchy. Charcoal surfaces, light text, and inverse primary actions use the ZORA dark-theme palette. Manrope leads the hierarchy; Inter carries labels, controls, and data.

[Foundations](#foundations) · [ARIA](#aria--stillwave) · [Portfolio](#workwith-afridi--portfolio) · [MoMoney](#momoney) · [PixiePicks](#pixiepicks--commerce) · [Components and states](components.md)

These generated design specimens replace the earlier product screenshots and crops. Product names identify the workflows that inspired each board. The boards do not document the current appearance or implemented behavior of those applications. All figures, products, and project examples are illustrative. Use the [canonical tokens](../tokens/tokens.json), [design system](../references/design-system.md), and [component contracts](../references/components.md) when implementing them.

## Foundations

![ZORA dark-mode foundation board with grayscale swatches, Manrope and Inter typography, activity rows, controls, line icons, and a grayscale architectural feature](../docs/images/zora-foundations-dark.png)

The foundation board brings palette, typography, actions, fields, and imagery into one composition. White primary actions stand out against layered charcoal surfaces. Explicit labels and glyphs give activity rows meaning without colored status accents. The architectural photograph occupies its own content region.

## ARIA / StillWave

![ARIA dark-mode media concept board with library filters, an upcoming-track list, dark player and waveform, paired mini players, settings, equalizer, and offline recovery](../docs/images/zora-media-dark.png)

The media board groups the library, player, and sound controls into three columns. A prominent inverse play button anchors the transport row. Two dark mini players show how the same hierarchy can adapt between tonal surfaces. Settings use switch position and nearby labels; offline recovery names what remains available and offers Retry and Open offline library.

A working implementation still needs verification of playback, queue changes, search, keyboard access, slider semantics, and responsive reading order. The waveform and album imagery here are illustrative visual content.

## WorkWith-Afridi / Portfolio

![Dark-mode portfolio concept board with an editorial introduction, paired actions, project metrics, architectural case-study imagery, project filters, a second introduction, and a compact layout specimen](../docs/images/zora-portfolio-dark.png)

The portfolio board puts the introduction and primary action before supporting metrics. A tall case-study image establishes the editorial pace, while labeled archive rows support scanning. Both introduction specimens retain the same white primary action and light text hierarchy. The compact specimen explores how the introduction, actions, and media can be grouped at a smaller scale; it is not a tested mobile viewport.

In a product, preserve project routes and filter behavior, allow long titles, and test how the layout reflows with larger text.

## MoMoney

![Dark-mode finance concept board with a portfolio balance, signed watchlist changes, filled and hollow candlesticks, transaction history, a price alert, and a limit-order form](../docs/images/zora-finance-dark.png)

The finance board uses aligned figures, explicit signs, and a labeled filled-versus-hollow candle legend. Buy and Sell remain distinct named actions. Balance, watchlist, transaction history, and order entry occupy separate visual groups. Chart marks, axes, and readouts are schematic; they do not represent a live market or a validated data series.

An implementation must preserve pan, zoom, crosshair values, OHLCV consistency, units, and accessible summaries. See the [data semantics](../references/design-system.md#state-and-data-semantics) and [component contracts](../references/components.md).

## PixiePicks / Commerce

![Dark-mode commerce concept board with a collection introduction, four grayscale product cards, a featured ceramic vase, shopping bag, checkout action, confirmation, and a compact product card](../docs/images/zora-commerce-dark.png)

The commerce board combines collection storytelling with comparable product tiles and a clear shopping bag summary. The featured product has one primary Add to bag action. Confirmation uses a check glyph and a named next action. The grayscale product photography is an art-direction choice for these boards; ZORA also permits original colored photography inside content regions.

A working storefront needs quantity updates, accurate totals, inventory states, checkout recovery, and touch and keyboard checks.

## Components and states

The [component specimen board](components.md) applies the same composition to actions, form states, selection, navigation, messages, empty states, recovery, and confirmation.

## Asset notes

The six dark-mode PNG boards and their original editions live in [docs/images](../docs/images/). They were created with the built-in image generation tool and visually reviewed for composition, readable main labels, and grayscale treatment. The [prompt record](../docs/images/PROMPTS.md) includes the generation briefs, foundation correction, and dark-mode edit prompts. Raster text, rendered font shapes, dimensions, and gray values are illustrative; use the source tokens and platform adapters for exact implementation. These images do not establish accessibility conformance or behavior coverage.

Original editions are retained for comparison: [Foundations](../docs/images/zora-foundations.png) · [Media](../docs/images/zora-media.png) · [Portfolio](../docs/images/zora-portfolio.png) · [Finance](../docs/images/zora-finance.png) · [Commerce](../docs/images/zora-commerce.png) · [Components](../docs/images/zora-components.png).
