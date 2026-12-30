# Education resource media — maintenance runbook

**Baseline:** PR [#25](https://github.com/S-Pillow/ai-in-perspective/pull/25), released 2026-12-07, commit `58ca90a597dd09d8d3d822148a5d0878ceebe1b8`. [Release evidence](https://github.com/S-Pillow/ai-in-perspective/pull/25#issuecomment-7472890111). This is operational documentation, not a grant of new media rights or release authority.

## Quick start: when Steven finds another resource

Supply the resource's official URL and, if available, an official video URL or the source of an image and its reuse terms. A resource URL alone is enough to start discovery; it is not proof that its artwork is reusable. Prefer an exact course introduction or a relevant video published by the same provider/creator. Retain the original destination regardless of the chosen media. Do not substitute a different course to get a better thumbnail.

1. Read the current [Project Control Record](PROJECT_CONTROL.md) and catalog; confirm current main and production state. Identify the specific resource to add/update and obtain the bounded authorization.
2. Verify the provider, title, resource URL, level, format, access/cost description and relevance from current source material. For media, record the exact source URL, publisher, title, relationship to resource, verification date and rights/delivery evidence when applicable.
3. Select the smallest applicable method below. Reuse the existing component; do not reopen architecture discovery or make another synthetic preview merely to establish already-proven behavior.
4. Change the catalog, focused expected-data assertions, and evidence record. Use a protected preview and the checks below. Release only with separate authority for merge and its automatic production build.

## Media selection order

| Choice | When to use | Avoid |
| --- | --- | --- |
| Official YouTube embed | Exact course/video or clearly identified relevant companion published by provider/creator, with embeddable playback | Unrelated videos, unauthorized reuploads, scraping thumbnail URLs, conflating a companion with the course |
| Authorized image | Recognizable course or provider imagery with specific rights for intended local or remote delivery | Copying stock photography, logos, or Class Central/other directory CDN artwork based only on public visibility |
| Decorative preview | Neither suitable video nor cleared image | Forcing inferior media simply to fill a slot |

An embed is not a license to download its thumbnail or video. An image license is not a guarantee of stable CDN delivery. A technically working image must also look appropriate in the card. Preserve current design, original provider destinations, filters and accessibility affordances.

## 1. Official videos (preferred proven route)

Locate the official provider's YouTube channel or video linked from its course page. Check that the exact video title, channel and educational relationship match. Use the public watch URL, not a search-result URL, playlist, channel ID, shortened link or tracking parameters. The `v` value is the 11-character video ID. Confirm embedding works in the actual site preview; a public watch page alone does not prove embeddability.

Edit the appropriate record in [src/data/education.ts](../src/data/education.ts), inside `educationResources`. A real released example is Google's Machine Learning Crash Course:

```ts
// Add this optional property to the existing resource record.
video: {
  provider: "youtube",
  id: "SAUeGtyLsrk",
  title: "Machine Learning Crash Course: Intro & What's New",
  channel: "Google for Developers",
  relation: "companion",
  sourceUrl: "https://www.youtube.com/watch?v=SAUeGtyLsrk"
}
```

The primary `url` stays `https://developers.google.com/machine-learning/crash-course`. Use `relation: "resource"` only when the original resource URL is exactly `https://www.youtube.com/watch?v=<id>` (see the existing Karpathy record). Use `"companion"` for a relevant secondary video, even when it is an official course introduction. The visible label, title, channel and Watch on YouTube link distinguish it from the primary Visit resource link. The sourceUrl field documents provenance; it does not independently certify the video.

The existing [Education page](../src/pages/explore/education-news.astro) validates the provider/ID/title/channel/relation and constructs the player automatically:

```text
https://www.youtube-nocookie.com/embed/SAUeGtyLsrk?autoplay=0&controls=1
```

No custom iframe markup is needed per card. The player uses YouTube privacy-enhanced mode, lazy loading, an accessible title, strict-origin-when-cross-origin referrer policy, fullscreen support and no autoplay. [Official embedding instructions](https://support.google.com/youtube/answer/171780?hl=en) and [player parameters](https://developers.google.com/youtube/player_parameters) explain the supported mechanism and minimum 200x200 player size. The existing [CSS](../src/styles/education-learning.css) gives the video surface a minimum height of 200px and a 16:9 preferred ratio; check actual fit on mobile rather than shrinking it into the 162px image slot. Privacy-enhanced mode does not eliminate third-party requests or tracking; the provider controls player behavior. Hiding a card through filters may not pause playback. If an embed is blocked or removed, the Watch on YouTube and Visit resource links remain; the current video component does **not** automatically switch to the decorative preview on playback failure. Remove/replace its metadata after review if the failure persists. Do not add scripts to bypass provider restrictions.

## 2. Authentic images (supported, currently unused)

Official promotional artwork is not automatically licensed just because it appears on a public page. Identify candidates from official course content, the provider's image library, express Creative Commons terms, authorized partner/product catalogs or direct written permission. Open Graph/Twitter metadata can assist **manual discovery** but is not authorization, nor a reliable live presentation mechanism. Confirm whether terms cover the actual asset (including underlying stock photos, logos, trademark restrictions, attribution and intended delivery). Local redistribution and remote presentation are distinct permissions. No provider account enrollment, paid catalog access or outreach without authority.

The original image proof used an actual Google MLCC lesson figure hosted by Google. The course-specific [reuse FAQ](https://support.google.com/machinelearningeducation/answer/7652594?hl=en) and the specific [lesson](https://developers.google.com/machine-learning/crash-course/neural-networks) were reviewed for CC terms (see PCR candidate 91 history for the exact evidence). It rendered in the actual preview, but was rejected visually as an undersized instructional diagram. It was replaced by the official course introduction. This is historical evidence, not a recommendation to restore that figure or a blanket Google image license. Check asset-specific terms anew before any future assignment.

For a new image, obtain and decode the actual asset, verify its identity, dimensions, format, source and permission, and inspect its appearance. Use a local asset only when copying/storage/republication are permitted; use an exact approved HTTPS image URL when remote delivery is appropriate. Verify actual delivery and avoid URLs requiring authentication or short-lived tokens.

The following is a **schema example only**, with placeholder domain, dimensions and permission. Never install it as real media or treat its text as proof of rights:

```ts
image: {
  src: "https://example.test/course-cover.png",
  delivery: "remote",
  scope: "course",
  width: 640,
  height: 360,
  sourceUrl: "https://example.test/course-cover.png",
  permission: {
    basis: "provider-remote-permission",
    delivery: "remote",
    reference: "Replace with exact documented authorization for this asset"
  },
  verifiedAt: "2026-12-07", // replace with actual verification date
  credit: {
    text: "Replace with required source/creator attribution",
    url: "https://example.test/course",
    licenseUrl: "https://example.test/terms"
  }
}
```

For an authorized local image, place the verified file under `public/images/education/`, set `src` to `/images/education/<name>.webp` (or png/jpeg/jpg/avif), set both delivery fields to `"local"`, and retain the original HTTPS sourceUrl and applicable permission reference. Do not optimize or modify assets unless permitted. Use verified intrinsic dimensions, not a guessed display size.

The [resolver](../src/data/educationImages.mjs) requires scope course/provider, integer width >=320 and height >=162, valid date, exact HTTPS source URL without userinfo or non-default port, recognized permission basis with matching delivery and nonempty reference. Remote src must equal sourceUrl exactly. Local paths are restricted to the named folder and supported filename/extensions; fixture names are rejected. Credit fields are optional in schema but mandatory when required by the actual license; any credit URLs must be HTTPS. The validator checks metadata shape, not the truth of a permission claim. Do not assign both video and image to the same card: the valid video wins the media slot, but image credit can still render. Remove obsolete metadata when switching modes.

The [loader](../src/scripts/education-images.js) adds a lazy image with empty alt (decorative; adjacent text identifies the resource), async decoding and no-referrer policy. It only reveals the image after a successful load and nonzero intrinsic dimensions. Existing monogram remains on failure, no metadata, or JavaScript disabled. The image is contained in the 162px preview area with provider/domain labels; use images that remain legible in that layout. No runtime metadata API, proxy or image optimizer.

## 3. What was learned (do not repeat the failed approach)

- Earlier link-unfurl implementation [historical commit 107199f9](https://github.com/S-Pillow/ai-in-perspective/commit/107199f9c2b44226cd842a6c0a39ee8409caa699) used a preview API and browser requests for third-party images. Google metadata retrieval succeeded, but this did not prove the browser could display returned images reliably. Provider metadata/availability, hotlink behavior and timeouts can differ. Exact provider-specific failure causes were not established. The experiment was reverted; do not restore it.
- A static, optional image catalog separated acquisition and presentation. Synthetic preview cases proved local/same-host HTTPS loading and missing-image fallback. The real Google lesson image then proved independent provider-hosted image rendering. Synthetic fixtures were removed; do not repeat the public-facing test-pattern demonstration for normal media additions.
- The owner rejected the tiny lesson diagram despite correct loading. Official video embedding solved the actual visual objective. Karpathy proved the first real thumbnail; seven more official videos followed, including the Google MLCC introduction that replaced the diagram.
- At release, ten original resources remain: eight video embeds, two decorative fallbacks (Lonely Octopus and Multiverse School), no assigned still images. The optional image mechanism is retained. No additional infrastructure, metadata scraping service or copied artwork is needed.
- Unresolved imagery rights are **asset-specific** stops, not reasons to block the entire catalog. Do not rely on a directory's ability to display artwork as proof of redistribution rights. Coursera's authorized affiliate marketing route was identified but no account/catalog permission was established; AMD, NVIDIA and other promotional assets remained unqualified. Use this finding to avoid repeating acquisition attempts absent new evidence.

## 4. Files and regression checks

| File | Normal responsibility |
| --- | --- |
| [education.ts](../src/data/education.ts) | Resource catalog, optional image/video metadata |
| [education-news.astro](../src/pages/explore/education-news.astro) | Shared media selection, labels, provider/watch links |
| [educationImages.mjs](../src/data/educationImages.mjs) | Image metadata guard |
| [education-images.js](../src/scripts/education-images.js) | Progressive loading and fallback |
| [education-learning.css](../src/styles/education-learning.css) | Media dimensions and appearance |
| [content.test.mjs](../tests/content.test.mjs) | Catalog and page contracts |
| [education-images.test.mjs](../tests/education-images.test.mjs) | Positive and negative image metadata cases |
| [PROJECT_CONTROL.md](PROJECT_CONTROL.md) | Authorization, source qualification, acceptance, release evidence |

Most future video additions require catalog data, focused expectation updates and the record, not new renderer changes. The current tests deliberately pin ten original URLs, the eight video assignments, zero assigned images, and the MLCC correction. If an **authorized** addition/replacement changes those expectations, update only the corresponding expected values/test wording to reflect the new catalog; retain permission, safe-path, missing-asset, URL parity, no-fixture and unrelated regression checks. Do not remove an assertion simply to make CI green. For a new resource assign a unique id and all required existing fields; use the existing levels, themes and audience values, and check filter placement.

On a disposable local checkout with Node.js 22 (matching CI; TypeScript imports in content tests need a compatible runtime):

```bash
npm ci
node --test tests/education-images.test.mjs
npm run check
npm run preview -- --host 127.0.0.1
```

If local network/build/browser capability is unavailable, use the established GitHub Actions and protected Vercel preview process with owner-authorized branch updates. Never push to main simply to test.

## 5. Review and release checklist

- Record approved scope, exact branch/head, resource/video identity, rights source if applicable and verification date. Confirm current source and known-good production/rollback baseline.
- Confirm expected diff only; no test media, arbitrary iframes, unauthorized image downloads, News changes or runtime metadata acquisition.
- Run foundation CI (content, offline News, Astro build); confirm both Git-linked previews READY for exact head. Verify served Education markup for expected cards, media, labels, and unchanged primary destinations; verify unaffected News route.
- Browser-check real media on representative desktop/mobile widths (320/390/430/1440 as relevant). For new/changed videos: thumbnail, play/pause, controls, no provider error, original link and fallback watch link. For images: actual successful decode, readable composition, missing/invalid image fallback and no overlap. Check filters, keyboard reachability and horizontal overflow. Inspect relevant unchanged cards for layout regression. A source/HTML check or passing CI is not visual or playback proof.
- Assign a named capable observer to browser checks; retain screenshots or concise owner attestation with checklist ID and exceptions. Previous PR #25 used AIIP-EDU-25-SMOKE, owner PASS on mobile fit, eight videos and filters/links. Do not transfer that pass to changed media without reviewing the affected surface.
- Obtain explicit merge and automatic production deployment authority. Merge only after applicable gates pass, verify exact production SHA READY and canonical alias, live Education and unaffected News, and record closure in PCR/PR. Rollback requires separate authority; do not automatically revert or change hosting.
- After release, revisit only on provider availability, content/rights change, user-reported defect or approved new resource. If an image/video becomes unsuitable, keep the original link and revert that card to its decorative preview after authorization.

## Maintainer handoff template

```text
Resource/provider:
Official primary URL:
Proposed media: official video / authorized image / fallback
Exact video watch URL, title, channel, relation OR image source, dimensions, delivery:
Evidence and asset-specific permission/attribution (image only):
Date/source verification:
Approved scope, expected files, baseline:
Preview and automated tests:
Owner browser result / exceptions:
Separate release authority and production evidence:
```

The current implementation and PR #25 evidence are sufficient to start the next bounded addition. Reuse them rather than reinventing the media pipeline.
