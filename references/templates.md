# Secondary page templates

For implementation steps, use the [split download control](navigation-recipes.md#primary-action-and-split-download), [billing selector](landing-recipes.md#pricing-cards-and-billing-period), [docs search](app-recipes.md#search-filters-and-result-lists), [comparison table](app-recipes.md#comparison-or-results-table) or [account form](app-recipes.md#labeled-form-and-submit-action).

Use the [template contact sheet](views/templates.webp) to compare opening compositions. The homepage is centered and opens with a wide app window. Most inner marketing pages start with a left-aligned title and a short lead. Many use a shallow illustrated pixel strip to divide the introduction from the body. The shared inner content wrapper is 1208 px including 24 px gutters. Inner section intervals are 120, 92 and 76 px across wide, intermediate and small layouts.

## Downloads and pricing

| Surface | Composition and behavior |
| --- | --- |
| Download decision | Pair the system-specific installer and alternatives on the left with a pale-sky cloud card on the right. The cloud card contains a landscape with an overlaid bot, white status tag, heading, feature list and action. At 980 px it moves below the local installer. [Downloads](measurements/downloads.md) |
| Package list | Arrange an OS tile, package name, format, size and action in one rounded row. Highlight the detected system. At 640 px keep the icon and button spanning both rows, then move metadata beneath the package name. Keep sibling builds as independent links. |
| Phone download flow | Phone platform rows sit on white within a wash group. A sending form contains an email field and a button. A share control offers the same destination through the device. Preserve input, pending, success and recoverable failure states when connecting this pattern to a real service. |
| Requirements and commands | Pair system requirements with guided installation. Use monospace for commands, a dedicated copy action and inline feedback. Put long commands inside their own scrollable region. |
| Pricing route | Reuse illustrated tier cards, billing segments, feature rows and the cat from the homepage. Follow the cards with a lilac team panel that has its own action, factual explanation blocks and FAQ. Use actual plan data for ordering and emphasis. The yearly selector updates numbers, cadence and plan links together. [Pricing](measurements/pricing.md) |

## Documentation

| Component | Construction and adaptation |
| --- | --- |
| Index | Put the search in the introductory area and follow with a landscape divider. Three full-card entry links lead to starting topics. Below them, group topic links by subject. The index uses three, two or one track as space narrows. [Docs measurements](measurements/documentation.md) |
| Search | A 44 px sidebar capsule with a leading magnifier and trailing shortcut hint. On the docs index the search hero grows to 54 px high, up to 520 px wide, with 17 px text. Use 15 px type for a fine pointer, 16 px for coarse. Hide the hint on focus and on touch. Anchor a white results panel under the input. Each hit pairs a title with an excerpt. Use a 20 px radius and 6 px inset for the results panel, then 14 px radii and 10 × 12 px padding for result rows. Set excerpts in 13.5 px type and clamp them to two lines. Highlight matches in lemon. A query with no matches replaces the hits with a short recovery message. |
| Article shell | At wide sizes, center up to 1440 px with 32 px gutters. Use 240 px section navigation, flexible article and 200 px on-page contents, separated by 56 px. Keep the reading text within 45em, while tables, sample screens and next links can occupy the available article width. |
| Intermediate width | At 1180 px switch to a 216 px section rail and article with a 44 px gap. Move on-page contents above the article into a wash panel. At 820 px put search, section-jump disclosure, contents and article in one column. Phone navigation links grow to 44 px rows. |
| Article header | A small mono breadcrumb, balanced title at 36–56 px and short lead sit opposite a small tilted object illustration. The illustration reduces from 92 px to 56 px high on a small screen. Keep the earliest reading text close to the header. |
| Reading components | Use prominent pixel numerals for ordered instructions, white mini app screens inside tinted frames, paired example prompts in wash/lime, callouts, code/copy panels, connector chips and structured tables. Body copy is 17 px/1.65 on wide docs and 16.5 px on phones. Keep text selectable and wide tables horizontally usable. |
| Article exit | Pair previous/next links in wash cards with small mono direction labels, then a help line. Stack the cards and left-align both directions at 640 px. |

## Directories, guides and the calculator

The seven public hubs cover integrations, guides, glossary, routines, use cases, alternatives and tools. Hub entries use ordinary links. Search belongs to the docs experience. [Directory measurements](measurements/directories.md)

| Component | Construction and adaptation |
| --- | --- |
| Directory card | Put a pixel scene inside the top of a wash tile. Use 20 px outer corners, 12 px on the image, 10 px top/side padding and 18 px below. Align the title and summary an additional 8 px inside. Three columns change to two at 960 px and one at 760 px. Related cards in articles use a narrower two-column layout. |
| Guide and integration detail | Reuse the docs shell with a breadcrumb, article heading and illustrated opener. Below 1180 px omit the editorial right-hand contents rail and begin with the answer. Use a verdict panel for comparisons, a short definition for glossary entries and a specs list for actions or routines. [Article measurements](measurements/articles.md) |
| Editorial blocks | Step cards use responsive tracks with a 150 px minimum. Put paired before/after code blocks side by side. Use check rows with a narrow green icon column, a lemon estimate card with a large result, and contrasting pink/sky cards for paired pitfalls. Present related links as a small card grid or wrapping hub pills. On integration actions, place related operations in a compact link list with a final parent-integration link. |
| Comparisons and specs | Keep label and value aligned within their rows. Wide editorial comparison tables have a horizontally scrollable wrapper and a sticky label column. Switch paired editorial blocks into a reading sequence on small screens. |
| Calculator | Inside a pale-sky panel put six labeled numeric fields in two columns, a white results table and a smaller assumptions note. Inputs are 44 px tall with 12 px corners. At 760 px stack them. Keep units adjacent to the label so changes in hours, power, rate, hosting or maintenance cost have a clear meaning. [Calculator measurements](measurements/calculator.md) |

## Company, policy and entry surfaces

| Surface | Distinct components |
| --- | --- |
| About, contact, account deletion | Title/lead, illustrated strip, explanatory columns, wash contact panels and labeled rows. Stack label above value on small widths. Preserve working email or destination links. [Company measurements](measurements/company.md) |
| Changelog | Use an 860 px maximum release list. A 200 px sticky version/date rail sits beside release prose with a 40 px gap. Version numerals are 34 px Pixelify Sans, dates 12.5 px Geist Mono. At 980 px the header enters the normal reading order above the release. |
| Brand | Include light/dark logo examples with downloads, a twenty-character sprite collection, copyable palette swatches, three type specimens, landscape samples, a copyable description and usage examples. The phone grid uses three sprites per row and two swatches per row. [Brand measurements](measurements/brand.md) |
| Legal and security | A centered reading layout pairs a sticky contents rail with the policy text. At 980 px place contents above the text in a wash panel. The license summary uses a distinct lemon definition list. Subprocessor details use tabular data. Keep anchors, updated date and text hierarchy intact. [Policy measurements](measurements/policies.md) |
| Missing page | Center the empty-state artwork, heading, short explanation and recovery actions. Keep it inside the normal header and footer so the visitor can return through another entry point. |
| Phone pairing and sign-in handoff | The public URL without a pairing payload shows instructions and app links. The stylesheet also defines a wash card for a supplied code or account detail, a selectable mono code with .08em tracking, a copy button and timestamp. Long addresses can wrap anywhere. Treat payload-dependent screens as variants. [Phone measurements](measurements/phone.md) |
| Public account entry | The dashboard sign-in and signup screens use their own composition. A large illustrated left panel sits beside the form on desktop. On phone it becomes a 168 px art strip above the form. On desktop center a 400 px form in the functional column. Stack two 48 px provider buttons, a mono divider, labeled 48 px email field and full-width dark continue button. Login also exposes account recovery. Use the dedicated worksheet for the form and surrounding art at both widths. [Account measurements](measurements/account.md) |

The [inner-page CSS](archive/sources/pages-394087bc6114.css), [editorial CSS](archive/sources/seo-119c0024d27d.css) and [phone handoff CSS](archive/sources/phone-link-8303e2c2dec6.css) contain the deployed variant and breakpoint rules.
