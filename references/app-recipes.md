# App components

## Labeled form and submit action

**Use when** someone must enter or change a value and explicitly save it. Use the existing form component, field names and submit handler when redesigning.

1. Put a visible label above each field and bind it with `for` and `id` or the framework equivalent. Keep help and errors next to the field. Put the submit button after the fields so Enter and keyboard order follow the task.
2. For a sign-in page, start with a column up to 400 px wide, 48 px fields and a full-width dark primary action. For compact forms inside the app, inherit the workspace font and row spacing. Use at least 16 px input text on phones.
3. On invalid submission, associate each message with its field, set `aria-invalid` and focus the first invalid field. While saving, guard against a second submission. On success, show the actual result. On a recoverable error, keep the entered values and enable retry.

**Avoid** using placeholder text as the only label or clearing fields before the server accepts them.

**Check** submit one invalid value, fix it, then simulate a failed save locally. Retrying should use the corrected value and create a single successful save.

## Search, filters and result lists

**Use when** a collection is large enough to narrow or the existing product already supports filtering. For a small fixed directory, use ordinary entry links.

1. Put a labeled search field, any supported filters and the existing submit action above the results. Use a wash toolbar with white controls. On phones, stack the fields in reading order. Preserve the project's search behavior, including whether it applies on typing or on submit.
2. Render rows and the result count from the same filtered collection. Show the item name first and metadata alongside or beneath it. When zero rows match, keep the query visible and explain how to broaden it. Give load failures a distinct error state.
3. For docs suggestions, anchor the results below the field. Make each result title a real link with a short excerpt. Support a keyboard path into the results, Escape to dismiss, and a visible focus indicator.

**Avoid** applying only the last filter changed or showing a stale response from an earlier query.

**Check** in the [working file-list example](../assets/redesign/after.html), search for `guide`, choose Document and submit. Only “Field guide” remains. Refresh and verify both filters persist. Change the query to `zzz` and verify the empty state.

## Comparison or results table

**Use when** users compare the same properties across records. Use a list for items with a name and a short description.

1. Build a native table with a descriptive heading or caption, column headers and row headers where useful. Put units in the headers. Align comparable numbers on a common edge and use tabular numerals.
2. Give names the flexible column. Keep missing values distinguishable from zero. If columns cannot fit on a phone, wrap the table in its own horizontally scrollable region and make the region accessible by keyboard when needed.

**Avoid** hiding a column that contains the only action or unit, or allowing the table to widen the whole page.

**Check** compare two rows at 390 px, including a zero and a missing value. Reach the last column and return to the surrounding page with the keyboard.

## Switch for an independent setting

**Use when** one setting can be on or off by itself. Use a period selector for mutually exclusive billing choices.

1. Pair a stable visible label with a checkbox or an accessible switch. Keep the same label in both states. In a compact routine row, Dusk uses a 38 × 22 px track and an 18 px thumb. Extend the hit area around the track for touch.
2. Bind the checked state, thumb position and visible active or paused status to that item's value. Reuse the existing save handler. If an optimistic save fails, restore the previous value and show a retryable error.

**Avoid** storing one shared boolean for every row or relying on track color to communicate state.

**Check** toggle the middle of three rows with Space. Only that row changes. A failed save leaves its displayed state consistent with the saved value.

## Workspace chat and inspector tabs

**Use when** selecting a conversation changes its messages and inspecting it exposes related settings. For a static marketing preview, implement only the controls the brief promises.

1. Group the list, active conversation and inspector into separate panes. Inside the conversation, stack the header, a scrollable transcript and a composer. A `minmax(0, 1fr)` middle grid row lets the transcript scroll while the composer stays reachable.
2. Keep the active conversation ID and drafts in the state owner shared by the panes. Bind each selected row, transcript, composer label and inspector to that conversation. Opening its profile should preserve an unfinished draft.
3. For inspector tabs, reuse the project's accessible tabs component. Connect tabs to their panels and expose selection. In a horizontal tab list, Left and Right move between tabs. Keep inactive panels out of the tab order.
4. Below about 760 px of **container width**, show one full-size pane. Provide a back control from the conversation to the list and an identity control to open the profile. Use the [workspace measurements and captures](workspace.md) for the full demo.

**Avoid** shrinking three desktop panes until the chat text fits, or rendering independent mobile and desktop conversations that lose drafts on resize.

**Check** type a draft, open the profile, change tabs and narrow the container. Return to the conversation and verify its identity, draft and send action.

## File upload and retry

**Use when** the product accepts a file and exposes an upload operation.

1. Start with a labeled native file input and the supported formats. Add drag and drop only if it feeds the same selection and validation logic. Give each selected file a row with name, size and its supported actions.
2. Track pending, success and failure per file. Show numeric progress only when the upload reports it. Keep a failed file visible with its error and retry action. Wrap long filenames before they crowd the action.

**Avoid** retrying an entire batch when only one file failed, or reporting success as soon as a file is selected.

**Check** select two files by keyboard, fail one upload locally and retry it. The successful item should stay complete and appear only once.

## Confirmation dialog

**Use when** a consequential action needs an explicit decision before it runs, such as deleting a saved routine. For a routine on/off setting, use the switch.

1. Use the project's modal primitive or native `dialog.showModal()`. Give it a visible title, a description naming the affected item, a cancel button and a specific action such as “Delete routine.” For destructive confirmation, place initial focus on Cancel.
2. Keep keyboard focus inside while open. Cancel and Escape dismiss without applying the change. On dismiss, restore focus to the opener. If success removes the opener, move focus to the next logical item or the list heading.

**Avoid** running the operation when the opener is clicked or making a backdrop click count as confirmation.

**Check** open and cancel by keyboard. The item remains and focus returns. In a local fixture, confirm once and verify only the named item disappears.
