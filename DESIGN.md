# Design System: Pranay Krupakar Gajbhiye — Unified Atmospheric Sky & Companion Resume

## 1. Brand Foundation (Quant · Systems · Chess)
- **Positioning**: Quantitative Trader, Full-Stack Systems Engineer, and Founder of **Zorvain Street** & **BlackObsidian (AMC)** operating between Nagpur and Dubai.
- **Voice & Tone**: Calm, precise, evidence-first, and game-theoretic. Zero borrowed SaaS taglines, zero hype clichés ("Elevate", "Unleash", "Next-Gen"), zero emojis in UI copy.
- **Visual Direction**: An elevated, owned **Atmospheric Sky / Glass** system across all `(main)` routes (`/`, `/ventures/`, `/projects/[slug]/`) paired with a crisp, scannable, print-ready **Companion Resume** on `/tree/`.

## 2. Audience-Segmented Information Architecture
Each visitor type has a purposeful primary destination:
- **`/` — Consulting Clients & Technical Founders**: Hero positioning, audience router, interactive 3-pillar capabilities, live system showcase, 6-project asymmetric bento, ventures overview, tech stack, founder journey, and scoped project brief form.
- **`/ventures/` — Investors & Venture Partners**: Dedicated thesis and operating breakdown for Zorvain Street, BlackObsidian (AMC), and Devnovate UAE, risk-management architecture, and direct partner inquiry.
- **`/projects/[slug]/` — Technical Evaluators & Builders**: Full case study unified in the Air Sky/Glass system with bespoke generated visuals, architecture highlights, accessible category gallery filters, and next/previous project navigation.
- **`/tree/` — Recruiters & Hiring Managers**: High-density, ATS-aligned resume with one-click Print / Save PDF support and clear navigation back to `/` and `/ventures/`.

## 3. Color Palette & WCAG AA Contrast Across 4 Sky Modes
The user can switch atmospheric sky modes (`night`, `sunrise`, `day`, `sunset`), persisted via `localStorage` in `SkyContext`:
- **Night (Default)**: `#071730` → `#102e59` → `#184275` → `#214068`
- **Sunrise**: `#1d3259` → `#4a4c78` → `#8f5c68` → `#b57b65`
- **Day**: `#084396` → `#0e5eb5` → `#1e74c7` → `#3c8cd1`
- **Sunset**: `#161f47` → `#462d5c` → `#8a424d` → `#ad6540`
- **Glass Surfaces**: Protective dark-tinted glass (`rgba(6, 30, 68, 0.46)`–`rgba(20, 15, 40, 0.48)`) with `1px` hairline sheen ensures `#ffffff` primary text, `rgba(255,255,255,0.86)` secondary text, and `rgba(255,255,255,0.74)` metadata clear WCAG AA in every sky mode.
- **High-Contrast Light Islands**: Solid `#ffffff` surfaces (`AirShowcase`, `AirContactForm`, `AirFooter`) with `#14161a` ink and `#0a4ca8` focus/accent (`>= 7:1` contrast).

## 4. Typography System
- **Compressed Display (`.air-compressed`)**: `Barlow Condensed` (900, uppercase, tight leading `0.85`) for monumental identity statements (`PRANAY`, `FOUNDER`, `QUANT`, `ENGINEER`).
- **Editorial Sans (`.air-tnt` / `.air-body`)**: `DM Sans` (400–600) for section headings, UI controls, and comfortable body copy (`line-height: 1.6`).
- **Italic Serif Accent (`.air-cursive`)**: `Instrument Serif` (400 italic) used sparingly for brand wordmark and single-phrase rhetorical emphasis.
- **Technical Mono (`.air-mono`)**: `Space Mono` for indices, chess notation accents, and quantitative telemetry labels.

## 5. Accessibility & Motion Baselines
- Skip-to-content links on all routes; visible `:focus-visible` outlines tuned for both dark sky (`#ffffff`) and light island (`#0a4ca8`) surfaces.
- Minimum `44px` hit targets on primary/secondary buttons and mobile controls.
- Auto-rotating widgets (`AirPillars`, `AirShowcase`) pause on hover, pause on focus, provide manual controls, and disable auto-advance under `prefers-reduced-motion: reduce`.
- All bespoke project & venture visuals live locally in `public/images/` and `public/covers/` — zero external `picsum.photos` placeholders.
