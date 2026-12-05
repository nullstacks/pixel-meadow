# Landing components

## Hero with a product preview

**Use when** visitors need to understand a product and see what it does before acting. On a working tool or settings screen, lead with the task and its controls.

1. Start with the product promise in one H1, a short explanation and the real primary action. Center the copy and bound its width. For the Dusk homepage scale, use `font-size: clamp(48px, 7.4vw, 106px)`, line-height .95 and tracking −.055em. Let a long product name wrap.
2. Put the [product showcase demo window](#product-showcase-demo-window) in its own wider section below the actions. Choose a screen that shows the product's main task or its result. Keep the action and text usable while the preview loads.
3. For a scenic stage, generate the backdrop with the [MAI workflow](background-prompts.md). Place the preview above it with 28 px outer corners, bottom-centered scenery and visible sky around the window. At 760 px, use 12 px side gutters and 22 px corners.

**Avoid** turning the title, product UI and CTA into one image. It breaks keyboard access and makes phone text shrink with the art.

**Check** at 390 px with the longest real heading. Read the headline, activate the primary action by keyboard, and inspect the first useful output inside the preview.

## Product showcase demo window

**Use when** the page introduces a product. Add a framed demo window with the product name in its title bar. Choose its contents in this order.

1. **Browser-ready HTML or frontend app.** Mount the existing component with its normal styles and example data, or embed the supplied runnable page in a titled iframe. Show the main flow and test one action inside the frame. If the app cannot run there faithfully, follow the screenshot path.
2. **Android, other native apps or hard-to-reproduce UI.** Check the user's attachments for a screenshot of the relevant screen. If none fits, inspect the source project's README image links, screenshots folder, docs, store-listing images and assets. Open the candidate and confirm it shows the actual product and task. Place it inside the window as an image with descriptive alt text. Preserve its aspect ratio and keep portrait screens upright and uncropped. Put any real CTA outside the screenshot.
3. **No suitable screenshot from either source.** Code one representative screen from the available layouts, labels and product behavior. Keep it scoped to the demonstrated task. Identify an approximation as a preview. Use MAI only for surrounding scenery.

**Check** at desktop and phone widths. For a live app, complete the demonstrated action. For a screenshot, compare the rendered preview with the original and confirm its controls remain legible and the image has no fake click targets.

## Laptop and monitor on a meadow

**Use when** a section compares supported desktop platforms. For a single product screenshot, use a single preview.

1. Generate one scenery-only image with the [MAI device meadow command](background-prompts.md). Reserve clear sky for the device outlines and grass for their feet. Use coded scenery only when MAI is unavailable or returns no usable image.
2. Create one rounded stage with the selected local image as a decorative background. Inside it, place two sibling figures. Each owns its device frame, screen content, base and platform link. Build the laptop with a wide shallow deck and the monitor with a centered stem and foot. Put the platform link in normal flow under its own device.
3. Place the chosen showcase content inside each screen. When coding a chat preview, put the names in a narrow rail, the selected identity at the top of the content pane, and message bubbles below it. A static transcript can use ordinary text. Use actual inputs only when the preview accepts input.
4. Use two columns aligned along the bottom. Start with the desktop stage ratio of 2.2:1, changing to 1.85:1 around 1000 px. At 640 px, stack the figures and start with a 2:3 crop. Use bottom-centered cover for the scenery. Let the stage grow when wrapped labels need more room.

**Avoid** absolute-positioning the platform links against the page. They will drift away from their devices when the stage width changes.

**Check** at 1440 and 390 px. Both devices meet the grass, chat remains readable, and each link follows its device and reaches the correct package. Resize with a link focused and confirm its outline stays visible.

## Feature card with an inset example

**Use when** a capability needs a concrete example, such as pausing a routine. For a catalog of destinations, use the [directory card](templates.md) with a real entry link.

1. Put the capability name and one sentence about its outcome at the top of a wash card. Use a 28 px outer radius and 30 px padding. Put the example beneath it on white with a 20 px radius and 16 px padding.
2. Use a column layout inside the card. Let the example sit at the bottom when a neighbor has more copy. Lay cards out in two equal columns with a 16 px gap, stacking at 980 px.
3. Build the smallest example that shows the outcome. For a routine, use a name, schedule and switch. Bind the switch to that row's active state and update its accessible state and visible status together.

**Avoid** making the whole card a link when it contains a switch or another independent action.

**Check** increase one title to two lines and toggle a single routine. Neighboring cards keep their content and state, and every control remains reachable on a phone.

## Numbered setup steps

**Use when** actions must happen in order, such as installing, connecting an account, then starting a task. Use ordinary feature cards for independent capabilities.

1. Build an ordered list. Give each step one verb-led heading, the instruction needed for that step and a small example of the result. Use General Sans for the large step number. If you draw a second number decoratively, hide the duplicate from assistive technology.
2. For the four-step Dusk layout, use four equal wash tiles, then two columns at 1000 px and one at 600 px. Keep the DOM in step order. Align examples toward the bottom and leave text free to grow.

**Avoid** presenting a decorative specimen as a functional sign-in or download control.

**Check** read the sequence down a phone screen. Every step follows its prerequisite, and any action offered reaches the step it describes.

## Pricing cards and billing period

**Use when** people compare real plans. Show the period selector only if the product offers more than one billing cadence.

1. Read the product's plan data first. For each plan and period, identify the displayed price, its unit, the billing explanation, features and destination. Keep values such as “Contact sales” as supplied.
2. Put two labeled buttons on a wash track above the cards. Keep one selected period in state. Derive the white selected segment, each button's `aria-pressed`, prices, billing copy and checkout links from that value.
3. Inside each card, order the banner, plan name, price and unit, action, then feature list. Dusk's banner is 132 px high and inset 10 px. Use tabular numerals for changing prices. If a banner needs original scenery, use MAI. Stack the cards at 980 px.

**Avoid** calculating an annual price from a displayed monthly rate unless that is the product's actual pricing rule.

**Check** switch to yearly with the keyboard. Compare one price, its billing explanation and its link against the same annual plan record. Switch back and verify all three return to monthly values.
