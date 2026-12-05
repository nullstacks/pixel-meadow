# Measurement index

Desktop values use a 1440 × 900 CSS-pixel viewport. Phone values use 390 × 844 with touch emulation. Both use Chromium, loaded web fonts and reduced motion for stable resting geometry. The audit sampled 57 public URLs. The sitemap listed 298 distinct paths. All 298 sitemap entries were also checked in their served HTML. All 1,060 structural class names collected from their main content also appeared in the HTML of at least one browser-sampled page. Repeated entries are documented by template. This comparison covers structural vocabulary. Interaction states and content variations are documented where separately observed.

Open one sheet for the component you are building. Read the visual recipe first, then use the measured fragment to resolve a dimension or compare the two viewport states.

| Sheet | Rendered examples |
| --- | --- |
| [Chrome](measurements/chrome.md) | `/` |
| [Home](measurements/home.md) | `/` |
| [Pricing](measurements/pricing.md) | `/pricing` |
| [Downloads](measurements/downloads.md) | `/download` |
| [Documentation](measurements/documentation.md) | `/docs`, `/docs/getting-started`, `/docs/account-and-billing`, `/docs/bots`, `/docs/computer`, `/docs/dusk-cloud`, `/docs/faq`, `/docs/files-and-apps`, `/docs/group-chats`, `/docs/memory`, `/docs/phone`, `/docs/privacy-and-data`, `/docs/routines`, `/docs/tips`, `/docs/troubleshooting`, `/docs/your-own-server` |
| [Directories](measurements/directories.md) | `/integrations`, `/alternatives`, `/glossary`, `/guides`, `/use-cases`, `/routines`, `/tools` |
| [Articles](measurements/articles.md) | `/agents-when-laptop-closed`, `/alternatives/chatgpt-agent`, `/for/ecommerce`, `/glossary/agent-memory`, `/guides/what-is-mcp`, `/integrations/airtable`, `/integrations/airtable/create-records`, `/integrations/asana/create-task-comment`, `/routines/github-issue-triage`, `/use-cases/daily-briefing`, `/vs/openclaw-vs-hermes-agent` |
| [Account](measurements/account.md) | `/dashboard/`, `/dashboard/login`, `/dashboard/signup` |
| [Calculator](measurements/calculator.md) | `/tools/always-on-cost` |
| [Brand](measurements/brand.md) | `/brand` |
| [Company](measurements/company.md) | `/about`, `/contact`, `/delete-account`, `/changelog`, `/404` |
| [Policies](measurements/policies.md) | `/privacy`, `/license`, `/acceptable-use`, `/subprocessors`, `/security`, `/terms`, `/cookies`, `/refunds` |
| [Phone](measurements/phone.md) | `/m/pair`, `/m/signin` |

Compare the [desktop](views/homepage-desktop.webp), [phone](views/homepage-phone.webp) and [inner-page compositions](views/templates.webp) alongside the relevant measurements.

## Source map

The shared shell, homepage, inner pages, editorial articles and phone handoff each load a different combination of stylesheets. Use the saved stylesheet for breakpoint rules and state selectors. The tables record the resting cascade on the date of the audit.

- [dashboard/assets/index-BbGEh1E9.css](archive/sources/index-BbGEh1E9-be0d0243e19d.css)
- [home-window.css](archive/sources/home-window-7f19e9b5cd7d.css)
- [home.css](archive/sources/home-3d59315a64f9.css)
- [motion-kit-v2.css](archive/sources/motion-kit-v2-314fbd6c4be8.css)
- [pages.css](archive/sources/pages-394087bc6114.css)
- [phone-link.css](archive/sources/phone-link-8303e2c2dec6.css)
- [seo.css](archive/sources/seo-119c0024d27d.css)
- [site.css](archive/sources/site-12a207b84609.css)
- [Workspace UI skin](archive/sources/home-window-app-e1ef1baf0382.css)
- [Home control behavior](archive/sources/home-b0fab569c8e3.js)
- [Public brand guide](https://dusk.bot/brand)
- [Sitemap families](archive/sources/sitemap-95d2ec66136c.xml)

The signed-in service, user data, installation results and live account transactions fall outside the public website sample. A mobile viewport changes layout. Platform detection can also change copy, icons and download choices independently of width.
