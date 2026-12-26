# ZORA Design Skill — Signature Design System
Version 2.0.0 · 2026-12-26

## Identity
ZORA is the default visual language for Afridi's future personal products, derived from the latest MoMoney Studio and portfolio modernization direction. Quiet confidence, precise typography, warm-neutral canvas, expressive content, modern modular composition, restrained color, and purposeful motion. It is a foundation rather than a one-size-fits-all skin: adapt the accent and density to each domain. Preserve established branding unless migration is explicitly requested.

## Typography
- **Manrope**: display, headings, prominent balances, key metrics, editorial titles. Use 600–800 for hierarchy; avoid overuse of ultra-bold.
- **Inter**: body, descriptions, labels, buttons, navigation, tables, forms, financial figures and system messages. Use 400–600 with 700 for emphasis. Use tabular lining numerals when supported for financial/comparable data; balance headings may use Manrope if numerals align.
- **Optional role**: IBM Plex Mono (code/technical identifiers only); Newsreader (explicit editorial variant only). Neither replaces the default pairing.
- Prefer bundled licensed font files for mobile/desktop and optimized self-hosted assets on web; retain license notices. Do not assume fonts are installed or download at runtime. Document fallback (native sans-serif, Noto Sans Bengali or supported script-appropriate face). Respect Dynamic Type/font scaling and line reflow.
- Default type scale (logical units, adapt to platform): display 48/56, H1 36/44, H2 28/36, H3 22/30, title 18/26, body 16/24, secondary 14/20, label 12/16. Avoid shrinking text to fit; mobile display may use 32/40, desktop hero up to 64/72. Preserve relative hierarchy.

## Color and theme
Use semantic roles from the baseline or project token source. Define raw values in the theme layer. Base canvas #F3F4F2 (light), #101110 (dark); surface #FFFFFF / #1C1E1C; ink #161616 / #F2F4F1. Primary controls use ink/inverse; finance carries MoMoney's positive #55C878 / #70D991 and negative #E66C65 / #F08A82 as visualization fills only when contrasted adequately. Use status `*Text` roles for readable text, `*Fill` for graphics, and `*Soft` for tinted backgrounds. Measure contrast after compositing translucent overlays. Use `borderStrong` where a boundary conveys information and `borderSubtle` for decorative separators. Distinguish states via labels, icons, shapes or patterns in addition to color. Dark mode is a separately designed theme, not inversion.
- Base brand accent: neutral ink. Domain accent is an override, not mandatory everywhere. Finance: gain/loss; portfolio: forest accent when desired; music: monochrome/artwork-led accents; business/admin: functional restrained accents.
- Existing palette and product identity win if the user does not request migration; preserve the ZORA typography and structure where compatible.
- No decorative rainbow gradients, excessive glass, or shadows. Gradients may communicate content (e.g. chart fills, artwork) with adequate contrast.

## Geometry and composition
Use 4-unit rhythm, 8/12/16/24/32/48/64 as common spacing; web sections 80–120 when space allows. Start with 16–24 mobile insets; responsive grids (4/8/12 columns where useful), max content width ~1280 on broad marketing pages. Establish page hierarchy with natural spacing, structured grids, dividers and negative space. Align comparable data and labels; allow long text and localization. Card radius 16, compact 8–12, modal 24, pills fully round. Use rectangular/smaller-radius panels for dense tables or editorial content. Do not put every element in a card, nest needless containers, or make every control a pill.
Elevation: flat canvas and surface first, fine separators where needed, subtle shadow only for popovers/overlays. Keep visual focus on content.

## Density

- **Comfortable** is the default for touch. Aim for 48-unit hit areas and allow additional height for scaling and localization.
- **Compact** fits pointer-first desktop views with 32-unit controls and 40-unit rows. Confirm reliable keyboard navigation and apply the comfortable target size when touch is primary.
- **Operational** supports staff workflows with 40-unit controls and 44-unit rows. Maintain scan alignment, visible action names where needed and adequate separation for destructive actions.

## Components and behavior
- Buttons: monochrome primary, quiet/outlined secondary, destructive semantic variant; icon-only buttons have accessible names. Loading state preserves width; disabled reason visible when needed.
- Fields: label, leading/trailing affordances only where useful, clear error/helper text; focus and invalid states, correct input type. Do not rely on placeholder as label.
- Cards/metrics: meaningful title, value and context, optional small trend; use tabular numbers. Use flat lists or tables for dense repeating content.
- Navigation: consistent labels and active state, adaptive bottom navigation/rail/sidebar or top nav based on platform and task; correct back behavior. Avoid hidden critical destinations.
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
Maintain one canonical semantic token source and stack-native adapter; theme primitives must be reused. No raw colors/type in feature code unless documented exception. Choose meaningful patterns and native controls rather than visual clones across platforms. Version token and component contract changes; document project-specific overrides in the design decision log. Every screen spec should define states, responsiveness, accessibility, motion and data contracts. Preserve behavior, architecture, public routes and API contracts during redesign unless explicitly authorized.
