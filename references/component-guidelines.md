# Designing a component the project needs

For a catalog component, start with its build steps in [navigation and actions](navigation-recipes.md), [landing components](landing-recipes.md) or [app components](app-recipes.md). Use this guide when extending a pattern to a new task.

Start with the task someone must complete. Identify the data available, the decision or action, and the result the user should see. Check the target project for a component that already handles that behavior. Reuse it where it fits. When the task calls for a new component, design and implement it as part of the requested flow. A project can need an uploader, permissions editor or activity log even though the Dusk catalog has no matching specimen.

## Work from the closest Dusk pattern

Pick the surface first. Marketing content uses the page typography and generous spacing. A control inside the embedded workspace uses the denser app treatment. Use [DESIGN.md](../DESIGN.md) for roles and [the component measurements](index.md) for the nearest comparable surface. Carry over the relevant type, spacing, nested corners, focus and pressed treatments. Let the new component’s contents determine its height and responsive breakpoint.

**Example — a file uploader inside the workspace.** Start from a white inset panel on a wash surface. Show a labeled file picker and the project’s supported file types. A selected file gets a compact row with its name, size and removal action. During upload, keep the filename visible and show progress if the API supplies it. If the request fails, preserve the entry and offer retry. On a phone, allow a long filename to wrap and keep the row action reachable. This is a project-specific extension of the visual system.

## Apply Vercel’s Web Interface Guidelines

Use the relevant rows when building a component or reviewing an existing one. The checks below adapt Vercel’s guidance to Dusk surfaces. Source reviewed December 5, 2026: `https://vercel.com/design/guidelines`.

| Concern | Implementation or review check |
| --- | --- |
| Interaction | Use native links for destinations and buttons for actions. Give a drag target a keyboard and tap alternative. In a modal, move focus inside, keep it there while open and restore it to the opener on dismissal. A sticky bar should leave the focused control visible. |
| Input and forms | Associate the label with its field. Support paste and autofill. Use at least 16 px input text on phones and preserve browser zoom. Retain entries on failure, show the correction beside the field and focus the first invalid field on submission. Prevent duplicate requests while a save is pending. |
| Motion | Anchor a disclosure’s transition to its trigger and allow an immediate reversal. Prefer opacity and transforms. Under reduced motion, present the final state immediately. Give people a way to pause sustained decorative movement. |
| Layout | Try the longest real label at phone, laptop and wide desktop sizes. Let fields wrap or stack before actions collide. Give compact icons a larger target, aiming for at least 24 px on desktop and 44 px on mobile. |
| Content and copy | Name the outcome in action labels, such as “Upload files”. Give empty results a way forward. Pair a status color with readable text. Format sizes, counts and dates for the user’s locale. |
| Visual design | Check focus and text contrast on the actual background, including illustrated surfaces. Keep the panel’s inner radius smaller than its outer radius. If a pale wash hides keyboard focus, add a clearly visible focus ring. |
| Performance | Reserve space for artwork and previews before they load. Load offscreen illustrations lazily. For a large collection, measure scrolling and typing with realistic data before choosing pagination or virtualization. |

## Review the finished flow

Exercise the user’s task from its normal entry point. For the uploader, choose a file with the keyboard, submit it, retry a failed request and verify the success state. Repeat at a narrow width with a long filename. For other components, test the equivalent transitions that their actual data and operations support. In a review, identify the affected component, the user-visible failure and the smallest change that resolves it.
