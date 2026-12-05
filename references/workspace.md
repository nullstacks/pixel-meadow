# The embedded workspace

Start with the [chat and inspector build steps](app-recipes.md#workspace-chat-and-inspector-tabs). Use the [switch recipe](app-recipes.md#switch-for-an-independent-setting) when adding routine controls.

Compare the [desktop window](views/workspace-desktop.webp) and [phone window](views/workspace-phone.webp). The website frame and the UI inside it have separate style systems. A screenshot of the desktop layout scaled to phone width misses the largest responsive change on the homepage.

## Window and canvas

| Layer | Assembly |
| --- | --- |
| Frame | Clip a near-white window to a 14 px radius. Put a blue-black shadow under it at 0, 40 px, 90 px blur, −30 px spread, 55% opacity. Behind the frame, three mascots peek from the upper right. |
| Title bar | 38 px tall, fill #f5f5f5, 14 px horizontal inset. Three 12 px discs with 8 px gaps use #ff5f57, #febc2e and #28c840. The centered title remains centered independently of the dots. The right hint uses 12 px Geist Mono and disappears at 520 px. |
| Desktop host | A native-size 1180 × 680 canvas scales uniformly from the top left to fit the window width. Internal layout before scaling measured 280 px bot rail, 580 px conversation and 320 px open inspector. Measure outer geometry after scaling and type sizes before scaling. |
| Compact host | Below roughly 760 px of **container width**, use a single full-width app view at scale 1. Window content height is the lesser of 640 px and 82svh. At the 390 × 844 sample the inner chat was 342 × 640. A back control opens the bot list, and the bot-name control gives access to its profile. |
| Typography | Scope Geist Variable and Geist Mono Variable inside the app. Use sentence case, compact rows and native app surfaces. The surrounding title bar belongs to the marketing page. |

## Inside the window

| Component | Anatomy and states |
| --- | --- |
| Bot rail | Toolbar with search and new-bot controls above a vertically stacked list. Rows carry a colored pixel avatar, name, preview, optional time, unread dot or amber waiting indicator. The selected row gets a filled background. Place account and connected-app controls at the bottom of the rail. |
| Conversation header | Show the current avatar/name together as the profile opener. On compact widths a separate circular back button sits before the bot identity. Keep the next action reachable even when the thread is scrolled. |
| Messages | Left and right message groups share a compact reading measure. Rich output includes a small structured table, copy affordance, status messages, per-message reply/menu controls and reactions. An approval request carries two discrete responses and a free-text alternative. |
| Composer | Keep the entry field and the add and dictation buttons docked below the scrollable transcript. Let multiline input grow within a capped height. Its accessible name follows the active bot. |
| Inspector header | Provide close/share actions above the avatar and editable identity. Present Details, Computer and Advanced as a tab list. Changing tabs replaces the panel body in place. The underlying thread remains in the pane beside it on desktop. |
| Details | Group routines with their schedule, paused state and independent switch. Below them place model selection, a small usage meter and reset information. Separate the caption from the value by weight and size. |
| Computer | Show a framed sample browser calendar with an address bar, date label and time-slot rows. Keep the mock screen within the inspector’s width. |
| Advanced | Use section labels and compact value rows for voice settings, bot identity, memory, skills and access. End with the bot-management actions. The tiny metadata and grouped rows obey the app’s type scale. |

For a site using this pattern, choose one credible sample conversation with a result and a decision. Preserve its state while the viewer opens the bot list or changes inspector tabs. For a visual-only deliverable, expose which areas are static. For a working demo, wire the controls represented in the requested flow to local sample data.

The desktop and phone measurements above come from the rendered shadow root. The source separates the [window host](archive/sources/home-window-7f19e9b5cd7d.css) and the [embedded app styles](archive/sources/home-window-app-e1ef1baf0382.css).
