# Effects that transform one picture into another

`kit/effects.js` (load it after `motion.js`). Each effect draws the change itself: for 0.2 to 0.5 s the two shots are made of
the same matter. Read this before using one; the arguments are documented above each function in the file.

## Which one

| What the story says | Effect | Length | Hits on |
|---|---|---|---|
| the picture loses its definition and comes back as something else: raw → finished, draft → product | `kCoarse` | 0.25-0.35 s | the middle (coarsest frame) |
| a click, a tap or a light changes everything around it | `kFront` from that point `[x, y]` | 0.4-0.6 s | the start |
| one thing opens and shows what it contained | `kSeam` | 0.3-0.4 s | the start |
| a list, several names or several looks in a row, one per beat | `kBands` | 0.35-0.5 s | the end (last band lands) |
| this word or object **becomes** that one | `kInk` (elements, not whole shots) | 0.4-0.5 s | the end (matter has settled) |
| the same word, seen at last | `kRack` | 0.15-0.2 s | the end |
| a lot of work, many examples, behind one word that holds | `kPass` | 0.7 s per image, one every 0.12 s | under a held line |
| contact: the press has an effect on the light around it | `kSpill` | 0.07 s up, 0.3 s down | the press |

Two plates (`a`, `b`): full-frame opaque siblings, `b` after `a` in the HTML, ground included. The effect owns their opacity,
filter and clip-path: no tween of yours touches those three on a plate. Animate what is inside.

```html
<div class="plate" id="p1">…</div><div class="plate" id="p2">…</div>   <!-- .plate { position:absolute; inset:0 } -->
```
```js
kSpill(tl, "#buy", 2.0);                                  // the button presses at 2.0
kFront(tl, "#p1", "#p2", 2.03, .5, { from: [960, 620] }); // and the next picture spreads from it
```

## Rules

- **One effect per phrase of music, and never the same one twice in a row.** Between two effects, plain cuts and camera moves.
- **The next shot is already alive when it is uncovered:** its own motion starts in the last third of the effect.
- `kSeam` and `kBands` work on copies of the plate: a `<video>` or a `<canvas>` inside shows empty. Use a still there, and start the
  video after the effect. `kCoarse` and `kFront` take video.
- `kInk` wants flat shapes: one line of text, a box with a background, filled SVG paths.
- A colour given to an effect comes from `kColor()`.
- Look at every frame of it with `python3 scripts/joins.py film.mp4 joins/ --plan SHOTS.md`.

`examples/effects/` shows the eight in 10 s. Ported from Cinetic (MIT, © 2026 Leonxlnx): keep `kit/effects.LICENSE.txt` next to
`effects.js` wherever you copy it.
