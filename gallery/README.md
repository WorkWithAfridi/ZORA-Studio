# ZORA in production projects

These captures document product adaptations. Use the [ZORA design system](../references/design-system.md) for the current grayscale palette. The captured apps may have older tokens or their own product styling.

## ARIA / StillWave

ARIA is the main ZORA showcase. Its Flutter app uses an Obsidian dark theme, an Ivory light theme, and a monochrome shell that lets cover art carry the color. ZORA takes the hierarchy and behavior as reference and uses equal-channel gray.

[Playback](#playback-and-queue) · [Library and search](#library-and-search) · [Settings and equalizer](#settings-and-equalizer) · [Offline recovery](#offline-recovery) · [Home and artwork](#home-and-artwork)

### Playback and queue

Compare the same track across both desktop appearances. The play button inverts with the theme and keeps its size and central position. The phone layout keeps the cover, waveform, and transport controls in the same reading order. The queue gives the current track its own surface above the upcoming tracks.

| Desktop dark | Desktop light |
| --- | --- |
| ![Dark desktop player with cover artwork, waveform, and a white play button](../docs/images/aria-playing-desktop-dark.webp) | ![Light desktop player with the same track, waveform, and a black play button](../docs/images/aria-playing-desktop-light.webp) |

| Phone player | Desktop queue |
| --- | --- |
| ![390 px player with cover art above the waveform and playback controls](../docs/images/aria-playing-phone-dark.webp) | ![Queue with the current track, shuffle and save actions, and upcoming tracks](../docs/images/aria-queue-desktop-dark.webp) |

### Library and search

The desktop library puts navigation in a side rail and spreads collections across a wider grid. On phones, navigation moves to the bottom and the mini player remains visible above it. Search uses a field, category filters, and named sections in both layouts.

| Desktop library | Phone library |
| --- | --- |
| ![Light desktop library with a navigation rail, filter chips, and modular collections](../docs/images/aria-library-desktop-light.webp) | ![Light 390 px library with category chips, a mini player, and bottom navigation](../docs/images/aria-library-phone-light.webp) |

| Desktop search | Phone search results |
| --- | --- |
| ![Dark desktop search with category filters, artists, and recently played tracks](../docs/images/aria-search-desktop-dark.webp) | ![Light 390 px search showing matching tracks above a persistent mini player](../docs/images/aria-search-results-phone-light.webp) |

### Settings and equalizer

Settings use labeled groups and switches whose position communicates state. The equalizer gives the frequency plot, presets, and band sliders separate visual groups.

| Settings dark | Settings light |
| --- | --- |
| ![Desktop settings in Obsidian with paper switches and grouped rows](../docs/images/aria-settings-dark.webp) | ![Desktop settings in Ivory with ink switches and grouped rows](../docs/images/aria-settings-light.webp) |

![Dark desktop equalizer with a frequency plot, preset chips, and band sliders](../docs/images/aria-equalizer-desktop-dark.webp)

### Offline recovery

The system status view names the connection problem, tells listeners their saved library is still available, and offers both Retry and Open offline library.

![ARIA offline status with a retry button and an offline library action](../docs/images/aria-no-internet-desktop-dark.webp)

### Home and artwork

The home screens show how the desktop grid and phone feed present the same media categories while artwork retains its own palette.

| Desktop dark | Desktop light |
| --- | --- |
| ![ARIA desktop home in dark appearance with media shelves and persistent playback](../docs/images/aria-desktop-dark.webp) | ![ARIA desktop home in light appearance with media shelves and persistent playback](../docs/images/aria-desktop-light.webp) |

![ARIA phone home with stacked media sections and bottom navigation](../docs/images/aria-phone-dark.webp)

Source: StillWave's Flutter review fixtures under `build/ui-review`. The added desktop captures are 1440 × 900 and the added phone captures are 390 × 844. Screenshots show representative states from the fixture runs.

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
