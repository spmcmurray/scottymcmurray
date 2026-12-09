# scottymcmurray.com

Next.js 14 (App Router), static export (`output: 'export'`) deployed to GitHub Pages via
`.github/workflows/nextjs.yml` on push to `main`. No server runtime at request time.

## Site structure

Two tracks, forked from the homepage:
- **Apps** (`/apps`): consumer apps (individual pages under `/apps/appN`) and a "How I build"
  section. Copy lives in `src/content/apps.ts`.
- **Data & AI** (`/data-ai`): practical AI for small businesses (one job at a time, tools they
  already use, left running in the team's hands), with the semantic layer demo as one example and
  the analyst agent guide (`/guides/ai-analyst-agent`). Show examples of the work, not a services list. Contact here stays soft ("let's talk"), no services list.

`/experience`, `/work-with-me` and `/landing` are retired and redirect in the browser (`src/components/Redirect.tsx`).

## Audience and positioning

- The reader to write for is a non-technical business owner or leader: someone who would bring
  this work in, not someone who would build it themselves with AI. Lead with outcomes in plain
  language (what they can ask, what they get back, why they can trust it). Explain a technical
  term in a few words or leave it out; tool names and architecture detail stay secondary (tool
  chips, the guide).
- This sets tone only. It does not override the no-soliciting rule below: show the work, don't
  pitch it.

## Design rules

- **No borders on cards.** Cards get their visual separation from the page background purely
  through fill color/opacity (e.g. `rgba(255, 255, 255, 0.06–0.14)` on the dark navy page
  background), never a `border`. If a card doesn't look like it "pops" without a border, the fix
  is to brighten the fill, not add a border back.
- **No em dashes in copy.** Use periods, commas, or a colon instead. Applies to body copy and
  metadata descriptions; code comments are unaffected.

## Content rules

- The `/data-ai` page deliberately keeps the employer anonymous: no company name, no revenue
  figures, no internal program names. Generic descriptors like "complex
  manufacturing operations" are fine. Keep this in mind before adding new specifics there.
- No soliciting for clients or freelance work anywhere on the site: no services lists, "hire me",
  "need an app built?", free consultations or project-intake CTAs. Showing work and a neutral
  "get in touch" or "say hi" is fine.
- No examples that hint at the employer's industry or products, anywhere on the site (including demo data).
  Use neutral examples (warehouses, regions, freight costs, quotes).

## Known platform quirk

GitHub's Pages deploy workflow has occasionally cancelled a run before any job starts (0 jobs,
conclusion `cancelled`) immediately after a prior run finishes. If that happens, push a trivial
`git commit --allow-empty` to `main` to retrigger it — don't keep retrying the GitHub API's
`rerun`/`workflow_dispatch` endpoints, they aren't permitted for this session's token.
