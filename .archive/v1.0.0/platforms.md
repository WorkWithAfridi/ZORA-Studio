# Platform adapters
Map the same semantic design roles into native UI systems; do not force pixel-identical interfaces across platforms.

- **Flutter:** ThemeData/ColorScheme, TextTheme, ThemeExtension for Studio-specific spacing/radii/motion, bundled licensed fonts in pubspec, shared components. Adapt to Material/Cupertino conventions and MediaQuery text scale/disableAnimations. Don't add a second design system or replace existing state management. Support width-adaptive layouts, focus traversal and keyboard/TV where relevant.
- **Kotlin/Compose/KMP:** keep domain and data logic in shared modules according to the project; use native Material 3 color/typography/shape schemes and composition locals for custom tokens. Bundle Manrope/Inter resources and font weights. Compose transitions use native APIs and system accessibility animation settings. Native Android UI should stay native where mandated; shared UI only when chosen explicitly.
- **SwiftUI/iOS/macOS:** use semantic Color assets, dynamic custom fonts with text styles, system appearance, accessible buttons/controls, dynamic type, reduceMotion environment, native navigation and macOS keyboard/menus. Don't hardcode fixed heights that clip accessibility sizes.
- **Web/React:** CSS custom properties and semantic theme provider; Tailwind/shadcn adapters when already used. Use responsive layouts, accessible native HTML, focus-visible, prefers-reduced-motion, theme setting with system default, optimized self-hosted fonts with fallback. Use a shared component library across public pages and admin; not a gratuitous new dependency.
- **Other stacks:** map semantic roles to existing native equivalents. Keep font assets/licensing, fallback, accessibility and component states documented.

Use tokens.json as the baseline; choose framework-specific representations that remain semantically equivalent. Preserve product-specific shapes, navigation and interaction conventions where they contribute to usability.
