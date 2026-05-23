# plan.md — Omni-Channel Content Architect

## 1) Objectives
- Prove the **core workflow** works: Claude Sonnet 4.5 generation for all 5 content workflows + performance review, **brand-voice adherence**, **structured markdown**, and **auto-appended Content Calendar block**.
- Ship a V1 web app (FastAPI + Mongo + React) that supports: Brand Profiles, multi-workflow generation, auto-save to Library, search/filter, edit + regenerate, dashboard stats, and Performance Review Mode.
- Ensure app is stable via incremental and final end-to-end testing.

---

## 2) Implementation Steps

### Phase 1 — Core POC (Isolation, must pass before app build)
**User stories (POC)**
1. As a marketer, I can run a single script that calls Claude Sonnet 4.5 successfully using `EMERGENT_LLM_KEY`.
2. As a marketer, I can generate a blog post that includes H1/H2/H3, meta title/description, and a **Content Calendar** block.
3. As a marketer, I can generate a 3-email sequence with A/B subjects, preview text, body, and CTA per email.
4. As a marketer, I can generate platform-native social/ad outputs that respect character/section constraints.
5. As a strategist, I can paste mock performance metrics and receive A/B test suggestions + next actions.

**Steps**
1. Websearch + confirm best-practice usage of `emergentintegrations` for Anthropic chat + model id for Claude Sonnet 4.5.
2. Create `/app/test_core.py` with 7 functions:
   - blog, email sequence, social, ad copy, landing page, case study, performance review.
3. Implement a shared prompt composer:
   - System persona + brand profile + per-run overrides + workflow instructions + “append calendar block”.
4. Add lightweight validations (string contains required headings/markers, rough length checks, calendar block present).
5. Run POC; iterate prompt + parsing until all 7 tests pass consistently.

**Exit criteria**
- All 7 functions run <2 minutes total, no exceptions, each output contains required markers including `## Content Calendar`.

---

### Phase 2 — V1 App Development (Build around proven core)
**User stories (V1)**
1. As a marketer, I can create/edit/delete **Brand Profiles** and reuse them in any generation.
2. As a marketer, I can generate content from any of the 5 workflows with a selected brand profile + optional overrides.
3. As a marketer, every generation is **auto-saved** to a Content Library and viewable as rendered markdown.
4. As a marketer, I can **search and filter** Library items by channel, status, brand, and keyword.
5. As a marketer, I can open a saved item and **edit** it or **regenerate** from original inputs.
6. As a lead, I can view a dashboard with monthly output counts vs targets and recent content.

**Backend (FastAPI + Mongo/Motor)**
1. Implement models: `BrandProfile`, `ContentPiece`, `PerformanceReview`.
2. Implement LLM service:
   - `generate(system_prompt, user_prompt, max_tokens)` using Claude Sonnet 4.5.
   - workflow prompt builders (blog/email/social/ad/landing/case/performance).
3. Implement API routes:
   - Brand Profiles CRUD
   - Generate endpoints for all workflows
   - Content Library CRUD + regenerate
   - Stats endpoint
   - Performance review endpoint
4. Persistence rules:
   - Save `inputs`, `brand_profile_id`, `brand_overrides`, `body(markdown)`, `calendar block`, `meta`, timestamps.

**Frontend (React + Tailwind + shadcn/ui)**
1. App shell: sidebar + topbar, bold marketing-agency theme (vibrant gradients, strong CTAs).
2. Routes:
   - Dashboard `/`
   - Generator `/generate/:channel`
   - Library `/library` + detail `/library/:id`
   - Brand Profiles `/brand-profiles`
   - Performance Review `/performance-review`
3. Generation UX:
   - workflow form + brand profile selector + overrides toggle
   - result markdown preview + copy button
   - show appended Content Calendar block distinctly
4. Library UX:
   - list/grid toggle, search + filters, status chip, view/edit/regenerate/delete.

**End of Phase 2: V1 E2E test pass**
- Run one full end-to-end testing round (API + UI flows) and fix all high/medium issues.

---

### Phase 3 — Hardening + UX Enhancements (post-V1)
**User stories (hardening)**
1. As a marketer, I can regenerate with small parameter tweaks (tone/CTA/platform) without retyping everything.
2. As a marketer, I can update status/publish date easily and see “scheduled vs published” counts.
3. As a marketer, I can export a piece as Markdown file (and optionally PDF later).
4. As a strategist, I can run Performance Review Mode and link recommendations to existing content pieces.
5. As an operator, I can rely on timeouts/retries and clear error messages when LLM calls fail.

**Steps**
1. Improve prompt templates + add structured “sections” for consistent outputs.
2. Add better stats: by channel/platform, last 7/30 days, vs targets.
3. Add export (Markdown download) + clipboard utilities.
4. Add reliability: request timeouts, retry/backoff, server-side input validation, rate-limit basic protection.

**End of Phase 3: E2E test pass**
- Run a second full testing round; fix regressions.

---

### Phase 4 — Optional Follow-ups (only if requested)
- Calendar view/scheduling, bulk generation, template gallery, PDF export, team workspaces/auth (only if later needed).

---

## 3) Next Actions (immediate)
1. Run websearch for `emergentintegrations` Claude Sonnet 4.5 chat usage + correct model identifier.
2. Implement `/app/test_core.py` and execute POC runs until consistent pass.
3. Freeze prompt templates + output markers; then scaffold backend + frontend in Phase 2.
4. After V1 build, run end-to-end tests and fix issues before adding enhancements.

---

## 4) Success Criteria
- **POC:** 7/7 workflows pass validations; brand voice included; markdown structure correct; calendar block appended every time.
- **V1 App:** Users can generate all workflows, manage brand profiles, auto-save to library, search/filter, edit/regenerate, view stats, run performance review.
- **Performance:** Generation <30s typical; CRUD responses <500ms typical.
- **Quality:** End-to-end tests report zero high/medium issues; no broken core flows.