# Status: SEO work, analytics and Form Kit (10 Dec 2026)

Nothing here is committed or deployed. No `tsc`, lint or build has been run.

## 1. Already done this session

### SEO (code)
- Compress-to-size title and meta description rewritten (`content/tool-pages.ts`).
- Instagram AI info guide retitled for Posts, Reels and Stories (`content/seo-pages/ai.ts`).
- Mobile LCP fix: headlines use the new `animate-rise` instead of `animate-fade-up` (`globals.css`, `HomeHero`, `PageIntroHero`, `BlogHeader`, `PostHeader`).
- Internal links to blog posts: `config/tool-posts.ts`. `ToolPostsSection` takes a `page` key, used by `SeoToolPage`, `CompressTargetPage` and `FormPresetPage`.

### SEO (CMS, already live)
- Alt text on every blog cover.
- The EXIF post now targets "what is EXIF data", so it no longer competes with the EXIF viewer page.
- 3 new posts published:
  - `pan-card-photo-signature-size`
  - `join-photo-and-signature-one-image`
  - `photo-no-location-data`

### Analytics
- `track()` also pushes every event to the GTM `dataLayer` (`lib/analytics/data-layer.ts`).
- **Still to do by hand in Google Tag Manager:**
  1. Add Data Layer Variables `tool`, `count`, `files`, `plan`.
  2. Add a Custom Event trigger matching the funnel events.
  3. Add a GA4 Event tag with event name `{{Event}}`, then publish the container.
  4. In GA4, register `tool` as a custom dimension and mark `file_save` as a key event.

### UX fixes on the video and audio pages
- Privacy chip now says "Private, runs on your device" for video and audio pages (`pathForKinds` in `lib/file-handling/tool-paths.ts`, used by `ToolProof`).
- Drop area note and title now name videos or audio files (`dropzoneCopy.onDeviceFor`, nouns for video and audio).
- "What's removed" panel shows video- and audio-specific items (`panelNoteFor` in `content/workspace.ts`).
- Phone tab bar highlights "All tools" on guide pages (`SiteTabBar` `guidePaths`, passed from `MarketingFrame`).

## 2. Form Kit: what's built so far

Mockup approved: https://claude.ai/artifact/SH9n2ToJgvLmek4TseQks2

| Done | File | What it does |
|---|---|---|
| Yes | `config/limits.ts` | `FORM_KIT_NOTICE_LIMITS`, `FORM_KIT_MAX_UPLOADS`, `FORM_KIT_DECLARATION_MAX_CHARACTERS` |
| Yes | `lib/form-kit/rules.ts` | Rule types, `cleanRules` (keeps only safe numbers from the AI), `formKitExams` and `examRules` (exam presets from `config/form-presets.ts`), `ruleFileName`, `ruleOptions` |
| Yes | `content/form-kit.ts` | All Form Kit copy: steps, notice, rules table, declaration, slots, checks, save |
| Yes | `lib/ai/features/read-form-rules.ts` | Orbit AI prompt and JSON schema (small `structure` model, about 600 tokens out) |
| Yes | `lib/validations/ai.ts` | `formNoticeSchema` (40 to 6,000 characters) |
| Yes | `app/api/ai/form-rules/route.ts` | POST route, uses `consumeAiQuota` |
| Yes | `services/ai-api.ts` | `readFormRules(notice)` client call |

## 3. Form Kit: built on 10 Dec 2026 (not type-checked yet)

### Logic
- [x] `lib/form-kit/checks.ts`: `readImageTones` (border brightness, ink and paper percentiles) and `formKitChecks` (size, KB range, light background or dark ink).
- [x] `hooks/useFormKit.ts`: rules, slots, results. `formPhotoFile` per file (quota applies); a rule edit re-runs that file after 800 ms.

### UI (`components/utility/form-kit/`)
- [x] `FormKitWorkspace`, `FormKitSteps`, `FormKitNoticeCard`, `FormKitRulesCard` + `FormKitRuleRow` + `FormKitDeclaration`, `FormKitSlotCard` + `FormKitSlotStatus` + `FormKitChecks`, `FormKitSaveBar`.
- [x] `WorkspaceSteps` `firstLabel`; `TextInput` `compact`.
- Changed from the plan: exam presets are plain wrapping buttons, not `Segmented layout="chips"`, because that track doesn't wrap from `sm` up and overflowed the 340px panel. Save All progress uses a native `<progress>` like `UsageBar` (no inline width).

### Wiring
- [x] Routes, `utility-tools.ts` entry with `category: "image"` + `after: "form-photo"`, hub and dashboard placement.
- [x] `UtilityWorkspace` case, marketing and dashboard pages.
- [x] Titles, short label, FAQs, related guides, facts rows, File Handling note (Orbit AI group), search and SEO keywords, tool posts, icon, changelog, CLAUDE.md section.
- [ ] Check that the sitemap, `llms.txt` and OG cards pick it up (they loop over `utilityTools`, so they should).

### Check and launch
- [ ] Run `npx tsc --noEmit` and `npm run lint` (with permission).
- [ ] Try real notices (IBPS, SSC, a state exam, a university form) and check the numbers Orbit AI returns.
- [ ] Look at it on a 390px phone screen.
- [ ] Deploy, then request indexing for `/form-kit` in Search Console.

## 4. Left out of the first version
- One photo of a page split into signature, thumb and declaration (hard to make reliable).
- Ink darkening and paper whitening for signatures (checks only for now).
- Keeping the session in IndexedDB for 24 hours like other tools.
- Reading notices from a PDF or a link (paste only for now).
