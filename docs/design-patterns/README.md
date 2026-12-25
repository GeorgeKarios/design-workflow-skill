# Design patterns to reuse

Styles and movements George liked and asked to keep for other pages of the site. Each entry says what it is, its real
values and where the code lives. The code wins if a value here is out of date: fix this file in the same change.

## Phone cards, with the slide-up (22 Dec 2026)

Saved at the owner's request: "save the style and the animation type". First used on `/projects/` for RouteTrip and eFood, in
both designs. The original composite screenshot is excluded because it contains activity imagery.

**Use it for** an app or anything else that lives on a phone, when the picture should catch the eye before the words. Real
screens only, never invented ones. One or two cards on a page; it stops being special if everything has it.

### The look

- Three real screens in phone frames. The middle one is in front and larger; its two neighbours stand behind it, lower, and are
  cropped by the card's sides. All three run off the bottom edge of the picture.
- Behind them, something quiet: a plain dark colour (eFood, `#2b2620`) or the project's own picture dimmed to 62%
  (RouteTrip's map, `.pj-ground`).
- The picture takes most of the card. Name and button above it, one sentence and the links below.

| | Phone | Desktop (860 px and wider) |
|---|---|---|
| Picture height (`--shut`) | `clamp(300px, 100svh - 272px, 392px)` | `clamp(400px, 100svh - 300px, 560px)` |
| Middle phone's width (`--phone`) | 206 px | 290 px |
| Side phones' width | 83.4% of the middle one | the same |
| Side phones' distance from the centre (`--apart`) | 122 px | 186 px |
| Middle phone's top (`--top`): eFood, RouteTrip | 26, 58 px | 36, 92 px |
| How much lower the side ones start (`--drop`): eFood, RouteTrip | 48, 60 px | 68, 84 px |
| Frame, outer corner, screen corner | 5, 32, 27 px | 7, 44, 37 px |

RouteTrip starts lower because its screens are shorter (780 × 1308, eFood's are 390 × 846): they still have to reach the bottom
edge. On a phone held sideways (560 px high or less) the picture is 180 px.

Frame colour `#0c0c0e`; shadow `0 0 0 1px rgb(255 255 255 / .22), 0 14px 34px rgb(0 0 0 / .45)`: a thin light edge, so a dark
phone still stands off a dark ground.

### The movement

Each phone rises 150 px into place and fades in, once.

- **Values:** 0.65 s on `--out` (`cubic-bezier(.16, 1, .3, 1)`), fully visible by 40% of the way. The middle phone goes first, the
  side ones 90 ms later. Only `transform` and `opacity` move.
- **When:** as the page opens, or when the reader reaches the card (30% of the picture on the screen) if it starts below the
  screen. On a visit's first page it waits until the loader has mostly lifted (`--after-loader` × 1.35, 1.75 s).
- **Never:** with reduced motion, or again after a language switch. The phones are then simply in place. Without JavaScript they
  still show.
- It is a CSS animation with a small script, not scroll-driven CSS, which Safari doesn't run.

**Also used** by the home page's (A) Who I am deck (22 Dec): the front card first, the others 90 ms later.

### Standalone extracted code

| File | Purpose |
| --- | --- |
| [phone-cards.html](phone-cards.html) | Three-phone HTML template; supply your own real screenshots |
| [phone-cards.css](phone-cards.css) | Original frame, sizing, stacking and rise animation values, with local CSS defaults |
| [phone-cards.mjs](phone-cards.mjs) | Original visibility observer adapted without app imports, plus reduced-motion and repeat-entry guards |
| [phone-cards.test.mjs](phone-cards.test.mjs) | Standalone regression tests for visibility, reduced motion and repeat entry |

The snippets are adapted from the site's phone-markup, page-styles, project-controller and arrival-controller code. The regression checks preserve the behaviours checked by the original unit and browser tests. Unrelated app markup, imports, assets and screenshots are omitted.

### To use it on another page

1. The frames work anywhere: put a `.pj-phones` with three `.pj-phone` inside a box that has a height, `position: relative` and
   `overflow: hidden`. Set `--top` and `--drop` so all three phones reach the bottom edge.
2. Use `initSlideUp(grid, options)` from [phone-cards.mjs](phone-cards.mjs), passing the container. `holdPhones` keeps the original visibility-observer behaviour without importing the app.
3. Keep `isolation: isolate` on `.pj-phones`. Without it the middle phone sits on top of whatever opens over the picture.
4. Keep `decoding="sync"` on the screens, or a phone can slide up black. Describe the middle screen in its `alt` and leave the
   side ones empty.
5. Check 320 px wide, Greek, light mode, reduced motion and a real iPhone.

## Use and verify the excerpt

The HTML is an inert template, not a screenshot demo. Populate the three image elements with real screenshots you have permission to publish, keeping the middle screenshot descriptive and the side screenshots decorative. No original project images are included.

Load `phone-cards.css`, use the template’s structure and call `initSlideUp` once for the resulting grid. For the RouteTrip height variant add `pj-stage-routetrip`; the default variant uses the original eFood geometry. Set `--after-loader` only if the host page actually has a loader. Pass `swapped: true` when a language change should preserve the settled state. Use an AbortSignal when the host page is removed.

```sh
node --test docs/design-patterns/phone-cards.test.mjs
```

This owner-authored pattern and its standalone adaptations use the repository’s MIT licence. The exact geometric and animation values are retained. The standalone wrapper, local CSS defaults, import removal and tests are adaptations for this distribution.
