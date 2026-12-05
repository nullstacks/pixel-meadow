# Navigation and actions

## Header and mobile navigation

**Use when** several pages share top-level destinations. A standalone embedded demo can use its host page's navigation.

1. Put the linked mark and wordmark first, destination links in a labeled `nav`, and the account action last if the product has one. Center the row within 1240 px with 24 px side gutters. Give the active link a wash pill and `aria-current="page"`.
2. At 640 px, keep the brand and account action visible. Put the destinations in a disclosure opened by a 44 px round trigger with an accessible name. Use native `details` and `summary`, or bind a button's `aria-expanded` to the panel's open state.
3. Anchor the white sheet below the header, inset 12 px from the viewport edges. Use 48 px link rows. Close on selection or Escape. On Escape, focus the trigger again.

**Avoid** a row of links squeezed into unreadable text, or closed menu links that still receive Tab focus.

**Check** at 320 px. Open with Enter, tab to the last destination, press Escape, then reopen and follow a link. The focus ring, full link labels and current destination should all be visible when relevant.

## Primary action and split download

**Use when** there is one obvious next action. Split a download control only when there is a default package and meaningful alternatives.

1. For a destination or file, use an anchor with its real URL. For a form submission, use a submit button. Put the primary label in a dark capsule at least 48 px high. Put a secondary action beside it on wash with a 10 px gap. Allow wrapping.
2. For a split control, place the default download link and a separate, named disclosure trigger side by side inside one rounded group. The link downloads immediately. The trigger only opens the choices. Keep the controls as siblings.
3. Position the white list 8 px below the group. Give each package a link with its OS, format and any metadata the product supplies. Allow long labels to wrap. Constrain the list to the available width on the side where it opens.

**Avoid** a single click handler on the entire group. It can start a download when someone tries to inspect the alternatives.

**Check** tab to each half independently. Verify the default link's destination, open the list, select another package and compare the two destinations. At 320 px, check both edges with the longest package name. The [runnable disclosure example](../assets/shell-bots/index.html) shows anchored release choices.

## FAQ disclosure

**Use when** visitors can complete the main task with answers collapsed. Keep required instructions and validation visible beside their controls.

1. Make each question a native `summary` inside `details`. Place the answer immediately after the summary inside the same rounded wash surface. Use a shared `name` on the details elements if the design calls for one open answer at a time.
2. Put the question on the left and a decorative plus on the right. The whole summary is the trigger. Allow long questions to wrap. Aim for a 68 px minimum row on desktop, 62 px on phone, with 8 px between rows.
3. Rotate the plus in the open state. Keep the answer in document flow so the next row moves down. Below 980 px, place the section introduction above the questions.

**Avoid** nesting a second button inside the summary or fixing the answer height.

**Check** open a two-line question with Space, follow a link in its answer, then collapse it. The link drops out of the tab order and the next question stays reachable.

## Footer link groups

**Use when** people need persistent access to secondary destinations, contact or policies.

1. Put the brand and contact block first. Group real links by purpose and give each list a visible heading. Use muted mono headings and 15 px link text.
2. Give the brand the wider desktop column. At 960 px let it span the grid above the groups. At 760 px use two columns and let long labels wrap. Allow 44 px link rows for touch.

**Avoid** adding empty groups or copying Dusk's links into another product.

**Check** follow a contact link and a policy link. At phone width, tab through both groups in the same order as their headings.
