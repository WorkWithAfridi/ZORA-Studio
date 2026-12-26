# ZORA in production projects

These captures document product adaptations. Use the [ZORA design system](../references/design-system.md) for the current grayscale palette. The captured apps may have older tokens or their own product styling.

## ARIA / StillWave

The Flutter settings screen shows ink-and-paper controls, thin separators, and switches whose position communicates state. ARIA still uses its own Ivory light palette. ZORA takes the contrast and hierarchy as reference and uses equal-channel gray.

![ARIA desktop settings in Obsidian with paper switches and grouped settings](../docs/images/aria-settings-dark.webp)

![ARIA desktop settings in Ivory with ink switches and grouped settings](../docs/images/aria-settings-light.webp)

The home captures illustrate ARIA's desktop density, touch-first phone navigation, and separation between the shell and cover art.

![ARIA desktop home in dark appearance](../docs/images/aria-desktop-dark.webp)

![ARIA desktop home in light appearance](../docs/images/aria-desktop-light.webp)

![ARIA phone home with stacked media sections and bottom navigation](../docs/images/aria-phone-dark.webp)

Source: StillWave's Flutter UI review captures under `build/ui-review`. These are rendered fixtures.

## MoMoney

The native Compose trading app uses ink and paper actions, Manrope/Inter with tabular numerals, and modular market surfaces. Its interactive OHLCV candles keep pan, zoom, and crosshair readouts. ZORA keeps that behavior and uses signed values, filled or hollow candles, and labeled chart series in grayscale. MoMoney's original theme uses red and green accents.

Reference: MoMoney's `docs/agent/DECISIONS.md` ADR-010 through ADR-012 and `core/designsystem/chart/CandleChart.kt`.

## Earlier project examples

### WorkWith-Afridi

React portfolio. The desktop landing page pairs an editorial heading and action group with a modular set of profile cards. The mobile layout stacks the groups and keeps the main actions near the introduction.

![Portfolio landing page in desktop light appearance](../docs/images/portfolio-desktop-light.webp)

![Portfolio landing page on a narrow dark viewport](../docs/images/portfolio-phone-dark.webp)

Source: WorkWith-Afridi's public homepage captures at 1440 px and 390 px viewport widths. The examples show two theme and width combinations.

### PixiePicks

Storefront and Android experience. Neutral controls and navigation frame richer product photography. The category grid prioritizes comparable product tiles while the Android landing page leads with a single collection.

![PixiePicks desktop shop with a row of product cards](../docs/images/pixiepicks-shop-desktop.webp)

![PixiePicks Android storefront with a collection hero](../docs/images/pixiepicks-android-home.webp)

Source: the public PixiePicks shop route at 1440 px and the product repository's Android storefront capture in `docs/design-system/screenshots`.
