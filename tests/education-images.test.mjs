import test from "node:test";
import assert from "node:assert/strict";
import { resolveEducationImage } from "../src/data/educationImages.mjs";
import { initializeEducationImages } from "../src/scripts/education-images.js";
import { resolveEducationPreviewImage } from "../src/data/educationImagePreview.mjs";

// Synthetic records: not a provider or a real course image approval.
const approved = {
  src: "/images/education/example-approved.png", delivery: "local", scope: "course",
  width: 640, height: 360, sourceUrl: "https://example.test/asset.png",
  permission: { basis: "written-permission", delivery: "local", reference: "synthetic test record only" }, verifiedAt: "2026-12-06"
};
test("education images: optional metadata and approved local/remote paths", () => {
  assert.equal(resolveEducationImage(undefined), null);
  assert.equal(resolveEducationImage(null), null);
  assert.deepEqual(resolveEducationImage(approved), {src:approved.src,width:640,height:360,credit:undefined});
  const remote={...approved,src:approved.sourceUrl,delivery:"remote",permission:{...approved.permission,basis:"provider-remote-permission",delivery:"remote"}};
  assert.equal(resolveEducationImage(remote).src,approved.sourceUrl);
  const credit={text:"Test creator / example license",url:"https://example.test/license"};
  assert.deepEqual(resolveEducationImage({...approved,credit}).credit,credit);
});
test("education images: reject unreviewed, unsafe, mismatched and undersized metadata", () => {
  for (const edit of [
    {permission:undefined},{permission:{...approved.permission,reference:""}},
    {permission:{...approved.permission,delivery:"remote"}}, {permission:{...approved.permission,basis:"publicly-visible"}},
    {src:"/images/education/../x.png"},{src:"/images/education/x.svg"}, {src:"/images/education/fixture-only.png"},
    {src:"//example.test/asset.png"},{src:"https://example.test/asset.png"},
    {width:319},{height:161},{width:NaN},{verifiedAt:"2026-02-30"},{scope:"unknown"},
    {credit:{text:"",url:"https://example.test/license"}},{credit:{text:"Test",url:"javascript:alert(1)"}},
    {sourceUrl:"http://example.test/a.png"},{sourceUrl:"https://user:pass@example.test/a.png"}
  ]) assert.equal(resolveEducationImage({...approved,...edit}),null,JSON.stringify(edit));
  const remote={...approved,src:approved.sourceUrl,delivery:"remote",permission:{...approved.permission,delivery:"remote"}};
  for (const src of ["https://different.test/a.png","http://example.test/a.png","data:image/png;base64,AAAA","javascript:alert(1)","https://example.test:8443/asset.png"]) assert.equal(resolveEducationImage({...remote,src}),null);
});
test("education images: empty catalog does not create requests", () => {
  initializeEducationImages(null);
  let queried=0;
  initializeEducationImages({querySelectorAll(selector){assert.equal(selector,"[data-ed-image-src]");queried++;return [];}});
  assert.equal(queried,1);
});
test("education images: preview cases fail closed outside the exact review branch", () => {
  const env={VERCEL_ENV:"preview",VERCEL_GIT_COMMIT_REF:"feature/edu-image-presentation-preview",VERCEL_URL:"review.vercel.app"};
  assert.equal(resolveEducationPreviewImage("google-skills",env).src,"/images/education/preview-test-pattern.png");
  assert.equal(resolveEducationPreviewImage("coursera-guide",env).src,"https://review.vercel.app/images/education/preview-test-pattern.png");
  assert.equal(resolveEducationPreviewImage("google-mlcc",env).src,"/images/education/preview-test-missing.png");
  assert.equal(resolveEducationPreviewImage("karpathy",env),null);
  for(const e of [{},{...env,VERCEL_ENV:"production"},{...env,VERCEL_GIT_COMMIT_REF:"main"},{...env,VERCEL_URL:"evil.example"}]) assert.equal(resolveEducationPreviewImage("google-skills",e),null);
});
