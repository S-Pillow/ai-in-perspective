// REVIEW ONLY. Remove this module, its page hook and its asset before any release.
// The authentic catalog remains unchanged; no third-party artwork is approved here.
import { resolveEducationImage } from "./educationImages.mjs";
export function resolveEducationPreviewImage(id, env) {
  if (env.VERCEL_ENV !== "preview" ||
      env.VERCEL_GIT_COMMIT_REF !== "feature/edu-image-presentation-preview" ||
      !/^[a-z0-9-]+\.vercel\.app$/i.test(env.VERCEL_URL ?? "")) return null;
  const path = "/images/education/preview-test-pattern.png";
  const original = "https://" + env.VERCEL_URL + path;
  const cases = {
    "google-skills": [path, "local", "TEST ONLY: local static image, not course artwork"],
    "coursera-guide": [original, "remote", "TEST ONLY: absolute HTTPS image on this preview, not provider artwork"],
    "google-mlcc": ["/images/education/preview-test-missing.png", "local", "TEST ONLY: intentional missing image; fallback should remain"],
  };
  if (!Object.hasOwn(cases, id)) return null;
  const [src, delivery, text] = cases[id];
  return resolveEducationImage({ src, delivery, scope: "course", width: 640, height: 360,
    sourceUrl: original, permission: { basis: "written-permission", delivery,
    reference: "Original nonproduction test pattern; never authentic course artwork" },
    verifiedAt: "2026-12-06", credit: { text } });
}
