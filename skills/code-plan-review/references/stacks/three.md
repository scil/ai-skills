# Binding: three.js

How the tree's nodes show up in a three.js scene. If `package.json` lists `three`, load this file. Checked against three.js 0.187. The node is the tree's. This file only says what it looks like here.

Each entry: **shows up as** · **look for** · **fix**.

## D · Development

**D2.1: a visual fix checked against a property the renderer does not use.**

- *Shows up as:* a flicker or a dark patch on a flat layer. The fix sets every normal to point up. The check counts normals that do not point up, finds none, and the fix is reported done. But the material is `side: THREE.DoubleSide`. For a triangle seen from its back, three.js turns the normal around (by `gl_FrontFacing`). A triangle that faces down therefore still shades dark. A strip built from a polyline with shared corners folds over itself at a sharp bend, and its folded triangles face down. They overlap a joint or another part at the same height, and the two fight for the same pixels (z-fighting). Rotating the view makes it worse.
- *Look for:* flat ground layers (roads, paths, lots) with `DoubleSide`. Strips with shared corners built from polylines. Two parts at one height whose shading can differ. A check of the `normal` attribute only.
- *Fix:* check what the shader uses: the triangle's facing (the sign of the cross product of two edges), the `normal` attribute, and the material's `side`. Build each segment as its own rectangle, with every triangle facing up, and fill bends with round joints. Give each flat layer its own height. Before you report a visual fix, look at the place the person showed while the view moves.

## P · Process

**P4.1: a frame budget spent on layout reads.**

- *Shows up as:* HTML parts (markers, a card, labels) follow 3D points. Each frame, the code projects a point and then reads a size from the DOM for each part. A read after a style write forces the browser to do layout again. The cost grows with the number of parts, and it does not show in a small scene.
- *Look for:* `getBoundingClientRect()`, `offsetWidth` or `offsetHeight` inside the animation loop, or inside a function that the loop calls for each marker. A style write between two such reads.
- *Fix:* measure the canvas at most one time for each frame, and measure a card after a redraw or a window resize only. Move parts with `transform`, not with `top` and `left`. Before you report the cost, measure it in a tab in front, because a background tab pauses its frames.
