# Portfolio: Angel Arreguín

Static multi-page portfolio for Angel Arreguín (product designer, Ecatepec, Mexico). Hosted on GitHub Pages: https://angeldes.github.io/portfolioUpdate/index.html (repo AngelDes/portfolioUpdate, branch `master`). No build step: plain HTML, one stylesheet, one small script.

Goal: a portfolio that sells. Minimal, modern, with personality. Written for hiring managers.

## Files

- `index.html`: homepage (hero, Now at JumpCloud, Selected work, More work, Resume, contact band).
- `jumpcloud.html`: JumpCloud case study. Currently all `[placeholders]`, waiting on real content.
- `lynit.html`, `polistat.html`, `conocimiento230.html`, `mapeodecisiones.html`, `befective.html`, `banortetrading.html`, `design-systems.html`: case studies.
- `site.css`: the single stylesheet for every page. This is the source of truth.
- `art.js`: builds the generated outlined-shape art (SVG) inside every `.art` element.
- `style.css`: legacy, no page links to it. Do not use. Safe to delete once the user agrees.
- `assets/{project}/x.png`: where real images go (`assets/jc`, `assets/polistat`, `assets/befective`, ...). `assets/if` has an unknown purpose; ask before touching it.

## How to work with the user

- Before acting on a request, state concerns and alternatives briefly. Do not just agree: the user asked for this to avoid bias. Separate what was asked from what you would choose.
- Decide together, then change. For visual or copy decisions, show options first (a preview or a short list) and wait for a pick.
- Flag trade-offs honestly, including for things already built.

## Brand and voice

- Brand is **"Angel Arreguín"** everywhere (logo, titles, footer). Never "Luis Angel".
- Sentence-case headings. Uppercase mono is allowed only for tags, status chips, table headers and meta (v3 design, 2026-11). No arrows on links.
- Numbers only for real sequences (process steps).
- Keep copy exactly as written unless the user asks to change it. Do not invent facts, metrics or claims.

## JumpCloud page: content rules

- Never name competitors or write comparisons with other products. Describe the feature on its own terms.
- The design system names Stratus (second era) and Circuit (current, AI-enabled) are approved for the JumpCloud use case. Do not use other internal names, internal tools or anything confidential unless the user says it is public; use descriptions instead.
- Screens must be redacted or representative. Check with the user before adding live prototypes or design system screens.
- Story so far (from the user, to be confirmed): the feature is Active Directory Integrations, an admin connects Active Directory to JumpCloud and chooses the source of truth per user (Active Directory, JumpCloud, or both). About three years of work in three chapters, one per design system era: the bridge (legacy design system), delegated authority (Stratus), cloud setup and attribute mapping (Circuit, with AI tooling). Handoff became shared ownership: the user shares a branch, frontend integrates it into production code behind feature flags in staging, and the user does acceptance testing. The user also introduced Cursor and Storybook to the team.

## Design system (in `site.css`)

v3 redesign (2026-11): fonts Bricolage Grotesque (say it), Instrument Serif italic (stress ONE phrase per heading, class `.accent`/`.shine`), IBM Plex Mono (tags, status, meta). FONTS_LINK: https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,800&family=Instrument+Serif:ital@1&family=IBM+Plex+Mono:wght@400;500&display=swap
Tokens (Palette C, 2026-12): `--chalk #FFFDF8` (bright paper), `--chalk-deep #F5F2EA`, `--ink #14151C`, `--mint #4DFFB0` (fills with ink text, or text on dark bands; never text or thin lines on paper), `--signal #FF4A1C` (dots and fills only), `--signal-lt #FF6A3D` (accent text on dark), `--cobalt #C8300A` (legacy name, now the deep signal for small accents on paper, about 5:1), `--marigold` is an alias of mint, `--mid #14151C` (work band), `--slate #5A5C6B`, `--line rgba(18,20,31,.16)`. Contact band is mint with ink text; footer is ink. The italic stress phrase is ink on a mint marker.
The "Redesign v3" block at the end of site.css overrides older rules; fold them together when cleaning up. Section tags: `<span class="tag">S.01 · Now</span>`. Status chip: `<p class="status status--live">In progress</p>`. Hero orbit is `orbit.js` + SVG in index.html. No dark mode yet.
Known gaps: new fonts could not be rendered in the build sandbox (fallbacks used), so verify real line breaks after pushing.

- Cobalt is the accent for text and links. Marigold is for fills only, always with ink text. Plum is for the dark contact band.
- Fonts: Gloock (display, `--font-display`) and Sora (body), loaded from Google Fonts. Instrument Serif is the fallback candidate; swapping is a one-line change to `--font-display`.
- Layout: `--measure 40rem`, `--wide 68rem`, `--gutter clamp(1.25rem, 5vw, 3rem)`.
- The serif display type is the one memorable element. Fewer boxes, more space.
- One load animation only (art fades in, then the hit cell fills). Respect `prefers-reduced-motion`.
- Contrast was checked: cobalt on chalk about 6.1:1, slate about 5.3:1, ink on marigold about 9.6:1, chalk on plum about 12.5:1. Re-check if colors change.

## Generated art

`<div class="art" data-cols="6" data-rows="5" data-hit="3,2" data-seed="11"></div>`

- `data-hit` is `column,row` (zero-based) of the one filled cell. `data-animate` plays the load animation. `data-align="end"` pins right.
- `.art--cobalt` makes the hit cell cobalt instead of marigold.
- Art doubles as an image placeholder. Each placeholder has an HTML comment with the exact `<img src="assets/{project}/...">` tag to swap in.

## CSS gotchas

- Specificity: `.art svg` appears later in the file and overrides `.hero-art svg`. Hero rules use `.hero .hero-art svg` for that reason.
- Mobile: header uses `white-space: nowrap`; the Resume link is hidden at 480px and below.

## Cache busting

Pages load `site.css?v=...`, `art.js?v=...` and `cursor.js?v=...`. GitHub Pages caches files for about 10 minutes and browsers keep them longer, so after changing any of those files bump the `v` value in every HTML file (search for `?v=`), otherwise visitors can see a mix of old and new.

## Workflow

- Work one section at a time on the homepage, then one case study at a time.
- Verify layout with a real browser at 1440 wide and about 390 wide. Check there is no horizontal overflow.
- Commit with clear messages. Do not merge old versions back in: the redesign is the source of truth.
- `.DS_Store` files are junk. Consider adding a `.gitignore`.

## Open items (unverified or undecided)

- Years of experience (resolved): 14 years in design, 12 in UX. Resume facts say both; "14 years, 8 companies" in the resume intro refers to the design career.
- Polistat dates ("2018 to 2019") are a placeholder guess.
- Lynit: "measurement framework the team still uses today" and the +40% / -25% / -35% / "~40%" figures are unverified.
- Four case studies show "Duration: Not specified".
- Mobile hero order (art sits between headline and intro) may be worth revisiting.
- Hero headline line breaks with the real Gloock font need checking on the live site; if it wraps to 2 or 4 lines, adjust the `5.5rem` cap in `.hero h1`.
- JumpCloud page needs: real feature name, problem, what was done, outcome, one metric, screenshots (representative only; detail is confidential).

## Planned order

1. Global pass: typeface (Gloock vs Instrument Serif), heading sizes, spacing.
2. Homepage sections: Hero (done), Now at JumpCloud, Selected work, More work, Resume, Contact.
3. Case studies: JumpCloud, Lynit, Polistat, then Conocimiento 230, Mapeo de decisiones, Befective, Banorte Trading.

## Open items added 2026-11-02 (remember these)
- Lynit: "30%" returning users and "framework the team still uses today" are unverified. Soften or confirm with the user before they stay (user said "we can wait", so do not change yet).
- Resume PDF download button is not added: needs the final PDF from the user, then link it from the Resume section and the contact band.
- JumpCloud dates: resume row says 2022 to now (from the user's CV chat); the case study says the feature work spans about three years. Notion bio said 2022 to 2024 (stale, March 2025).
- "14 years in design, 10 in UX/UI" is derived from the user's timeline (web designer from 2012, UI at Multiversidad 2014, full UX/UI from Utel 2016). Confirm if wording should change.
- Polistat: images and prototype video live in Notion (host blocked from the sandbox). Needs user export into assets/polistat/ before the "Add visuals" section can be replaced.
- Founding-designer story and "four engineering teams" from the CV chat are not on the site; ask which company they belong to.
- Phone number removed from the footer on purpose (privacy). Do not re-add.
