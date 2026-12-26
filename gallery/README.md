# ZORA in action

ARIA and WorkWith-Afridi show ZORA in two settings. The former is a media app with continuous playback and dense settings. The latter is a public portfolio with an editorial hierarchy and a browsable work archive. The [component close-ups](components.md) compare actions, filters, switches, navigation, and recovery across the two projects.

[ARIA](#aria--stillwave) · [WorkWith-Afridi](#workwith-afridi--portfolio) · [Component close-ups](components.md) · [MoMoney notes](#momoney)

Use the [ZORA design system](../references/design-system.md) for current token values. The examples retain each product's appearance at the time of capture.

## ARIA / StillWave

ARIA’s Flutter app uses an Obsidian dark theme, an Ivory light theme, and a monochrome shell that lets cover art carry the color. ZORA takes the hierarchy and behavior as reference and uses equal-channel gray.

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

## WorkWith-Afridi / Portfolio

The React portfolio shows the editorial side of ZORA. On the home page, a large greeting leads into a short professional introduction and two different actions. A modular grid balances the portrait with metrics and supporting content. The light and dark versions retain that hierarchy.

| Home · desktop light | Home · desktop dark |
| --- | --- |
| ![Light portfolio homepage with an editorial introduction, two actions, and profile modules](../docs/images/portfolio-desktop-light.webp) | ![Dark portfolio homepage with the same editorial and modular layout](../docs/images/portfolio-desktop-dark.webp) |

### Home on a phone

The introduction and calls to action come first on the phone. The portrait and supporting modules follow in the reading order. Stacked buttons keep the labels and hierarchy legible at the narrower width.

| Home · phone light | Home · phone dark |
| --- | --- |
| ![Light phone landing page with stacked primary and secondary actions](../docs/images/portfolio-phone-light.webp) | ![Dark phone landing page with stacked actions and the profile below](../docs/images/portfolio-phone-dark.webp) |

### Project archive

On desktop, project category filters wrap beneath the page introduction, and work imagery occupies a wide frame. On phones, the smaller viewport brings one project card into focus at a time. The captured project imagery is part of the content. The surrounding navigation, filters, and card framing keep their own visual roles.

| Archive · desktop light | Archive · desktop dark |
| --- | --- |
| ![Light portfolio project archive with categories above the featured project](../docs/images/portfolio-projects-desktop-light.webp) | ![Dark portfolio project archive with wrapped filters and a large media frame](../docs/images/portfolio-projects-desktop-dark.webp) |

| Archive · phone light | Archive · phone dark |
| --- | --- |
| ![Light phone archive with the selected filter, project media, and card title](../docs/images/portfolio-projects-phone-light.webp) | ![Dark phone archive with the same project presented in a narrow column](../docs/images/portfolio-projects-phone-dark.webp) |

Source: public home and projects captures of WorkWith-Afridi, rendered at 1440 px and 390 px viewport widths. The portfolio has its own product palette and uses colored artwork and technology marks.

## MoMoney

The native Compose trading app uses ink and paper actions, Manrope/Inter with tabular numerals, and modular market surfaces. Its interactive OHLCV candles keep pan, zoom, and crosshair readouts. ZORA keeps that behavior and uses signed values, filled or hollow candles, and labeled chart series in grayscale. MoMoney's original theme uses red and green accents.

Reference: MoMoney's `docs/agent/DECISIONS.md` ADR-010 through ADR-012 and `core/designsystem/chart/CandleChart.kt`.

## Earlier project example · PixiePicks

Storefront and Android experience. Neutral controls and navigation frame richer product photography. The category grid prioritizes comparable product tiles while the Android landing page leads with a single collection.

![PixiePicks desktop shop with a row of product cards](../docs/images/pixiepicks-shop-desktop.webp)

![PixiePicks Android storefront with a collection hero](../docs/images/pixiepicks-android-home.webp)

Source: the public PixiePicks shop route at 1440 px and the product repository's Android storefront capture in `docs/design-system/screenshots`.
