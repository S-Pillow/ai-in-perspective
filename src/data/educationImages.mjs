// AIIP-EDU-IMAGE-01: a curated permission record is a prerequisite, not a
// technical determination of copyright or an automatic acquisition mechanism.
const localPath = /^\/images\/education\/[a-z0-9][a-z0-9_-]*\.(?:png|jpe?g|webp|avif)$/i;
const bases = new Set(["provider-license", "creative-commons", "authorized-catalog", "provider-remote-permission", "written-permission"]);
function httpsUrl(value) {
  if (typeof value !== "string" || value !== value.trim()) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname.includes(".") && !url.username && !url.password && !url.port ? url : null;
  } catch { return null; }
}
const nonempty = value => typeof value === "string" && value.trim().length > 0;
function isDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const d = new Date(value + "T00:00:00Z");
  return Number.isFinite(d.valueOf()) && d.toISOString().slice(0, 10) === value;
}
export function resolveEducationImage(image) {
  if (!image || typeof image !== "object" || Array.isArray(image)) return null;
  const { src, delivery, scope, width, height, sourceUrl, permission, verifiedAt, credit } = image;
  if (!["course", "provider"].includes(scope) || !["local", "remote"].includes(delivery) ||
      !Number.isInteger(width) || width < 320 || !Number.isInteger(height) || height < 162 ||
      !httpsUrl(sourceUrl) || !isDate(verifiedAt) || !permission ||
      !bases.has(permission.basis) || permission.delivery !== delivery || !nonempty(permission.reference)) return null;
  if (delivery === "local") {
    if (typeof src !== "string" || !localPath.test(src) || /(?:^|[-_/])fixture(?:[-_.]|$)/i.test(src)) return null;
  } else {
    // An explicitly reviewed, exact remote asset URL only. No metadata lookup.
    if (!httpsUrl(src) || src !== sourceUrl) return null;
  }
  if (credit !== undefined && (!credit || !nonempty(credit.text) || (credit.url !== undefined && !httpsUrl(credit.url)) || (credit.licenseUrl !== undefined && !httpsUrl(credit.licenseUrl)))) return null;
  return { src, width, height, credit };
}
