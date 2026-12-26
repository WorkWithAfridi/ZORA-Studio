# Platform mappings

Generate the relevant representation with the [setup guide](setup.md). These outputs are token definitions. Integrate them through the application's existing theme and component primitives.

| Stack | Generated file | Integration |
| --- | --- | --- |
| Web | `studio.css` | Import once. Consume `--color-canvas`, `--color-text`, `--space-4`, `--radius-control` and other roles from shared styles. Set root `data-theme="light"` or `"dark"` for explicit preference and remove it for system mode. Use rem-based type variables, native labels and `:focus-visible`. Motion that uses the duration variables respects reduced motion. |
| Tailwind v4 | `studio.tailwind.css` | Import after Tailwind. Use semantic utilities such as `bg-canvas text-text-secondary rounded-card`. The explicit dark variant uses `data-theme="dark"`. Semantic color utilities also follow the system preference. |
| Flutter | `studio_tokens.dart` | Map the palette to `ThemeData` / `ColorScheme`, place supplemental roles in a `ThemeExtension`, and adapt the type scale into `TextTheme`. Register licensed fonts in `pubspec.yaml`. Use system text scaling and `MediaQuery.disableAnimationsOf(context)` in animated primitives. |
| Compose / KMP | `StudioTokens.kt` | Map colors and shapes into Material 3 and provide custom roles through composition locals. Bundle the licensed font resources and apply the scale in sp. Respect platform animation preferences in app-defined transitions. |
| SwiftUI on iOS or macOS | `StudioTokens.swift` | Use dynamic semantic colors and font roles with Dynamic Type relative styles. Use the system accessibility reduce-motion environment for custom animations and test keyboard focus on macOS. |
| Design tools and other stacks | `tokens.dtcg.json` or `tokens.json` | Map the two theme groups and shared roles into the destination. Check the importing tool's supported token format and verify units, aliases, alpha and type scale after import. |

For all targets keep semantic role names stable, preserve font license notices, and document additional roles in the project decision log. Generate from the canonical product JSON whenever values change.

Interchange specification: [DTCG Format Module 2025.10](https://www.designtokens.org/tr/2025.10/format/).
