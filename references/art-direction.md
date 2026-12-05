# Art direction for a new project

For a Dusk recreation, use the measured section, its original wrapper and its documented motion. For an adaptation, start with three particulars from the brief: who is here, what they came to do and what they need to see before taking that action. Use those answers to choose the opening visual, section order and primary action. Carry Dusk’s type roles, colors, component geometry and interaction language through the result.

## Choose the first screen

| Project | What the visitor needs to see | What the action should do |
| --- | --- | --- |
| Software or developer tool | Show a real input and its output in the demo window. For a log explorer, open on a failed request and show the trace that explains it. | Open that example, run a query or start the actual setup flow. |
| Game | Open on a playable moment or a capture of the central mechanic. Keep controls legible over the scene. | Play the demo or visit the correct store listing. |
| Physical product | Show the item at a scale that reveals its shape. Use later views for construction, fit or use. A stepped landscape can frame the image. | Choose the real variant, inspect specifications or purchase. |
| Professional service | Lead with a representative deliverable, then show the work that produced it. Use a case study when its facts and imagery are available. | Start the relevant inquiry or booking. |
| Venue or local business | Show the actual place. Put the menu, visit details or booking availability within easy reach of the opening. | Get directions, check availability or reserve. |

## Compose and edit

- Give each section a question to answer. For example, a software hero can show the finished report, a middle section can demonstrate the import step, and pricing can explain the usage limit. Choose a visual that reveals something new at each step.
- Align adjacent headings, controls and lists to common edges. Use a wider illustration when the scene benefits from the extra room. Keep the primary action and its supporting text together when the layout stacks.
- Use supplied photos, genuine product screens or explicitly illustrative sample data. Give recognizable integrations their actual marks. Reserve a pixel mascot reaction for a meaningful event, such as a file finishing or a routine waking up.
- Write headings from the project’s vocabulary. In an invoice importer, “Review unmatched invoices” identifies the task; “Open review queue” describes the next screen. Verify numbers, endorsements, availability and destinations against supplied material.
- For a page that feels repetitive, compare the opening and middle sections side by side. Two similar screenshots may earn their space if the second exposes a different workflow. If both answer the same question, combine them or show the missing evidence.

## Inspect the running result

Start at desktop width and follow the primary action through to its result. Repeat at an intermediate width and on a narrow phone. Check the actual fold, the first useful content in the demo window, image cropping, and where a long label wraps. Scroll lazy images into view before checking them. Try the page once with keyboard input and reduced motion.

On a rendered page, the optional [browser visual check](../scripts/visual-check.js) can be evaluated in developer tools or through the project’s browser test runner. It reports failed image decodes for requested images and elements to inspect when the document overflows horizontally. Check flagged elements in context, especially intentional full-bleed scenes and off-canvas menus. Use the [component and interaction guide](component-guidelines.md) for focus, input, failure states and recovery.

These practices are adapted from Leonxlnx’s Taste Skill, revision `952435f63acece7d2fcb4b4d3c1786c1c43603e0`. [License](../licenses/taste-skill.txt)
