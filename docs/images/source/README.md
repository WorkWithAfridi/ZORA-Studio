# Showcase board sources

The twenty PNG boards in `docs/images` are rendered from the HTML in this folder. Each board renders in the light and dark themes.

| File | Purpose |
| --- | --- |
| `showcase.css` | Theme values copied from `tokens/tokens.json`, plus shared card, control, and type styles |
| `showcase.js` | Theme selection, the line icon set, swatch labels read from the theme, and schematic chart and waveform data |
| `foundations.html` … `soft.html` | One board per file. `soft.html`, `daily.html`, `connect.html` and `travel.html` show soft modular components for different kinds of apps |
| `render.py` | Renders every board, or the boards you name, with headless Chrome |

From the repository root:

```sh
python docs/images/source/render.py              # all boards, both themes
python docs/images/source/render.py finance      # one board
```

Boards render at 1200 × 900 CSS pixels with a 2× device scale (2400 × 1800 PNG). Fonts load from Google Fonts, so rendering needs a network connection. Set `CHROME` if the browser is not in the default macOS location.

When a theme value changes in `tokens/tokens.json`, update the matching variable in `showcase.css` and re-render. Names, figures, products, and artwork on the boards are illustrative.
