# Svitlana Schumacher — Design System

Personal-brand design system for **Svitlana Schumacher**, a Ukrainian marketing mentor who runs **Media Buyer Level Up** — a paid mentorship program for targetologists (Meta/media-buying freelancers) built around Instagram content, cohort intensives, and 1:1/group coaching.

This system exists to design three surfaces consistently: **Instagram carousels**, **presentations/decks**, and a **website** — all sharing one visual language (colors, type, imagery) and one small set of reusable content primitives.

## Source material

- `uploads/Стилістика.pdf` (as `uploads/style-guide.pdf`) — the brand's one-page style sheet: 3 brand colors with hex values, 2 typefaces (with weight/tracking notes), and a page of real Instagram carousel screenshots (case-study results, program offer, testimonial, cover) plus reference photography. This PDF is the ground truth for every token in this system.
- No Figma file, codebase, or existing website was provided. No logo/wordmark file was provided either (see Iconography below).
- Client context found inside the PDF's screenshots: the mentee/case-study subject is `@eembracce.target` (Діана, таргетолог); the mentor's own handle is `@svitlanka_schumacher`. Program name seen in the source: **"Media Buyer Level Up 4.0"**, a 2-day + 8-week format.

## Products / surfaces

1. **Instagram carousels** — the primary content format (case studies, offers, testimonials, program covers). See `ui_kits/instagram-carousel/`.
2. **Website** — a single mentorship-program landing page recreating the same carousel narrative (hero → results → testimonial → offer → footer). See `ui_kits/website/`.
3. **Presentations** — no deck template was supplied, so no sample slides were built; the same tokens/components apply directly to any deck (see Frontend/Deck guidance in the core components).

## Components

Reusable primitives (no source UI kit/codebase existed, so this is a from-scratch set sized to what carousels/site/decks actually need — not a generic app component library):

- **Button** — pill CTA (`primary` / `inverse` / `outline` / `ghost`)
- **Badge** — uppercase micro-label pill (carousel eyebrows, tags)
- **StatBlock** — big italic Playfair number + Montserrat caption (results/case slides)
- **QuoteCard** — testimonial block (italic quote + byline)
- **SectionHeader** — eyebrow + italic display title + subtitle (section/slide openers)

See `components/core/` — each has a `.jsx`, `.d.ts` (props contract), and `.prompt.md` (usage).

### Intentional additions
None of the 5 components above map to an existing coded UI — they were authored from scratch because no component source (Figma/codebase) was provided, per the brand's actual content needs (carousels, site, decks), not a generic app inventory (no Input/Select/Dialog/Toast — this brand has no app surface).

## Content fundamentals

- **Language & voice:** Ukrainian, informal **ти**-form throughout ("Точка Б", "Твоя ціль", "Ділись в коментарях"). Direct, coach-to-coach address — reads like a mentor talking to one specific student, not a broadcast brand voice.
- **Structure:** Copy leans on before/after framing — "Точка А" → "Точка Б" — and concrete dollar figures as proof ("Заробіток ~1800$", "чек виріс до 450$"). Numbers are the credibility device, not adjectives.
- **Casing:** Headlines are short phrase fragments, not full sentences ("Масштаб для таргетолога", "КЕЙС", "ПОСЛУГИ") — often set in caps for carousel section labels, sentence case for longer headlines.
- **Emoji:** used sparingly and only as a punctuation accent on a stat, never decoratively — e.g. 📈 after a growth number, 🔥 after a case-study headline number. Never in headlines or button labels.
- **CTAs:** short, direct, first/second-person imperative — "Записатись на дзвінок", "Ділись в коментарях" (chatty, community-building — not generic e-commerce "Learn More").
- **Vibe:** aspirational-but-grounded "quiet luxury" mentor — sophisticated wardrobe photography (blazers, ties, glasses) paired with plainly-stated dollar outcomes. Confident, a little glamorous, never hypey/salesy in tone despite the money talk.

## Visual foundations

- **Color:** exactly 3 brand colors, used almost exclusively — cream `#F6F5E8` (primary background/text-plate color), charcoal `#424242` (text & elements), burgundy `#7F0713` (accent — used for both text accents AND as a full-bleed background on alternating slides). No other hues appear anywhere in the source. See `tokens/colors.css`.
- **Type:** Playfair Display **italic** for every headline (tight tracking, ~-0.02em) — always italic, never upright, per the source spec. Montserrat (regular/medium/bold) for all body copy and UI labels, same tight tracking. Display and body are the only two families; no monospace/script use. See `tokens/typography.css`.
- **Layout / backgrounds:** full-bleed solid-color slide backgrounds (cream or burgundy, alternating for rhythm) — no gradients, no patterns/textures, no illustration. Photography is full-bleed and desaturated/dimmed when used behind a burgundy cover slide (portrait at ~28% opacity, grayscale), otherwise shown as a clean rectangular crop next to text (never in a decorative frame).
- **Imagery:** editorial black-and-white portraits (blazer, tie, glasses — polished, professional) mixed with warm color travel/lifestyle photography (coastal Mediterranean scenes, lemons) — the two moods stand in for "serious business mentor" and "the life this business affords." No stock-photo gloss, no illustration, no icons-as-imagery.
- **Buttons/badges:** always fully pill-shaped (`--radius-pill`); cards and image crops use modest rounding (`--radius-md`/`--radius-lg`), never sharp corners, never heavy rounding.
- **Shadows:** minimal — a hairline card shadow at most on cream surfaces; burgundy surfaces use no shadow, relying on flat color contrast instead.
- **Motion:** the source is static (PDF + screenshots) — no animation reference exists. Tokens define only simple, fast (140–220ms) ease-standard transitions for hover/press states; nothing bouncy or elaborate.
- **Hover/press:** buttons darken (burgundy → `--burgundy-dark`) or lighten subtly (cream chip); no scale/shrink effects observed or implied.
- **Borders:** hairline dividers only (`--border-subtle` at ~14% charcoal), used to separate stacked stat rows — never a colored left-border card accent.
- **Transparency/blur:** used only for the dimmed cover-slide photo treatment and for translucent quote cards on burgundy surfaces (`--surface-card-on-inverse`); no blur/glassmorphism.

## Iconography

**No icon system, icon font, or icon SVGs were found in the source material.** The carousels rely entirely on typography, color, and photography — no icons appear anywhere in the PDF. Emoji (📈🔥) are used sparingly as inline accents in copy, not as UI icons. If a UI surface genuinely needs a functional icon (e.g. a chevron on `Button`), default to a plain typographic glyph (as done on the `Button` "→" in the offer CTA) rather than introducing a new icon system — flag any real icon need to the user before adopting a library.

**No logo or wordmark file was supplied.** Wherever a mark would go, the brand name is set in plain type (Playfair Display italic) — see `guidelines/brand-wordmark.html`. Do not draw or approximate a logo.

## Index

- `styles.css` — root stylesheet (imports all tokens + fonts)
- `tokens/` — `colors.css`, `typography.css`, `spacing.css` (+ radii/shadow/motion), `fonts.css`
- `assets/images/` — 5 photos from the source PDF (2 B&W editorial portraits, 1 color travel portrait, 1 burgundy cinema-seat mood shot, 1 lemon/coastline lifestyle shot)
- `components/core/` — Button, Badge, StatBlock, QuoteCard, SectionHeader (+ `core.card.html` showcase)
- `guidelines/` — foundation specimen cards: color (primary/neutral/semantic), type (display/body/tracking), spacing/radii, brand (photography grid, wordmark)
- `ui_kits/instagram-carousel/` — 4-slide swipeable carousel recreation (cover, stats, quote, CTA)
- `ui_kits/website/` — single-page mentorship-program landing page
- `SKILL.md` — portable skill file for using this system in Claude Code
