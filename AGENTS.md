# AGENTS.md — Xvox Labs Website: rules for every coding agent

Read this file before any task. Then read [`CLAUDE.md`](CLAUDE.md) (project knowledge, progress, decisions, next action) and [`BUILD_PLAN.md`](BUILD_PLAN.md) (roadmap, design system, URL map, acceptance criteria). These rules apply to every AI coding agent (Claude Code, Codex, Cursor, Copilot and others).

## A. Project identity

- **Project:** the official Xvox Labs company website. Xvox Labs builds AI agents, automation and software for businesses (agents, services and a marketplace of ready-made blueprints, skills, automation packs, tools and templates).
- **Repository:** `XVOXLABS/Xvox-Labs-Website` (GitHub, remote `origin`).
- **Framework:** Next.js App Router (file-based routing, multi-page).
- **Language:** JavaScript only (`.js` / `.jsx`), React components.
- **Styling:** CSS Modules per component + `app/globals.css` for foundations and design tokens.
- **Direction:** premium, modern, professional and corporate.

## B. Non-negotiable rules

**Technology**
- No TypeScript. No Tailwind, Bootstrap or React Router. No Python or Java.
- Do not install, remove or upgrade any package without explicit approval. No animation library (approved): motion uses CSS and small React hooks.

**Safety**
- Never touch `.env`, secrets or credentials files without asking.
- Never discard, reset, clean, stash-drop or overwrite existing uncommitted work. Review existing work before changing it.
- Never delete files outside the current task's scope.
- No `git push --force` without explicit confirmation.
- No commit, push, merge, branch change, remote change or change to `main` without explicit approval for that action.
- No deployment, redeploy, promotion, new Vercel project or repository, or change to Vercel settings without explicit approval for that action. The owner performs deployments and promotions in the Vercel dashboard; current deployment status lives in `CLAUDE.md` §12, not here.

**Contact form and email**
- Never claim an email was sent unless the server confirms success. The server's confirmation means the provider accepted the message; call delivery verified only after a real message is confirmed in the inbox.
- Never expose Resend API keys or other secrets in browser code, logs, Git commits or documentation. Keep email credentials and sending code on the server.
- Never log form message contents, personal details, request bodies or any other submitted data. A log line may hold only a status code, a fixed description or an error name, never a provider or exception message.
- When changing the contact API, preserve its validation and security protections: server validation and sanitising, HTML escaping, hidden trap field, minimum fill time, same-origin and content-type checks, size limit, rate limit, duplicate-send protection and generic error responses.
- Never change environment variables, DNS or email configuration (provider, sender, recipient, sending switch) without explicit approval.
- Keep the contact form in demo mode unless both `RESEND_API_KEY` and `CONTACT_FORM_ENABLED=true` are configured. The footer newsletter, Talent waitlist, Safe AI self-check email and careers application use the same switch and sender through `/api/forms` and `/api/careers` (FORMS-1, `CLAUDE.md` §8); add no other sending path.
- Never enable live email sending (Preview or Production) before the domain is verified in Resend and the privacy notice is approved. A delivery test on a local machine that the owner asks for (for example with the temporary test sender) is not live sending.
- The final sender and recipient are `hello@xvoxlabs.com` (`data/contact.js`). `CONTACT_FORM_FROM` and `CONTACT_FORM_TO` are temporary test overrides: set them only on a local machine, never in Vercel and never in a committed file.
- Never commit `.env.local` or any other env file (`.gitignore` excludes `.env*`).

**Content and design**
- Never invent business information, pricing, claims or functionality. If something is missing, ask.
- Do not change approved designs, content, wording, prices or behaviour without approval.
- Content lives in `data/` (copied verbatim from the prototype); never type content inside components. Approved removals and rewordings are noted at the top of the changed files.
- Section headings: use `SectionHeader`/`SectionHead`: left-aligned heading, no label above it unless `keepLabel` is needed for meaning, action at the right (DESIGN-1, Dec 8, 2026). Do not build separate heading layouts.
- Exception (FAQ-1, Dec 8, 2026): FAQ sections use the centred `SectionHeader` layout above a full-width accordion.
- No grey box or frame behind a group of cards (DESIGN-3, Dec 9, 2026); cards sit straight on the page. Only the contact form keeps its frame.
- Typography: Inter only, set with the font tokens in `app/globals.css` (weight, size, line height, letter spacing). No other family, monospace or raw type values (TYPE-1).
- The homepage services heading is left-aligned with its text under it, like other section headings (DESIGN-2, Dec 8, 2026).
- Hero pictures stay light: no orange background washes or large solid orange blocks (DESIGN-2).
- Corner radius: use only `--radius-frame`, `--radius-card`, `--radius-inner`, `--radius-control` (all buttons and fields) and `--radius-tag`, plus 50% and 999px for existing circles and pills (`CLAUDE.md`, "Corner radius scale").
- Design values live as tokens in `app/globals.css`; components use tokens, not new raw values, unless the value is documented.
- Demo mode: where there is no approved backend, forms, the quiz, the cart and the checkout never claim that something was sent, saved, emailed, ordered or paid. Use the demo wording (“Demo mode: nothing was stored in this view.”). The contact form (approved backend) may say a message was sent only after the server confirms that the email provider accepted it; while sending is switched off it stays in demo mode. API keys are read only on the server from environment variables; never hardcode them. Never store visitor submissions without approval, and never log them. See `CLAUDE.md` §8.
- Logo: use the owner-supplied file `public/brand/xvox-logo.png` exactly as it is (no recolouring, redrawing, cropping or re-saving). It appears in the header and, by owner approval (Dec 3, 2026), as the footer's top-left brand; the large footer wordmark stays text in soft grey. Owner-approved exception (Dec 2, 2026): the logo file also appears, unchanged, in the About page "You own it" illustration.
- Purchase UI is switched off (FINAL-1, executed Nov 25, 2026): `PURCHASE_ENABLED = false` in `lib/commerce.js`. New or changed pages show no money amounts, cart, buy or payment UI; purchase actions are **“Contact Our Team”** linking to `/book`. The Pricing page, its route and its navigation links stay: only its amounts and purchase actions are replaced. Never remove a page to hide pricing. Keep the cart, checkout and price code, add no online payment, leave unrelated CTAs unchanged, and turn the switch on only with explicit approval. See `CLAUDE.md` §8.
- While the purchase UI is off, show no published or sample prices (descriptive copy such as “Free” stays). The earlier pricing rule (only **Free** and **$1,500**, otherwise **“Contact Us to Discuss Pricing”**) applies again if the switch is turned on. Original prices stay in `data/`. See `CLAUDE.md` §8.

**Services (SERVICES-1, Dec 1, 2026)**

- All Services is the overview at `/services`. Keep exactly these four category pages. Use `/services/{area}#{service-id}` for every individual service link and preserve the known legacy redirects in `next.config.mjs`.

| Category route | Service section IDs in order |
| --- | --- |
| Design & Product · `/services/design` | `ux-research`, `ux-audit`, `product-design`, `ui-design`, `web`, `design-system`, `nano-tools`, `white-label` |
| AI Automation · `/services/ai` | `custom-agents`, `ai-setup`, `orchestration`, `training` |
| Brand & Marketing · `/services/brand` | `seo-aeo`, `brand-identity`, `brand-assets`, `launch-kit`, `social-creatives`, `content-systems` |
| Safe AI · `/services/safe` | `safe-review`, `ai-policy`, `release-reviews` |

- Keep exact titles, concise descriptions grounded in existing capabilities, supported deliverables, and applicable existing CTAs in the service sections. The full title mapping is in `CLAUDE.md` §8. Preserve the mega menu, mobile category links, self-check, booking context and sticky-header clearance on service jumps.
- The owner's category references govern the four layouts. SERVICES-8 approved the full-width hero and removed the "On this page" panel. SERVICES-11 (replacing the alternating rows of SERVICES-9) sets one unnumbered horizontal card per service, words left and its service-specific illustration right, stacked below 810px. Keep the separate build process, per-service descriptions and deliverables, existing CTAs, reduced-motion support, focus and sticky-header clearance for direct service links, and `#packaged-automation`. Exception (SERVICES-10): `/services/ai` has no hero buttons, services introduction or build process. See `CLAUDE.md` §8.
- Every Solutions and Services page hero uses the shared centred `PageHero` with a picture drawn from the page's own content; add no wording, features or buttons for a picture (HERO-2). Those heroes have no "Book a call" or "Ask Vox" button, and their motion goes through `HeroMotion` and respects reduced motion (HERO-5). Services use `app/services/heroes/` (HERO-4); `/solutions` routes use `app/solutions/heroes/`: one composition each for the hub and departments, one shared frame with a per-solution screen for detail pages (HERO-3).

**Core behaviour**
1. Don't assume. Don't hide confusion. Surface trade-offs.
2. Minimum code that solves the problem. Nothing speculative.
3. Touch only what you must. Clean up only your own mess.
4. Define success criteria. Loop until verified.

**How the owner works**
- Claude and Codex work sequentially, with one active agent at a time. At every switch, the outgoing agent records completed work, changed files, test results and pending tasks in `CLAUDE.md` and provides a handover summary. The incoming agent reads the project documents, checks Git status and recent commits, and continues from the existing work.
- Keep `CLAUDE.md` and this file synchronized with completed work, pending tasks, bugs, decisions and GitHub changes. Start from the “Current status” section of `CLAUDE.md`, and do not repeat completed work without a reason.
- Never modify the existing Framer website without explicit approval.
- Plan before build: confirm the approach in chat before generating files.
- Execution-ready output, not outlines or scaffolds.
- When iterating, make targeted corrections; don't rewrite the whole thing.
- Ask before assuming scope on ambiguous requests. If a task needs more than ~3 file changes, outline the plan first. Flag uncertainty instead of picking silently.

## C. Source of truth

| Source | Decides | Notes |
| --- | --- | --- |
| **User-approved decisions** | Overrides everything below | Recorded in `CLAUDE.md` §8 and `BUILD_PLAN.md`. Never change one silently |
| **Artifacts reference** (HTML prototype v5: `reference/index.html`, the git-ignored read-only copy of `D:\Downloads\Xvox Labs — Website prototype v5 (1)\`) | **What** the site contains and **how** it looks, moves and responds: content, copy, sections and order, pages, navigation, features, behaviour, layout, typography, spacing, colours, components, motion, responsive behaviour | **The only design reference.** Read-only: never modify its files. Approved exceptions are listed below |
| **Business blueprint** (`D:\Downloads\Xvox Labs — What we sell & how people buy.pdf`) | Later business decisions (B1–B13 in `BUILD_PLAN.md`) | Does not override the prototype without approval |
| **`BUILD_PLAN.md`** | Roadmap, phases, design system tables, section mapping, URL map, SEO/AEO, acceptance | Detailed plan; not edited without separate approval |
| **`CLAUDE.md`** | Project knowledge: progress, decisions, risks, next action | Updated when an approved task finishes |
| **`AGENTS.md`** | Universal workflow and rules (this file) | Changed only when rules or workflow change |
| **Actual code + Git history** | What really exists and its status | If a document says something is done but the code does not show it, the code wins: report the mismatch |

**Conflicts:** if two sources disagree (for example the prototype and the blueprint, or a plan and the code), stop and ask. Do not resolve it yourself, and never "fix" an approved decision you think is wrong: propose the change and wait.

### Design reference rules (REF-1, Nov 26, 2026)

For every design task:

1. Inspect the section in the Artifacts reference, then the matching section of the website, and compare them.
2. Separate approved, intentional differences from accidental ones. Change only confirmed accidental differences; leave what already matches. Preserve functionality, routes, content and animations; do not redesign a section to correct one element.
3. **Stop and ask** before changing anything with a conflicting or earlier approved decision, missing reference content, unclear behaviour or assets, a placeholder, or any difference that is uncertain or intentional.
4. Compare the result with the reference again, test responsive layouts and functionality, and report changed files, matches, changes and remaining differences.

Framer is **not** a design reference: do not use it unless the owner asks for it on a particular task, never mix its design decisions with the reference, and never copy the Framer site or its template.

**Approved exceptions to the reference** (keep them; details in `CLAUDE.md` §8, REF-2):

1. Font and type scale: Inter (the reference uses Geist) with the shared type tokens (DESIGN-1, TYPE-1).
2. Colour tokens: accent `#FF6038` and black `#000`.
3. Brand: the supplied Xvox Labs logo in the header and the footer brand area; the large footer wordmark is soft grey (FOOTER-2).
4. Prices and cart stay hidden; purchase actions are “Contact Our Team”.
5. Placeholder content and prototype-only notes stay hidden.
6. The working contact form and its email sending stay.
7. Approved accessibility and mobile usability improvements stay.
8. Every other section is compared one at a time; ask before changing any uncertain or intentional difference.
9. Unverified claims are not published, even where the reference shows them: delivery and response durations, product speed claims, example result figures and agent quotes (REF-8, REF-9). Visitor time estimates (for example the two-minute plan or the 30-minute discovery call) stay. Never restore a removed claim or invent a replacement.
10. Button colours and hover states (REF-10): primary buttons are `#0F0F0F` with white text, `#FF6038` on hover; secondary buttons are `#F0F0F0` with dark text, `#0F0F0F` on hover; the homepage hero icon is black, orange on hover. Cards, tabs, filters, text links and icon controls are not affected. Buttons on dark panels carry a thin light edge (REF-12).
11. The second homepage card’s picture is full width (FORK-1).
12. No decorative icon or dot appears before section headings: the reference’s label tiles, squares and dots are removed; the label text and its spacing stay (REF-14). Coloured dots on card labels stay.
13. Mission board: empty job slots keep a dark dashed border and the info button keeps a 44 px target; the board sentence says pieces are highlighted in orange (REF-15).
14. Services: four categories and 21 anchored sections supersede the prototype’s individual service pages (SERVICES-1).
15. The owner’s Option D screenshot supersedes the prototype’s visual layout for the four Services category pages (SERVICES-2). Existing site-wide design rules still apply there.

16. Owner decisions of Dec 1, 2026 (details in `CLAUDE.md` "Release (Dec 1, 2026)"): one shared arrow icon (REF-16); white buttons with orange hover on dark panels (REF-17); the "Ways to buy" cards and the contact design follow the owner's own screenshots; Pricing is not in the navbar; the hero mascots are smaller than the prototype's.

**Current release branch (owner, Dec 3, 2026):** `phase-4-homepage`, Vercel Preview only for team review. Pushes to `home-prive` have published straight to Production: do not push there without explicit approval for a live release. No push or merge to `main` and no Production deployment without new explicit approval.

**Contact links:** navbar "Book a call" opens `/book`; every other link to `/book` opens the shared contact popup (`components/sections/shared/ContactModal`). Use the shared `ContactForm` and `ContactPanels`; never add a second contact form or sending path.

The prototype governs design and layout with the approved exceptions above (REF-11). Where an approved exception causes a problem, report it and ask.

## D. Mandatory workflow

1. Understand the requested task.
2. Read the relevant documentation and inspect the existing code.
3. Check `git status` and the branch; protect any uncommitted changes.
4. Identify the phase and step the task belongs to (`CLAUDE.md` §5–7).
5. Prepare a short plan.
6. List the files to be created or modified.
7. Identify dependencies and possible regressions.
8. Wait for approval when required (anything beyond a trivial fix, any decision, any commit or push).
9. Implement only the approved scope.
10. Run the relevant checks, `npm run lint` and `npm run build`.
11. Review the final diff.
12. Report results, test evidence and remaining issues honestly (failures and skipped checks included).
13. Update project documentation and progress status (section G).

## E. Section-by-section development

- Work on one approved section or step at a time. Do not start the next one automatically.
- Preserve the existing design system and reusable components; keep shared components reusable (pass content in, don't hard-code page content).
- Compare each section with the Artifacts reference (content, behaviour, look and motion) and follow the design reference rules in section C.
- Test desktop, tablet and mobile: 390, 810, 1024, 1200 and 1440 px (plus 320 px as a safety check). Breakpoints: desktop ≥ 1200, tablet 810–1199, phone < 810.
- Respect `prefers-reduced-motion`; keep content in the server HTML; keyboard and screen-reader access for every control.
- Avoid unnecessary refactoring. Do not modify completed sections or Phase 3 shared components unless required, explained and approved.

## F. Git safety

- Use the existing repository; never initialise another. Do not change remotes.
- **Branch per phase** (`phase-2-content`, `phase-3-design-system`, `phase-4-homepage`). Do not switch or create branches without approval.
- **Commits:** one reviewed commit per approved step, staging only that step's files (`git add <files>`, never `git add -A` blindly). Clear messages with prefixes `feat:`, `fix:`, `style:`, `docs:`, `chore:`. Commit only after the owner approves the diff and the message.
- **Pushes:** only when explicitly asked, normal push to the same branch name (`git push origin <branch>`). Never force push.
- **`main`:** protected. Merges go through review and require the owner's approval of the phase and explicit approval for the merge.
- Do not commit secrets, `.env*`, `node_modules/`, `.next/`, or the git-ignored `reference/` folder.

## G. Documentation sync

- When an approved task is **finished and verified**, update the progress, decisions and next action in `CLAUDE.md`, and propose matching updates to `BUILD_PLAN.md` (it is edited only with approval).
- Update `AGENTS.md` only when universal rules or the workflow change.
- When reporting changed files, list every file (expand untracked directories) and state the count, so manifests and counts agree.
- Never mark planned, partial or untested work as complete. Use "in progress" and list what is left.
- SERVICES-2 passed 1,241 targeted checks across eight widths, with scoped accessibility scans at 390 and 1440 px. See `CLAUDE.md` §11 for the test coverage and the historical results. The old Services suite assumes standalone pages. The Nov 27 full-site baseline and known failures remain in `CLAUDE.md` “Current status (Nov 27, 2026)”. A copy of the historical scripts and logs is in `D:\Xvox Labs\Xvox-Labs-testing\`. When a test expects a superseded design, report it separately from defects; never delete or overwrite the original script, and never change unrelated components only to make a test pass.
- Record every new approved decision (with its ID and date) in `CLAUDE.md` §8.
- Keep the three files consistent; link to details instead of copying them.

`next.config.mjs` sets `agentRules: false` so `next dev` does not write its own block into this file. Keep it.
