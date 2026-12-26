# Design QA

| Area | Verify |
| --- | --- |
| Workflow | Exercise the primary path and relevant loading, empty, error, offline, permission, pending and destructive states. Test retry, back, and focus return. |
| Theme | Inspect system default and explicit selections where implemented. Compare foreground against the actual underlying surface, including overlays and artwork. Check app-owned controls for leaked platform accents and check focus against the adjacent surface. |
| State recognition | Read status messages, selected controls, destructive actions, and chart directions without depending on color. Compare glyphs, labels, patterns and screen-reader states in both themes. |
| Accessibility | Check accessible names, reading order, keyboard or remote traversal, focus visibility, status announcements, and touch targets. Exercise web zoom or platform text scaling with long labels. |
| Layout | Start with the narrowest supported size and a representative wide size. Check safe areas, scrolling, sticky UI, overflow, data density and input modality. |
| Motion | Toggle reduced motion and exercise interruption. Confirm controls respond immediately and final state remains understandable. |
| Regression | Run targeted product tests and capture changed surfaces with viewport, theme, fixture and runtime. Record inaccessible environments and checks individually. |

`studio.py contrast` checks declared token pairs and status-background composites, including the project’s own source when selected. Token sources that declare `"palette": "grayscale"` also fail validation when any theme role contains a hue. `studio.py check PROJECT` flags project-documentation gaps and likely raw colors. Both complement runtime review. Start audits in advisory mode and enable `--strict` in CI once deliberate exceptions are recorded.
