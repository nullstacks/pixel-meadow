# Redesign an existing UI file

Typical request: “Redesign this file using the Dusk skill.” The deliverable is the revised UI. Use the supplied screen to determine what the product does and the local Dusk references to decide how to present it.

## Start from the supplied artifact

For a live URL or a project with several distinct screens, follow the [website redesign workflow](website-redesign.md) alongside the file instructions below.

| Input | Where to make the change |
| --- | --- |
| A standalone HTML file | Keep it runnable by the same entry point. If the input is self-contained, keep styles and assets in the returned file unless the user asks for a bundle. Edit a workspace source in place. For a read-only attachment, create an editable copy in the workspace and return it. |
| A component or template, such as TSX, Vue, Svelte or server-rendered HTML | Inspect its imports, props, slots, scoped styles and closest caller if available. Edit that component and the local styles it needs. Keep its export, framework, event bindings and component boundary compatible with the caller. |
| A project folder or archive | Locate the requested route through the router or entry point. Use its existing build command and styles. If the user asks for one page, scope new styles to that page. Return the changed project or files in the requested format. |
| A screenshot or design image | If source accompanies it, use the image to identify the screen and edit its implementation. If the image is the only input, build an editable rendition of the visible screen in the requested stack, or a self-contained HTML preview when none is specified. Identify any interactions inferred from the image and any backend connection still needed. |

## Choose the layout by the user's task

| What the person came to do | Dusk pattern to use | What should move on the page |
| --- | --- | --- |
| Understand a product and try it | [Homepage](homepage.md) | Group the promise, supporting text and existing primary action. Put the real product preview in the wider stage beneath them. Keep the other sections that answer the visitor's next questions. |
| Search, filter or browse records | [Directory measurements](measurements/directories.md) | Align the title and filters on a common content edge. Give results a clear count or section label when one exists. Keep repeated rows compact, with a consistent place for each action. Stack the filters on narrow screens. |
| Work in an app or dashboard | [Workspace](workspace.md) | Group navigation, active work and contextual detail. At phone width show the active task first and provide access to secondary panes. Use actual app containers and existing state for pane changes. |
| Sign in, edit settings or complete a form | [Account surfaces](measurements/account.md) and [control states](component-guidelines.md) | Place the title, related fields, validation and submit action in reading order. Use one bounded form column and reserve the strongest visual emphasis for submission. |
| Read an article or follow documentation | [Secondary templates](templates.md) | Separate navigation from the reading column. Keep heading anchors, examples and tables reachable when navigation collapses. |

## Apply the redesign

1. **Record a baseline.** Open the current UI through its normal entry point when available. Identify the primary task, its trigger and its observable result. Record a meaningful alternate state such as a failed validation, an empty result or a selected item. Take the same route through the finished screen. With only an isolated source file, trace its handlers and describe any runtime check that needs its host.
2. **Map the actual elements.** For each group that will move, write down its current selector or component, its new location and its binding. For example, the existing filter form moves under the page title, remains a GET form and still submits the same field names. Keep the existing copy, destinations, data, accessibility relationships and states unless the brief changes them.
3. **Build the large shapes first.** Establish the outer width, page heading, primary control group and reading or work area. Use the selected template’s measurement sheet to resolve spacing and breakpoints. Then apply the type, surface, border and radius roles in [DESIGN.md](../DESIGN.md). On an existing brand, preserve its identity and use Dusk styling to clarify the action. Add a new component when the workflow calls for it. For a mascot already in scope, use the [working bot recipe](build-and-test.md).
4. **Move the working controls.** Preserve form names, hidden fields, submitter values, route parameters, callbacks, async states, access checks, and any IDs used by scripts or labels. Keep one live instance of a stateful control across desktop and phone when CSS can reposition it. In React, retain the same state owner and stable keys so a resize or panel toggle preserves an unfinished edit.
5. **Verify and deliver.** At desktop and phone widths replay the baseline action and alternate state. Check keyboard order after rearranging the DOM, focused and disabled states, long content and any open menu at 320 px. Compare the rendered hierarchy with the chosen Dusk reference. Return the edited source or artifact with a short account of the layout change and the interactions you tested.

## Worked example — redesign a searchable file list

Open the [original file list](../assets/redesign/before.html), then the [redesigned file list](../assets/redesign/after.html). Both use the same [filter implementation](../assets/redesign/filter.js). The accompanying files make a local teaching example. Match the supplied project's packaging when applying it elsewhere.

| Original element | Design decision | Behavior to verify |
| --- | --- | --- |
| Title, search and type selector compete on a single line | Give the title its own row. Put the two labeled filters and existing submit button on a quiet wash surface. The button uses the dark primary treatment. | Search by pressing Enter. The address still carries the original `q` and `kind` field names. Refresh and check that the values are restored. |
| Results occupy a second unbounded row | Place the result count and list under the same left edge as the title. Separate results with fine rules and use secondary text for the file type. | Search for `guide` with type `Document`. The list contains only “Field guide”. Search for `zzz` and check the existing empty state. |
| A desktop toolbar runs out of room on a phone | Let the controls share a row when they fit. At phone width each control takes a row in the same order as the DOM. | At 320 px, tab from search to type to Apply. Check that the result text wraps and the document fits the viewport. |

For a TSX equivalent with a controlled search field, keep `value={query}`, its existing `onChange` and the form's `onSubmit` together when moving the field into the filter panel. Use the same data expression and row keys when moving the results. For a sign-in file, apply this technique to the credential fields, validation and submit state using the account layout instead.
