# Generate scenery with MAI Image

Run the [bundled MAI client](../scripts/mai_image.py) from the destination project. Use this skill's fresh anonymous mode for one batch. The client needs Python and either requests or curl_cffi. [Client license](../licenses/mai-image.txt)

This example produces the backdrop for a laptop and monitor. Set `$skillRoot` to the folder containing this skill's SKILL.md. For another scene, change the prompt and aspect using the briefs below.

```powershell
$maiScript = Join-Path $skillRoot 'scripts/mai_image.py'
$candidates = Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString())
$prompt = 'Wide daylight pixel-art meadow on a coarse square grid. Bright cyan sky, two small cream clouds near the edges, a distant lilac ridge and stepped green hills. A level lime field fills the lower half. Cluster tiny pink, white and yellow flowers near the bottom corners. Keep the middle quiet for devices that will be added later. Scenery only. No devices, characters, words, logos or interface.'
python $maiScript $prompt --fresh -a 3:2 -n 1 --max-rotations 0 -o $candidates
```

## Inspect and crop the selected image

1. Open the MAI candidates at full resolution and inspect the top-right corner. Prefer a clean candidate that keeps the horizon and ground visible behind the foreground. A clean image can use its original framing.
2. If the chosen image has a generated logo, include its shadow or faint border when judging its extent. Trim the top edge to just below the logo, or the right edge to just left of it. Choose the cut that preserves the scene's important details. If both cuts spoil the composition, choose another candidate.
3. Export the cropped image as a new file and reopen it at full size to confirm the entire mark is gone. Put only the verified asset in the project. A CSS overlay or viewport crop can expose the mark again at another width.
4. Check the exported image behind the actual foreground at desktop and phone widths. For the device meadow, try a bottom-centered cover crop at 2.2:1 on desktop and 2:3 on phones. Keep platform names and controls live.

If MAI is unavailable, the download fails, or none of the images supports the composition, code the same scenery with stepped SVG shapes or CSS. Check for a decodable local file even when the client reports success. When using the fallback, state what failed.

## Write the prompt

Combine the common direction with one scene brief below. The compositions are proposed art briefs for original backgrounds. The target boxes and crop anchors come from the [measured art placement](art-placement.md).

**Common direction**

> Draw an original daylight pixel-art landscape for a website. Work on one coarse square grid. Build contours with deliberate stair steps and group highlights into short runs of pixels. Use broad areas of cyan sky, clear blue, fresh lime, soft lilac and warm cream. Light comes from the upper left. Keep the landscape edge to edge. Deliver scenery only. Leave characters, devices, interface panels, text, logos, borders and watermarks out of the image. The website will add its own interface and animated sprites.

| Scene and generation aspect | Append this to the common direction | What to look for in the result |
| --- | --- | --- |
| Hero meadow · 3:2 | Paint a low lime ridge crossing the bottom fifth, with a softer green ridge behind it. Leave a broad field of blue overhead. Place one small cream cloud near an outer edge. Carry the grassy band through the entire width. | Cover the middle with the demo window. The remaining top and side margins should still read as sky. In a tall, bottom-centered phone crop, a strip of ground should survive. |
| Jobs poster · 3:2 | Draw a breezy cyan bay. Keep the upper center quiet for a large white panel. Arrange ivory triangular sails at three scales in the lower quarter, including one near the centerline. Break the water into long, sparse horizontal ripple clusters. | At the desktop crop the panel floats above a recognizable sailboat scene. In the narrow phone crop at least one sail is visible below the panel. |
| Hosting choices · 1:1 each | Make three sibling scenes with the same horizon height and pixel scale. For local hosting, use a sunlit grassy hill and a pink cloud. For cloud hosting, build a high bank of cream and lemon clouds. For self-hosting, use stepped blue rock and a distant green ridge. Put identifying detail in the upper third and left edge. | Generate one scene per request. With the app list placed in the lower corner, each square still has a distinct silhouette. |
| Plan banners · 3:2 each | Make one panorama per tier. For the first, use open sky with pink-edged cumulus. For the second, use two rolling green meadow bands. For the third, use lilac foothills and pale stepped mountain peaks. Keep the signature feature across the horizontal center strip. | Crop each output to the actual shallow banner, roughly 2.5–2.7:1. Sky, meadow and peaks should be identifiable side by side at 132 px tall. |
| Terrace divider · 3:2, then crop wide | Cut four broad grass ledges into a hillside, rising from left to right like stairs. Place the four walkable tops near 10%, 30%, 50% and 70% of the image width. Group them across the central horizontal band. Give every ledge a flat run wide enough for a small character and a label. | In the approximately 2.9:1 crop all four tops remain visible. Position the live bots at the actual ledge heights, then apply the scattered edge mask in the page. |
| Device meadow · 3:2 | Put a distant lilac ridge behind a broad, level, sunlit field. Leave the middle of the grass uninterrupted for two device feet. Push tiny white flowers toward the lower corners. Paint the ground all the way across the frame. | Both devices have ground beneath them in the wide composition. The tall phone layout can enlarge and bottom-anchor the same landscape. |
| Masked word fill · 3:2, then crop wide | Build three strong horizontal bands of sky blue, spring green and yellow-green grass. Carry each band from edge to edge. Place the horizon low enough to leave a deep, nearly uninterrupted blue area above it. | Preview the image through the actual “free” letter mask. Each glyph reads at a glance and the grassy band connects across the word. |
| Closing coast · 3:2 | Draw an open cyan sea and a distant sandy shoreline. Keep roughly the upper two thirds clear for a headline and buttons. Set small cream sails well apart near the left and right edges. Run the waterline continuously across the lower frame, with small horizontal highlights and quiet water for swimmers. | With the scene anchored to the bottom, the copy and moving dashed arrow read against open sky. The live swimmers can break the waterline and dive. |
| Inner-page divider · 3:2, then crop to the strip | Draw a single low ridge with a broad stretch of shore, rock or grass across the middle. Place one recognizable landmark just off center and give it a clear stepped silhouette. Leave flat ground nearby for a sprite. | The landmark and a grounding edge are both visible through the shallow desktop strip. Recheck their positions when the strip becomes taller on a phone. |
