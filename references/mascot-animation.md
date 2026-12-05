# Bot animation and cursor behavior

For a new brand, start with the [working three-species shell example](../assets/shell-bots/index.html) and [integration recipe](build-and-test.md). The sample implements gaze, blink, greeting and a different activation for each species. Use the measurements below when matching Dusk’s original characters.

[Watch Kit greet and react to hover](views/mascot-kit.webp) · [Watch the window trio react to a poke](views/mascot-peek.webp). These short loops sample the live renderer. The Kit clip replays its greeting before moving the pointer onto the headline. On the page the greeting plays once.

## Draw and place the four characters

| Where | Character | Silhouette and open eyes | Placement |
| --- | --- | --- | --- |
| In the headline | Kit, violet #894EF0 | Broad head with two triangular ears and a stepped dip between them. Two white eyes, each 2 × 3 design cells with 4 cells between. | Inline square of .8em, lowered .11em with .02em horizontal margins. At a 106 px headline the box is about 85 px. Keep its footprint fixed during the leap. |
| Left above the demo | Pip, blue #286EF9 | Rounded dome on a 16-cell grid. Its 2 × 4 eyes are the tallest of this group. | First in the peeking row. The window masks the lower part of the dome. |
| Middle above the demo | Boxo, tangerine #FB7C01 | Squared body with a short stem and antenna tip. Two 2 × 3 eyes, 4 cells apart. The tip can settle independently after a jolt. | Keep the antenna above the window edge even at rest. |
| Right above the demo | Starry, emerald #10A760 | Five-point silhouette on a 20-cell grid. Two slim 1 × 3 eyes with 2 cells between. | Place its top point above the bar and let the lower points fall behind it. |

Use the character colors assigned by the scene. Render a solid body path and a separate white eye path on the same grid. Snap each new pose to cells and preserve hard pixel edges. Let the character draw outside its own SVG during a hop. Leave the scenery behind the actors and the opaque window in front of them.

Anchor the trio to the window wrapper, 9% from its right edge. The row’s bottom sits 16 px below the window’s top. Space the three boxes 10 px apart and size each to clamp(30px, 3.6vw, 46px). Keep those anchors when the window resizes. The overlap creates the peeking effect even with animation disabled. [Homepage composition](archive/sources/home-3d59315a64f9.css)

## Triggers and timing

| Trigger | What the visitor sees |
| --- | --- |
| Kit enters view | A one-time visibility observer configured with a .6 threshold schedules a greeting 900 ms after the first intersecting notification. Kit crouches for about 70 ms, springs up with enlarged eyes and lands with happy eyes and a short settling squash. The greeting reaction lasts 850 ms. |
| Fine pointer enters the headline | Kit wobbles on entry anywhere over the heading. The lean and squash diminish over 700 ms. Allow 2.6 s between hover reactions. The trio uses the shared idle and poke behaviors. |
| Pointer passes nearby | Within 320 CSS px, the eyes can shift toward the pointer by a grid cell. The horizontal dead zone is 24 px and the vertical dead zone is 60 px. After 3 s without a pointer update, it ceases to drive the gaze. Keep the body anchored. |
| Idle blink | Use a partly shut pose for 50 ms, a shut pose for 70 ms and a partly open pose for 50 ms. After a blink, schedule the next in 4–8 s. Give each bot its own timing so three pairs of eyes do not blink in unison. |
| Click or tap a bot | Pick a one-shot reaction from boing (850 ms), wobble (700 ms), squish (750 ms), spin (800 ms) or heart eyes (900 ms). Exclude the immediately preceding pick. The squish closes the eyes before the rebound. Fall back to a simpler eye shape when a tiny face cannot fit the expression. |
| Five quick pokes | Five taps on the same bot within 2.6 s trigger a 1.8 s dizzy reaction and reset the tap count. |
| Poke a member of the trio | Other visible bots within 260 px glance toward the one that reacted. Delay their glance by 120 ms plus 1.6 ms per CSS pixel of distance, and hold it for 800–1400 ms. A neighbor’s eyes move while the tapped bot performs the larger reaction. |
| Reduced motion | Keep the pixel silhouettes and peeking arrangement. Suppress the physical jump and spring displacement. Eye poses, blinking and gaze can still convey state. The appearance and the headline link remain usable before the animation code loads. |

The same renderer is connected to product events elsewhere. Switching off a routine puts its bot to sleep. Switching it back on wakes it and schedules a return to idle after 3.7 s. Editing a memory prompts a nod, limited to once per 1.5 s. Opening an FAQ makes its listener attentive for 2.4 s, followed by a nod. Apply those bindings only where the corresponding control exists. [Site event bindings](archive/sources/site-6653393d1a74.js) · [Pixel motion engine](archive/sources/engine-e8ad015cb99f.js) · [Deployed renderer](archive/sources/mascot-fd10a9fcc77b.js)

## What the two recordings show

| Recording | Visible cue | Implementation detail |
| --- | --- | --- |
| 08:40:59, approximately 0.25–1.35 s | Kit shows white heart-shaped eyes, then briefly becomes a slim violet side profile with the eyes out of sight. | Draw the expression in the eye layer. During a turn, foreshorten the silhouette and hide the eyes when the face turns away. Keep the stroke-free pixel edge through the intermediate poses. |
| 08:40:59, approximately 1.5–4.25 s | The cursor passes the face. The rectangular eyes shift off-center, briefly become happy arcs, and reopen. | Keep gaze updates independent from click reactions. As the face looks sideways the far eye can narrow by a cell. Return to the regular open eyes when the expression finishes. |
| 08:40:18, approximately 0–5.5 s | A curved white dashed arrow swings across the sky as the pointer moves. Its arrowhead aims at the dark download action. Colored sprites float in the water below. | Draw a non-interactive viewport overlay. Spring the tail and curve handles toward the pointer and button, and choose the approach side from their relative positions. Keep the native cursor visible. |
    
The coast arrow uses a 2.2 px white stroke at 92% opacity, round ends, an 8 px dash and a 9 px gap. March one 17 px cycle every 800 ms. Start fading in as the cursor approaches within 760 px of the action center. Fade out again near the button edge and on entry. Only enable the effect for a fine pointer with motion enabled. [CTA behavior](archive/sources/home-b0fab569c8e3.js) · [Arrow styling](archive/sources/home-3d59315a64f9.css)

The swimmers have a separate timeline. They rise in shuffled order, starting after 250 ms with 140 ms between arrivals. While the scene is visible, one available swimmer dives every 2.6 s and resurfaces after 520 ms. On a fine pointer, approaching a swimmer within its rendered size plus 22 px triggers a longer dive of 900–1700 ms. The foam and head disappear together at the waterline. The dashed trail continues to aim at the download button while the swimmers react independently. [Coast scene bindings](archive/sources/mascot-fd10a9fcc77b.js)

## How the twenty bots differ

[Watch all twenty bots side by side](views/mascot-roster.webp). In this comparison each character gets one poke, then all receive the same greeting. The first sequence shows the range of reactions. The second makes differences in silhouette, eyes, joint movement and hop height easier to see.

Each placed bot gets its own seed for timing, likely lean direction, hop height and reaction choice. The characters share a reaction vocabulary. Give a new instance its own blink clock and reaction history. Use the body definition to decide which parts can move independently. These are the visible distinctions to preserve when implementing the roster. [Character definitions](archive/sources/crowd-27649d92ae8c.js) · [Renderer](archive/sources/engine-e8ad015cb99f.js)

| Bot | Detail to preserve during motion |
| --- | --- |
| Pip | A round dome with tall eyes. The whole head squashes on landing. |
| Kit | The two pointed ears have mirrored pivots. Let them respond to takeoff and landing while the eyes change shape. |
| Hop | Long upright ears pivot near their bases. Preserve their separation as the low oval body leans. |
| Bruin | Two rounded ear lobes pivot above a round head and follow its recoil. |
| Boo | Keep the scalloped ghost hem and tall eyes. Its resting body floats above the floor. |
| Mochi | A very low, wide body with wide-spaced eyes gives the squash a broad footprint. |
| Loaf | A low rounded loaf with wide-set eyes. Its base hop-height multiplier is 0.8 before individual variation. |
| Cheep | The two strokes of the top tuft pivot as one group so they settle together. |
| Ribbit | Keep the two raised lobes and high-set eyes. Its base hop-height multiplier is 1.2. |
| Goo | Keep the narrower upper lobe attached to a broad pooled base through a squash. |
| Puff | The cloud lobes move as one floating body over a flat underside. |
| Sprout | Pivot the stem and leaf together at the crown so the leaf follows the body’s change of direction. |
| Drip | A pointed top and round lower body form one teardrop. Keep the closely spaced eyes inside the wider part. |
| Hearty | Preserve the cleft and pointed base of the heart. Its eyes are one cell wide at rest. |
| Starry | The five points turn as one silhouette, with narrow eyes clustered toward the center. |
| Hoot | Two short pointed ear tufts pivot on an upright body. The tall eyes make the blink legible. |
| Boxo | Stem and antenna tip share one pivot on the rectangular body. Let the assembly settle after a jolt. |
| Egg | Keep the tall oval, closely spaced eyes and uninterrupted contour through the turn. |
| Wisp | A floating round base and swept flame tip. The tip pivots separately as the body leans. |
| Tofu | Preserve the rounded block silhouette and the low hop, with a base height multiplier of 0.8. |

## Fidelity checks

- Watch the headline during a greeting. The words and baseline stay still while the sprite clears its box and lands.
- Move the pointer over the words beside Kit, then over one visible head above the window. The headline triggers a wobble. A nearby head follows with its eyes.
- Tap Boxo’s exposed upper half. Its neighbors should glance toward the middle after a short delay. The title bar should continue to occlude their lower bodies throughout.
- At phone width, verify the peeking row still belongs to the top of the window. With reduced motion on, the four characters should still be recognizable in their resting poses.
