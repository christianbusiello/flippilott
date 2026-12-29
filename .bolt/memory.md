# Project memory

## Product intent & audience

- FlipPilot — SaaS for clothing resellers selling on Vinted, Depop and eBay. Slogan: "Buy smarter. Sell better."
- Current phase (v1, feature-maximized): landing page, dashboard with KPIs + multiple charts, inventory CRUD + CSV export, wholesale bundle analyzer, EN/IT UI.
- Planned later phases: authentication, permanent database (Supabase), wholesale supplier directory, AI listing generator, paid subscriptions.

## Brand personality & voice

- Premium, modern, professional SaaS tone; minimalist branding.
- Professional but reseller-practical (profit, ROI, margins are the core language).

## Visual design & UX direction

- Dark navy background with emerald green accents throughout (accidentally removed once, restored on request — treat palette as fixed).
- Clean sidebar navigation on desktop; hamburger menu with content rendering inside the shell on mobile.
- Mobile usability is a priority: inventory uses table view on desktop, card view on mobile.
- Dashboard charts: interactive bar chart (revenue vs profit, 6 months, hover tooltips) plus a donut chart of sales by category; recent-sales list with per-item profit; metrics for average margin, total invested in sold items, best category.
- Landing: hero + "how it works" 3-step section + marketplace strip (Vinted, Depop, eBay) + features + pricing; entry animations on app load and page transitions; auth CTA buttons disabled with "coming soon" notice rather than dead links.
- Polish layer: custom scrollbars in brand tones, green text selection, fade transitions between pages, micro-interactions (hover, chart tooltips).
- Language switching (EN/IT) is a first-class UI pattern: globe-icon toggle on the landing page next to auth CTAs, plus sidebar and settings switches inside the app; selection persists in the browser across visits.

## Decisions, constraints & rationale

- Stack: React + TypeScript + Tailwind (Vite), lucide-react icons, `@/` path alias per `.bolt/prompt`.
- Persistence via browser localStorage for v1; no Supabase, paid APIs, Stripe, or marketplace integrations yet.
- Code kept modular (pages, calc logic, translations) specifically so Supabase can slot in without a rewrite; translation layer supports EN/IT, with language preference stored client-side.
- Pricing fixed: Free €0, Pro €9.99/month.
- Wholesale Analyzer computes investment, revenue, profit, ROI, and break-even (price/item and items to sell); ROI shown with a color-coded visual progress bar (green/red); bundles can be added to inventory as tracked lots.
- Profit calculations are automatic from purchase price, selling price, and additional expenses; item status is available/sold.
- Inventory has header KPIs (stock value, total profit) and CSV export for Excel.
- Workspace seeds clearly labeled demo data ("Demo" badge + amber banner) with one-click removal; settings page discloses localStorage-only storage and offers a reset.
- User favors maximal feature-richness and visual polish ("miglioralo al massimo / abbellire le grafiche") — lean toward enriching rather than minimal edits.

## Open questions & assumptions

- Chart reflects last 6 months from inventory sell dates — month range/window may need user confirmation.
- Wholesale Analyzer sell-through percentage is an estimate; no saved assumptions or presets yet.
- Authentication UX (where to gate, which provider via Supabase) is undecided until the auth phase.
- Layout bugs around page content rendering inside the shell were fixed late in v1 — verify responsiveness on more screen sizes, especially with the new dashboard sections.
- No live UI click-through testing was possible; interaction polish may need iteration.
- File delivery happens via the editor's export; CSV export is generated in-app from the Inventory page.