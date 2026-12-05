---
name: pixel-meadow
description: Design or redesign responsive websites and app interfaces with pixel-art scenery, framed product demos and detailed component recipes. Includes measured references from the Dusk website.
---

# Pixel Meadow

Use [DESIGN.md](DESIGN.md) for color and type roles. Resolve paths from this folder.

## Build one component

1. Identify the task in one sentence, such as “choose a platform and download its installer.” Find the existing data, destination or handler for that task.
2. Pick the row below that matches the component. Read the matching heading first. Use the measurement sheets when a recipe leaves a dimension open.
3. Implement its elements in reading order, wire the action, then apply the desktop and phone layouts. Run the recipe's check with the real labels and data.

| What you need to build | Open |
| --- | --- |
| Header, mobile navigation, primary button, split download control, FAQ or footer | [Navigation and actions](references/navigation-recipes.md) |
| Hero, illustrated device scene, feature card, setup steps or pricing selector | [Landing components](references/landing-recipes.md) |
| Form, file upload, searchable list, table, switch, tabs, chat or dialog | [App components](references/app-recipes.md) |
| A component outside these groups | [Adapt the closest Dusk pattern](references/component-guidelines.md) |

## Product showcases

For a product showcase, include a [framed demo window](references/landing-recipes.md#product-showcase-demo-window). Put the actual HTML or frontend app inside when it runs in the browser. For Android, other native apps, or any UI you cannot reproduce faithfully, use a relevant user-supplied screenshot first, then look for one in the project. Code a representative screen only if neither source has a suitable screenshot.

## Illustrated backgrounds

When a section calls for scenery, **run the bundled MAI Image client first**. This includes the pixel landscape behind a product demo, card, divider or download section. For a laptop and monitor in a meadow, generate the sky, clouds, hills, grass and flowers as one backdrop. Place the devices, chosen product preview, platform buttons and animated characters above it.

Use the [MAI command and scene briefs](references/background-prompts.md). Inspect the selected image at full resolution. If a generated logo appears in the top-right corner, crop it out of the image file before adding it to the component. Verify the exported background with its foreground at desktop and phone widths. **Code the scenery only if MAI is unavailable or fails to produce a usable image.** Use CSS for ordinary panel and control colors.

## Choose the workflow

| Task | Reference |
| --- | --- |
| Redesign a website or multi-screen app | [Website redesign](references/website-redesign.md). Trace the existing routes and replay the main flows after the change. A URL supplied as a reference informs the requested deliverable. |
| Redesign a file, component or screenshot | [File redesign and worked example](references/redesign.md). Edit the supplied implementation in its own stack. Preserve its actions and state as you change the hierarchy and layout. |
| Adapt Dusk to another product or brand | [Art direction](references/art-direction.md) and [component guidelines](references/component-guidelines.md). Use the project's own identity, workflows and data. |
| Build landing sections, navigation, pricing or a footer | [Homepage](references/homepage.md) and [art sizes and crop anchors](references/art-placement.md) |
| Reproduce the embedded app or an inner page | [Workspace anatomy](references/workspace.md) or [secondary templates](references/templates.md) |
| Resolve a component size, type role, gap or breakpoint | [Measurements by template](references/index.md) |
| Build interactive bots | Start with the [runnable example](assets/shell-bots/index.html) and [implementation and tests](references/build-and-test.md). Use [mascot animation](references/mascot-animation.md) for cursor-following eyes, greetings and species-specific reactions. |
| Compare composition, artwork and states | [Desktop](references/views/homepage-desktop.webp), [phone](references/views/homepage-phone.webp), [inner pages](references/views/templates.webp), [control states](references/views/interaction-states.webp) and [art and interaction](references/art-and-interaction.md) |

## Check the result

Match the section wrapper and reading width before tuning controls. At 1440 and 390 CSS pixels, check heading wrap, card order, scenery crop and the primary interaction. Open anchored menus at 320 px and check both edges. For scroll reveals, check the content with JavaScript disabled and with reduced motion enabled. For interactive bots, test pointer, keyboard and touch, and compare two species when the scene includes companions.

The reference measurements are from December 4, 2026. Dusk materials carry the [upstream license notice](licenses/dusk-repository.txt).
