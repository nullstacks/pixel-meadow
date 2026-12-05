# Build and test the moving parts

## Wire the mascot into the page

### Take the example apart

Open [index.html](../assets/shell-bots/index.html) directly in a browser. All four companion files sit next to it. Copy the folder intact first so the relative paths work offline. Start the project’s normal development server when integrating it into an app.

| File | What to take into the project | First thing to inspect if it breaks |
| --- | --- | --- |
| [index.html](../assets/shell-bots/index.html) | The complete hero sprite inside the heading, or the complete crew and device stack inside the figure. The static drawings arrive in the HTML. | View the live DOM. A working mounted sprite contains a native button wrapped around an SVG. Before JavaScript loads it contains just the SVG. |
| [shell-bots.css](../assets/shell-bots/shell-bots.css) | Sprite dimensions, transparent button reset, visible focus ring and SVG transform origins. | A head that rotates about a distant point usually lost the body's fill-box origin. A flattened face at rest can indicate a global SVG or button style. |
| [shell-bots.js](../assets/shell-bots/shell-bots.js) | Component registration, independent blink clocks, gaze, greetings, input reactions, neighbor response and cleanup. Load once. | If every pose is still, inspect the script request and console, then check that all three SVG group selectors exist. |
| [sample-page.css](../assets/shell-bots/sample-page.css) | Optional examples of a peeking row, reserved earpiece, bounded disclosure and readable entrance state. | At 320 px open the menu and inspect both its edges. Inspect the crew again after changing the frame width. |
| [sample-page.js](../assets/shell-bots/sample-page.js) | Optional behaviors for this example’s disclosure and reveal. Copy the relevant binding with its matching markup. | With JavaScript off, the disclosure still opens natively and the feature card is visible. |

For example, if both bot files live under `/ui/shell-bots/` on the target website, include them in that site's HTML shell as follows. Adjust the base for subdirectory deployments. Keep the full inline sprite markup from the sample in the page or component.

```html
<link rel="stylesheet" href="/ui/shell-bots/shell-bots.css">
<script src="/ui/shell-bots/shell-bots.js" defer></script>
```

### Assemble the character

1. Open the [working shell family](../assets/shell-bots/index.html) locally. The bell compresses and jumps, the spiral retracts and holds, and the fan tips from side to side. Move the pointer across a face while its feet stay planted. Use these three as examples when inventing a family for another product.
2. Copy [shell-bots.js](../assets/shell-bots/shell-bots.js) and [shell-bots.css](../assets/shell-bots/shell-bots.css) into the project. Load the CSS and deferred script on the actual landing route. Copy one complete `<shell-sprite>…</shell-sprite>` from the example into the heading. Put the other species at the frame edge if the composition includes a crew. For a component framework, render the same inline SVG tree, load the script once on the client, and keep these nodes mounted across ordinary renders. The custom element registers itself and releases its listeners and timers when removed.
3. Replace the silhouette to suit the product. Keep the eye area of the body solid behind both eyes so moving the eyes never exposes holes. On the sample’s 20 × 20 grid, one gaze step is one SVG unit. Use a `data-body` group containing the silhouette **and** a `data-gaze` group. Put the `data-eyes` group inside gaze. Body motion, eye position and blink each control a different group. An exported SVG inside an `<img>` hides the eye groups from the host page. Inline the drawing for every sprite that should look back.
4. Assign each interactive species an identifying silhouette and a named reaction. Set its accessible name with `label`, its action with `species`, and its size with `--sprite-size`. A new species needs its own entry in the reaction table or renderer. Adjust amplitude to its anatomy. If a shell has an antenna, for example, let the antenna lag behind the head on recoil. Set the headline and scenery layout on the **host** element so movement inside the drawing preserves the text wrap. Put interactive sprites outside other buttons, links and `aria-hidden` scenery.
5. On a narrow phone keep the hero sprite reachable with a roughly 44 px target. Fine pointers drive gaze. A finger tap and keyboard Enter or Space trigger the same one-shot response. With reduced motion the sample gives a brief eye expression in place. Decorative marks in the header, prose or lists can remain still. Keep the native cursor. For the Dusk-specific shore arrow, neighbor glances, interaction with an FAQ and the complete reaction set, use the [recordings and timing reference](mascot-animation.md).

### Follow a single input through the drawing

The host owns size and baseline. The button owns focus, click and tap. Within the SVG, the body group owns the gesture. Inside the body, gaze owns translation and the eye group owns eyelid height. This arrangement allows a shell to blink while looking sideways during a hop.

![Four frames from each working reaction. The bell springs upward, the spiral stays tucked through the middle, and the fan leans in opposite directions.](views/shell-bot-gesture-frames.webp)

| Event in the sample | Element that changes | Frames and stopping point |
| --- | --- | --- |
| First hero entrance | Hero body | After 900 ms in view, compress then hop and settle over 820 ms. The greeting runs once per mount. |
| Pointer crosses the heading | Hero body | Tip once over 550 ms. Allow 2.6 s before another hover tip. Expressions on a deliberate poke can interrupt this gesture. |
| Mouse moves beside the face | Gaze group | Compare the pointer with the center of the button in viewport coordinates. Inside a 320 px radius, shift one SVG unit when horizontal distance exceeds 24 px or vertical distance exceeds 60 px. Ignore touch movement. Center after three seconds of inactivity or when the pointer leaves range. |
| Visible idle, full motion | Eye group | Each bot independently waits 4–8 s, then closes to 25% height and reopens over 170 ms. Blinks do not translate the body. |
| Activate bell, spiral or fan | Body group of that bot | Bell widens and compresses, jumps 14% of its own height, then lands in 820 ms. Spiral shrinks to 75% width and 62% height, holds low and unfolds in 720 ms. Fan rotates −16°, rebounds +8° and settles in 580 ms. These are three different sequences. |
| Activate one framed shell | Neighbor's gaze group | The shared `data-crew` wrapper receives the greeting. A visible companion within 260 px waits 120 ms plus 1.6 ms per pixel of distance, looks one cell toward the active shell for 900 ms, then centers. Its body stays planted. |
| Enable reduced motion | Eye group on activation | Cancel physical movement, return gaze to center, stop idle blink and skip automatic greetings. On activation squeeze the eyes to 45% height for 650 ms. The focus ring and static silhouette remain visible. |

### Add one original species

For a spiral shell of your own, duplicate the complete `species="tuck"` instance. Keep the button creation in the shared script. Draw the new silhouette on the 20 × 20 grid and move its two eye paths to opaque cells away from the edges. Change the duplicate's species attribute to `species="nod"` and give it a descriptive `label`. In the project's copy of `shell-bots.js`, insert these two lines immediately after the existing `const durations = …` declaration.

```js
reactions.nod = ["scale(1)", "scale(1.03,.85)", "scale(1,1.04)", "scale(1)"];
durations.nod = 460;
```

Activate the new shell next to the spiral. The nod dips and immediately rises. The spiral stays tucked for its middle frames. Check the difference at normal viewing size before choosing the final amplitude. If only the tint distinguishes them, revise either the silhouette or the pose until both read clearly.

### Check the shipped route

| Action | Observable result |
| --- | --- |
| Reload with the hero visible and wait two seconds. | The hero greets once and lands back on its baseline. Text and adjacent buttons stay put. |
| At the same height as the eyes, move 70 px left of the face, then 70 px right. | Both eyes switch sides inside the same silhouette. Move more than 320 px away and the eyes center. Inspect at enlarged scale when the change is only a few screen pixels. |
| Activate two different species, then repeat using Tab and Space. | Each species performs its identifiable motion and settles within about one second. Every activation is reachable with the keyboard and the focus indicator stays on the control. |
| Repeat on a touch viewport, then turn on reduced motion. | A tap works without a prior hover. With reduced motion the body stays planted and the face still acknowledges the tap. |
| Pause on a crew long enough for several blinks. | Each face has its own clock. Scenery and the phone frame remain still while the faces change. |

### Place the crew around a device frame

Anchor the crew to the device wrapper so both resize together. Choose a resting baseline that leaves both eyes visible. Clip the lower silhouette with a shallow lip if the characters peek over an edge. Reserve room above for the largest greeting pose. On a phone mockup, treat the camera cutout, earpiece and status text as occupied space. At 390 px, inspect a crop of each face at rest and during a blink. If a dark hardware pill covers the expression, move the group up or place the two nearest bots on either side of it. Raising the entire crew above the hardware can cover the product screenshot. Test tapping each visible face on the finished composition.

Run the [browser smoke test](../scripts/check-shell-bots.py) from the skill directory with `python scripts/check-shell-bots.py`. To test an integrated page with all three sample species, append its URL, for example `python scripts/check-shell-bots.py http://localhost:3000/`. It checks visible eye position, distinguishable poses, recovery, keyboard activation and touch with reduced motion. It uses Python Playwright and Chromium when available. The table above gives the same inspection path in any browser. Run it on the page the user will receive, including after a client-side navigation if that is how the page is reached. A passing sample checks the starter itself.

## Fit an anchored menu on a narrow phone

At 320 CSS px a centered button can leave less space on its right than the menu needs. A popup whose width is 312 px and whose left edge is 32 px ends at 344 px. A viewport-based maximum width alone still permits this overflow.

- Remove a closed popup from layout with `hidden` or native popover behavior. On a custom popup, ensure open-state CSS respects the hidden attribute. Keep the trigger’s expanded state in sync.
- For an open popup, measure its width and clamp its **viewport** left coordinate between the two page gutters. For an 8 px gutter use `width = min(preferredWidth, viewportWidth - 16)` and `left = max(8, min(triggerLeft, viewportWidth - 8 - width))`. Apply this value to a viewport-positioned popup. For a positioned ancestor, convert it into that ancestor’s coordinate system. Reposition on resize or scroll while open. A simpler mobile layout can reserve the same two gutters on a containing block spanning the viewport.
- At 320 px, check both closed and open states. Confirm `document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1`. While open, measure the popup’s own left and right edges and tab through the last link. Escape closes it and returns focus to the trigger. Global horizontal clipping can conceal controls that still extend past the edge.

## Keep essential sections readable when scripts fail

Render the article, setup instructions, and security copy at full opacity in the base stylesheet. Add a short entrance animation when an observer sees the element. If the observer or script never runs, readable content is already on screen. For reduced motion, skip the entrance. Example:

```css
.feature { opacity: 1; }
@media (prefers-reduced-motion: no-preference) {
  .feature.entering { animation: feature-enter 260ms ease-out both; }
  @keyframes feature-enter {
    from { opacity: .75; transform: translateY(6px); }
    to { opacity: 1; transform: none; }
  }
}
```

In browser settings disable JavaScript, reload and scroll through each text section. Confirm the copy is painted and the primary action has a real destination. Re-enable JavaScript and recheck the same route with reduced motion. These two checks exercise different failure modes.
