// Progressive enhancement: the original decorative preview is always present.
// Only an image that has loaded successfully may cover it.
export function initializeEducationImages(root) {
  if (!root) return;
  for (const preview of root.querySelectorAll("[data-ed-image-src]")) {
    const { edImageSrc: src, edImageWidth: width, edImageHeight: height } = preview.dataset;
    if (!src || preview.dataset.edImageInitialized) continue;
    preview.dataset.edImageInitialized = "true";
    const image = preview.ownerDocument.createElement("img");
    image.className = "ed-resource__image";
    image.alt = ""; // The adjacent resource title and link identify the resource.
    image.width = Number(width);
    image.height = Number(height);
    image.loading = "lazy";
    image.decoding = "async";
    image.referrerPolicy = "no-referrer";
    const fail = () => {
      preview.removeAttribute("data-ed-image-ready");
      image.remove();
    };
    const show = () => {
      if (image.naturalWidth > 0 && image.naturalHeight > 0) preview.setAttribute("data-ed-image-ready", "true");
      else fail();
    };
    image.addEventListener("load", show, { once: true });
    image.addEventListener("error", fail, { once: true });
    preview.append(image);
    image.src = src;
    if (image.complete && image.naturalWidth > 0) show();
  }
}
