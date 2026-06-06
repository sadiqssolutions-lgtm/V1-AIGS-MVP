# AI Global Solution — Design System

A premium, dark, futuristic design system for **AI Global Solution, LLC** — a vertically integrated AI workforce **EdTech** platform delivering training, technology, creative, and business-development services across five U.S. states, in partnership with **Edureka**.

This system elevates the brand's navy-and-gold identity into a confident, glass-and-glow aesthetic: deep navy canvas, gold as the brand signature, and a disciplined family of accents (teal, electric blue, violet, emerald) that each carry meaning. Three type voices — **Orbitron** (the machine), **Sora** (the human), **DM Sans** (the reader) — and a component library built to compose real product surfaces.

> **For the client:** the look here is a deliberate step up from the earlier light-corporate site. It keeps every brand fundamental (the circuit-brain mark, AI GLOBAL SOLUTION wordmark, "Powered by Edureka", YARI/AARI, the five states, WIOA, the 16-week bootcamp) but reframes them in a modern, high-credibility "AI company" surface. Open the **Design System** tab to browse foundations and components, and **`ui_kits/website/index.html`** for the full interactive site.

---

## Sources used to build this system

This system was reverse-engineered from the client's own materials. Explore them to go deeper:

- **GitHub repo (primary source):** `sadiqrimau/Ai-global-solution` — the production HTML/CSS/JS site (later compiled to WordPress + Elementor). The repo's `style.css`, `index.html`, and `CLAUDE.md` defined the original navy/gold system; `main.js` holds the interactions (scroll progress, animated counters, US-map dots, reveal animations).
  - URL: https://github.com/sadiqrimau/Ai-global-solution
- **Local codebase:** `aiGS/aiglobalsolution_v134.html` — a self-contained later iteration that introduced the **dark, futuristic** direction this system is built on (Orbitron/Sora/DM Sans, teal/blue/violet accents, glassmorphism, "big-bang" 3D intro, holographic cert panel, LMS/CRM dashboard mocks). This file is the closest expression of where the brand was heading; this design system cleans up and systematizes it.
- **Logos (in `assets/`):** `aigs-header-logo.jpeg` (circular gold-ring circuit-brain mark), `ai-global-logo.png` (full mark + wordmark on black), `aigs-logo-main.jpeg`, `yari-logo.jpeg` (navy figure on gold), `aari-logo.jpeg` (multicolor on white).
- **Screenshots (in `uploads/`):** the live "Our Network" page and the v134 home — used only as high-level visual reference.

*Live prototype referenced in the repo:* `https://ai-global-solution.lovable.app`. Client contact in the repo: 214-557-4982 · info@aiglobalsolution.org · partnerships krahmaan@aiglobalsolution.org. Operating states: **TX · VA · MI · GA · CA** (exactly five — never add a sixth).

---

## CONTENT FUNDAMENTALS

**Voice.** Confident, mission-driven, and plain-spoken. The brand speaks as an organization — **"we"** — to a reader addressed as **"you"** ("we have a pathway for *you*"). It is aspirational without hype: *economic empowerment*, *build the AI workforce of tomorrow*, *owning their future*. Outcomes are concrete (90-day employment follow-up, WIOA-eligible, stackable certifications), never vague.

**Casing & rhythm.** Headlines are **Title Case or sentence case**, short, and often split so a key phrase can be painted with a gold gradient: "Build the AI workforce **of tomorrow**", "One ecosystem. **Infinite impact.**", "Ready to transform **workforce development?**". Eyebrows above headings are **ALL-CAPS Orbitron** with wide tracking ("WHAT WE DO", "OUR NETWORK", "INVESTMENT").

**Terminology (use exactly).**
- **YARI** — *Youth Advancement & Reinvestment Initiative* (ages 14–21).
- **AARI** — *Adult Advancement & Reinvestment Initiative* (adults 18+).
- **Powered by Edureka** / *In partnership with Edureka* — always credited.
- **WIOA-eligible**, **16-week bootcamp**, **cohort-based**, **stackable certifications**, **workforce partners**, **participants**.
- The four services: **AI Workforce Training · Web Development · App Development · Digital Marketing**.

**Tone specifics.** First person plural for the org; second person for the reader. No emoji in copy. Numbers are a feature — lead with them (5 states, 2,400+ learners, 92% completion, 16 weeks) and set them in Orbitron. Calls to action are direct verbs: *Enroll Now*, *Become a Workforce Partner*, *Book a Discovery Call*, *Apply for this track*.

---

## VISUAL FOUNDATIONS

**Overall vibe.** Dark, premium, "AI company" — the feeling of a holographic console more than a brochure site. Everything sits on a deep navy canvas lit by soft colored glows.

**Color.** Canvas is navy from `#020B18` (abyss/footer) → `#0D1B2E` (page) → `#142236` (panels) → `#1A2E4A` (alt sections). **Gold** (`#E8A020`, bright `#F5C050`) is the single brand signature — CTAs, certification, premium moments. A meaningful accent family: **teal** `#00C9A7` = YARI/youth/growth, **electric blue** `#1B6EF3` = platform/tech/links, **violet** `#7C3AED` = AARI/adults/creative, **emerald** `#059669` = marketing/outcomes. Text is white at five opacities (100/75/55/40/25%) — never a separate grey. See `tokens/colors.css`.

**Type.** `Orbitron` for numerals, KPI counters, eyebrows and tech labels (uppercase, wide tracking). `Sora` for all headings and UI — tight, confident, −0.02em tracking, line-height 1.15, weight 700–800. `DM Sans` for body at 16px / line-height 1.75. Headings frequently use a **gradient-painted highlight word** (`.t-grad-gold` etc.).

**Backgrounds.** No photography in chrome — instead **radial "wash" gradients** (`--wash-hero`: blue glow top-right + teal glow bottom-left over navy), faint **particle/orb** blurs inside feature cards, and a low-opacity Orbitron **watermark** word. Imagery enters only through the logos and partner/initiative marks.

**Surfaces & cards.** The core surface is **glassmorphism**: `rgba(255,255,255,0.025–0.04)` fill, 1px `rgba(255,255,255,0.08)` hairline, `blur(8px)`, radius **20px** (cards) / **28px** (feature panels). Premium panels add a masked **aurora gradient border** (`.grad-border`). Cards often carry a 3px **program-colored top bar** (gold/teal/blue/violet/emerald).

**Elevation & glow.** Two stacked systems: black drop-shadows for lift (`--shadow` → `--shadow-xl`) and **colored glows** for energy (`--glow-gold/teal/blue/violet`). Hover on a card lifts it **−4px** and adds a faint brand ring; hover on the primary button lifts **−2px** and intensifies the gold glow.

**Borders & radii.** Radii scale 6 → 10 → 12 → 20 → 28px, plus 999px pills for tags, badges and outline buttons. Borders are almost always hairline white at 5–8% opacity; brand borders use gold at 25%.

**Press & interaction states.** Buttons translate up on hover (never down) and deepen their glow; outline buttons fill with gold and flip text to navy. Tags carry a **pulsing dot** (2s opacity pulse) to read "live". Focus on form fields lights a 3px **electric-blue ring**. Toasts slide in from the right.

**Motion.** Confident deceleration — `cubic-bezier(0.16, 1, 0.3, 1)` is the house easing; durations 0.18–0.45s. Entrances are fades + small upward translates. Decorative loops (spinning conic marks, drifting orbs, particle floats) are slow (6–12s) and subtle. All motion respects `prefers-reduced-motion`.

**Layout.** Centered container max **1240px** (wide chrome 1320px), gutter `clamp(20px,4vw,28px)`, section padding `clamp(56px,8vw,96px)`. Sticky nav with a collapsing "Powered by Edureka" strip and glassmorphic blur on scroll. Content is generous and grid-based (`gap`, never inline-flow).

---

## ICONOGRAPHY

The original site leaned on **emoji** (🎓 💻 📱 📣 ✓) and a few Unicode glyphs as icons — serviceable but inconsistent across platforms and at odds with a premium AI surface. **This system standardizes on [Lucide](https://lucide.dev)** — clean, open-source, 1.75px-stroke line icons that match the futuristic, technical tone.

- **Delivery:** CDN — `https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js`, then `lucide.createIcons()`. In markup use `<i data-lucide="graduation-cap"></i>`; in React the kit's `<Icon name="…" />` wrapper.
- **Sizing & color:** 18–24px at 1.75px stroke; **tint by program** (training=gold, web=blue, app=violet, marketing=emerald, youth=teal) so an icon's color reinforces meaning.
- **Common names:** `graduation-cap, code-2, smartphone, megaphone, award, users, map-pin, briefcase, rocket, handshake, check, check-circle, shield-check, calendar, phone, mail, send, diamond, arrow-right, sparkles`.
- **Logos are raster** (`.jpeg`/`.png` in `assets/`) and shown as-is. The AARI mark is on a **white** background — always place it inside a white-padded tile when it sits on navy. Never redraw a logo as SVG.
- **No emoji** in production UI or copy. Use Lucide; if a glyph is unavoidable, prefer a tinted Lucide equivalent.

> ⚠️ **Substitution flag:** Lucide replaces the original emoji icon set — a deliberate elevation, not a brand mandate. If the client has a preferred icon library, swap the CDN and `data-lucide` names.

---

## Fonts — substitution note

`Orbitron`, `Sora`, and `DM Sans` are loaded from **Google Fonts** via `@import` in `tokens/fonts.css` (the same families the source site used). They are not self-hosted in this project. To fully self-host, download the `.woff2` binaries and replace the `@import` with local `@font-face` rules. **Flagging this** so you can drop in licensed/self-hosted copies before production if required.

---

## Index — what's in this system

**Root**
- `styles.css` — the single entry point consumers link (`@import`s the token closure only).
- `README.md` — this guide. · `SKILL.md` — Agent-Skills front-matter for portable use.

**`tokens/`** — `fonts.css` · `colors.css` (navy, gold, accent family, ink, gradients, semantic aliases) · `typography.css` (three voices, fluid scale, gradient-text utils) · `spacing.css` (space scale, radii, shadows, glow, motion, `.glass`/`.grad-border`/`.container` helpers).

**`components/`** — React primitives (compiled into the runtime bundle; consume via `window.AIGlobalSolutionDesignSystem_4c117c`):
- `core/` — **Button** (primary/outline/ghost/teal/blue/violet · sizes · icons), **Tag** (program eyebrow + pulse dot), **Badge** (status / cert chip), **Card** (glass surface + accent bar + glow).
- `forms/` — **Input** (text/textarea, focus ring, error), **Select** (custom-chevron dropdown).
- `feedback/` — **Stat** (Orbitron KPI), **Toast** (glass notification).

**`ui_kits/website/`** — the flagship interactive recreation of the marketing site: `index.html` (router + toast host) composing `Home`, `Programs`, `Network`, `Contact` screens, plus `Nav`/`Footer` chrome and kit-local `primitives.jsx`. Click the nav to move between pages; submit the contact form to see a toast.

**`guidelines/`** — foundation specimen cards rendered in the Design System tab (Colors, Type, Spacing, Brand).

**`assets/`** — logos and brand marks.

---

## Using it

- **Throwaway/visual work** (slides, mocks, one-off pages): link `styles.css`, copy assets you need, and build static HTML with the tokens — or copy a `ui_kits` screen as a starting point.
- **Product/React work:** consume the compiled components from `window.AIGlobalSolutionDesignSystem_4c117c` (e.g. `const { Button, Card, Tag } = window.AIGlobalSolutionDesignSystem_4c117c`). Each component has a `.d.ts` props contract and a `.prompt.md` with usage.
- Want to extend the brand further? The GitHub repo (https://github.com/sadiqrimau/Ai-global-solution) and `aiGS/aiglobalsolution_v134.html` are the richest references — explore them to mine more real content, sections, and interaction patterns.
