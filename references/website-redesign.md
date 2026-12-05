# Redesign a working website in Dusk style

## Establish what to deliver

“Redesign this site” makes the supplied site the target. “Use these sites as references” makes them material for understanding the brief. Carry forward the relevant design decisions. Preserve any instruction about excluding the references from examples, artwork or copy.

When source is available, find the route that serves the visible screen and edit through its normal entry point. When the user supplies only a public URL, inspect the rendered experience and create a runnable local redesign of the requested scope. Use the project's data and services where supplied. For an unavailable backend, make the corresponding state inspectable with clearly identified local sample data and state which integration still needs wiring. A live address alone supplies neither owner credentials nor deployment access.

## Make a map before moving controls

1. Open the site in a browser. Wait for a meaningful heading or primary control to render. An empty initial HTML body can be a client-rendered app. Inspect visible navigation, links, hash changes, query parameters and the browser Back action.
2. For each distinct screen in scope, record **entry → user action → visible result → persisted state**. Include the main action and one important alternate outcome. Note which controls change the address, which change local state, and which send a request. Repeated records usually share one template. Sample a short and a long record before designing that template.
3. Separate roles. Record what a visitor can actually see, what opens after sign-in, and what the supplied source confirms about restricted screens. Use public navigation and reversible interactions for live inspection. Exercise writes, resets and destructive flows in a local fixture or an authorized test environment.
4. Pick one Dusk reference per screen family. Write the actual mapping in working notes, for example “the existing filter form becomes the toolbar above the result list.” Record the element that owns the state so rearranging it preserves the active selection. For a one-screen request, apply this only to that screen and its entry and exit points.

## Compose around the work

| Screen family | Desktop composition | Narrow-screen behavior and acceptance check |
| --- | --- | --- |
| Task-first utility | Put the task heading and primary input together above the fold. Group operating constraints beside the input. Place the current operation and its output immediately below. Put optional explanations farther down. Use the [homepage stage](homepage.md) for a live working surface when it helps. | Make the primary action available by touch and keyboard. Allow long filenames, identifiers and links to wrap. After completion or failure, the result and next available action should be easy to locate. |
| Library or data explorer | Use a [directory layout](measurements/directories.md). Place search, scope and filters above a compact list. Align comparable numeric fields on common edges and keep units near values. Give long names the flexible column. | Prioritize identity and the one or two fields people compare most. Keep other fields available through detail or a labeled table scroll region. Verify combinations of filters, empty results and returning from a record. |
| Calculator, estimator or planner | Group related inputs and keep their units and constraints visible. Place the main result and its interpretation alongside the form when space allows. Use the [calculator measurements](measurements/calculator.md) for grouping and emphasis. | Stack inputs in dependency order, followed by the result. Keep entered values across layout changes. Verify one known calculation, an input boundary and an incomplete value against the original. Preserve rounding and the source's qualifications. |
| Record detail and progress | Establish a clear return path, title and current status. Cluster related facts in a bounded column. Keep progress controls near the items they affect. Use [article and app layouts](templates.md) for reading and [workspace patterns](workspace.md) for task controls. | Open a record through a direct link and from a filtered list. Verify Back, refresh and stored progress according to the original behavior. Keep long labels readable and status understandable without color. |
| Documentation and account areas | Give instructions a readable text column. Align a code sample, its copy action and its result. For sign-in and settings, use the [account layout](measurements/account.md) and group validation with its field. | Let code scroll inside its own region. Verify that the copy action returns the exact underlying value. Keep help and sign-in destinations reachable when navigation collapses. |

Apply the [design tokens](../DESIGN.md) across these screens. Use the same heading scale for equivalent screens, the same quiet surface for related controls, and the strongest action style for the next meaningful step. Dense tools benefit from compact rows and a smaller heading than a marketing hero. Place illustration where it leaves the first useful input, result or record visible. When a mascot belongs in the brief, use the [working motion recipe](build-and-test.md).

## Preserve the full interaction

- **Input and transfer.** Keep existing file-picker, drop and paste paths if offered. Tie progress, per-item errors, retry and completion to the corresponding operation. Show a copyable result only once available. Distinguish fixed service limits from editable settings and local history from remote records.
- **Search and comparison.** Keep dependencies between filters, sort direction, pagination, units and missing-value treatment. Changing presentation must preserve which records qualify. A legitimate zero, a missing value and an empty result each need their own rendering.
- **Navigation and persistence.** Preserve meaningful URL fragments and query parameters, deep links, browser history and the original persistence rules. Keep selections intact when moving controls into a mobile drawer. Test reopening the drawer and resizing with a selection active.
- **Async and permissions.** Render idle, pending, success and recoverable failure where the original flow has them. Retain entered values after recoverable errors. Preserve the difference between an empty collection, an unavailable service and a signed-out user.

## Check the redesign against the original

Replay the mapped actions at desktop and phone widths. At 320 px, measure open popovers and horizontal overflow. Test a long label, a keyboard-only path, and the reduced-motion setting wherever motion carries feedback. Compare the actual resulting record, calculation, URL or restored selection. A visual match alone cannot verify these outcomes. Deliver the edited source or runnable local output, identify the screens covered, and distinguish verified interactions from any backend-dependent states represented locally.
