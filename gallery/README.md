# ZORA in production projects

These captures document product adaptations. Each image reflects the project at capture time. Use the token source and project requirements for new implementation decisions.

## ARIA / StillWave

Flutter music app. The desktop layout keeps navigation, dense media groups, and playback controls available together. The phone capture uses fewer columns and touch-first navigation. The Obsidian and Ivory themes leave artwork as the strongest color on the screen.

![ARIA desktop home in dark appearance](../docs/images/aria-desktop-dark.webp)

![ARIA desktop home in light appearance](../docs/images/aria-desktop-light.webp)

![ARIA phone home with stacked media sections and bottom navigation](../docs/images/aria-phone-dark.webp)

Source: StillWave's Flutter UI review captures under `build/ui-review`. These are rendered fixtures.

## WorkWith-Afridi

React portfolio. The desktop landing page pairs an editorial heading and action group with a modular set of profile cards. The mobile layout stacks the groups and keeps the main actions near the introduction.

![Portfolio landing page in desktop light appearance](../docs/images/portfolio-desktop-light.webp)

![Portfolio landing page on a narrow dark viewport](../docs/images/portfolio-phone-dark.webp)

Source: WorkWith-Afridi's public homepage captures at 1440 px and 390 px viewport widths. The examples show two theme and width combinations.

## PixiePicks

Storefront and Android experience. Neutral controls and navigation frame richer product photography. The category grid prioritizes comparable product tiles while the Android landing page leads with a single collection.

![PixiePicks desktop shop with a row of product cards](../docs/images/pixiepicks-shop-desktop.webp)

![PixiePicks Android storefront with a collection hero](../docs/images/pixiepicks-android-home.webp)

Source: the public PixiePicks shop route at 1440 px and the product repository's Android storefront capture in `docs/design-system/screenshots`.
