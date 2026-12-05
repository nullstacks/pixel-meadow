# Artwork, motion and input

## The visual vocabulary

**Brand mark.** The square icon shows Kit against a sunrise and grass. Keep the rounded-square silhouette, its original proportions and a clear field around it. The alternate lockup uses white Kit with dark eyes on ink. The violet Kit in the hero is an inline character, a separate use from the brand mark. For Dusk assets and the character roster, use the [public brand guide](https://dusk.bot/brand).

For the four bots in the hero and demo, all twenty species, and the closing-scene pointer effects, see [bot animation and cursor behavior](mascot-animation.md).

**Characters.** Each mascot reads from its silhouette and two tall eyes. Make the outline in square, axis-aligned steps, fill it with one solid color and cut the eyes into that mass. Reactions come from the eyes, a hop, a squish, a tilt or a blink. The hero’s inline sprite occupies .8em square and drops .11em below the baseline. Give decorative sprites a fixed layout box so their reactions have somewhere to go.

The twelve published character colors are grouped below. The page’s action blue and the bot’s blue are distinct.

| Blue to violet | Warm | Green |
| --- | --- | --- |
| Blue #286EF9, sky #04A2ED | Pink #F12B93, coral #F75E51 | Lime #7AC70F |
| Cyan #1CB7D8, violet #894EF0 | Tangerine #FB7C01 | Mint #26CB96 |
| Indigo #4744E2 | Sun #E5A915 | Emerald #10A760 |

The brand collection contains Kit, Pip, Hop, Bruin, Boo, Mochi, Loaf, Cheep, Ribbit, Goo, Puff, Sprout, Drip, Hearty, Starry, Hoot, Boxo, Egg, Wisp and Tofu. The hero uses Kit. A brand specimen and the working app may show different colors for the same silhouette.

**Objects.** Treat the notebook, computer and telephone as freestanding illustrated objects. Preserve their silhouettes and transparent surrounding space. The two inline stickers tilt in different directions. The handset is larger and sits beside its own text. Product logos retain their native silhouettes within the provider chips and integration tiles.

**Landscapes.** Make the horizon, foreground and sky legible at the final crop. Use broad bands of bright color, stepped contours and clustered pixel highlights. Keep the backdrop free of UI, text and characters so overlay positions can change with the viewport. For a direct visual comparison, inspect the [full desktop page](views/homepage-desktop.webp).

| Scene | Anchor and layering |
| --- | --- |
| Hero meadow | Crop bottom center. Let enough sky appear around the app to read as a scene. Put peeking bots behind the title bar but above the background. |
| Sailboat poster | Put the white jobs panel high in the scene, then leave a generous exposed foreground for water and sails. |
| Hosting and plan cards | Use different crops for local, cloud and server choices. Put the mini app panel over the lower corner. The pricing panoramas crop inside rounded rectangles and the sleeping cat is a separate layer. |
| Masked word | Clip a meadow into the stepped word shape. Keep the horizon away from the middle of a glyph stroke so the letters remain readable. |
| Terrace divider | A repeatable scattered-pixel mask along both edges feathers the scene into white using hard square fragments. Pin each sprite’s feet to its terrace. Keep the labels live and anchored to the same coordinate system. |
| Devices | The laptop deck, monitor stand and app contents sit above the meadow. Scale the device and its internal details together. Keep platform pills independently tappable. |
| Coast | Separate the sky gradient, bottom-anchored shore, floating sprites, foam and copy. Keep white text in the clear deeper-blue region. The foreground stays visible as height changes. |

## Motion and control states

| Trigger | Response and timing |
| --- | --- |
| Initial load and scroll entry | The shared kit uses a 24 px rise and opacity for reveals, with a .42 s/.06-bounce load spring and .55 s/.08-bounce reveal spring. Group stagger defaults to 70 ms. Image wipes use a .7 s zero-bounce spring. Only arm hidden states after the enhancement is ready. |
| Hover, press, release | Pointer-only hover changes capsule tone and underlines, lifts the app tiles 6 px or nudges an inline arrow 3 px. Compact action presses scale to .96–.97. The UI spring is 550 ms with mild overshoot. Use these for discrete state changes, keeping long-form text stationary. |
| Menu | Burger outer lines rotate ±45°, center line fades and scales inward. The white dropdown enters from −6 px at .97 scale over 180 ms. Escape returns focus to the summary. Outside pointer-down or a change to wider navigation dismisses it. |
| Drag sticker | On a fine pointer capture the press, translate with the pointer, rotate by horizontal delta/12 clamped to ±18° and scale to 1.1. Release or cancel restores the rest transform over .6 s with a slight overshoot. |
| Memory note | A first-visibility type-in uses 42 ms per character and yields if the user focuses the field. The complete note is present with reduced motion. |
| Billing switch | Animate a clipped white capsule to the active button. Use a .5 s price spring with .15 bounce and integer display. Resize recalculates the selected capsule geometry. Under reduced motion set the final number immediately. |
| Model tape | The homepage sets the marquee speed to 54 px/s. Pause when requested and keep a wrapping static model list when motion is disabled. |
| FAQ | Use a named native details group for single-open behavior. Rotate the plus 45° over .16 s. Tint the summary within its own rounded bounds on press. Keep the answer in the disclosure’s reading order. |
| Decorative feedback | The handset rings in .28 s cycles. The pricing cat’s three sleep marks stagger by 1.2 s on a 3.6 s loop. Closing swimmers bob in stepped 2.8 s alternations. Near the closing download a dashed curved arrow eases toward the action on fine pointers, then fades at the button. |
| Reduced motion and touch | Show complete content immediately and remove home transitions, drifting clouds and floating sleep marks. Preserve the working menu, switches, editing and billing selection. On touch enlarge the tap area around short visible controls and omit mouse-following decorations. |

## Verification by input method

- **Keyboard.** Tab from the skip link through navigation and the split download trigger. Open and dismiss the menu with the keyboard, then check focus returns to its opener. Operate the billing segments, note editor, FAQ and docs search. Focus on a pale surface should visibly deepen its tint. A focused dark primary action lightens.
- **Touch.** Compare a 390 px viewport with a real phone user agent if verifying download behavior. On touch, compare the visual switch height with its larger hit area. Try a long package label, a narrow fare row and the wrapping platform actions.
- **Motion.** Toggle reduced motion before loading. The hero, complete memory note, model list and actions should still be readable. Check the closing scene and price switch in their resting states.
- **Responsive.** Test the site header at 640 px, feature and price grids at 980 px, setup at 1000 and 600 px, docs at 1180 and 820 px, and the workspace at a 760 px **container**. At or below 380 px check small figure heads and fare labels for collisions.

Timing and conditional behavior come from the [motion tokens](archive/sources/motion-kit-v2-314fbd6c4be8.css), [homepage controls](archive/sources/home-b0fab569c8e3.js) and [shared navigation](archive/sources/site-f7ed5a1f2e58.js).
