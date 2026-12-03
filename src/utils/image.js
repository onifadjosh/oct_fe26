export const ACCEPTED_PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const MAX_PHOTO_BYTES = 5 * 1024 * 1024; // 5 MB before processing

/**
 * Reads an image file and returns a base64 data URI, which is the form
 * `cloudinary.uploader.upload()` accepts straight out of `req.body`.
 *
 * The image is centre-cropped to a square and scaled down first. A phone
 * photo is several MB, and base64 adds ~33% on top — Express's default JSON
 * limit is 100kb, so sending the raw file would fail with a 413. At 512px
 * a profile photo lands around 40-80kb instead.
 */
export const readPhotoAsDataUrl = (file, { size = 512, quality = 0.82 } = {}) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onerror = () => reject(new Error("Could not read that file"));

    reader.onload = () => {
      const img = new Image();

      img.onerror = () => reject(new Error("That file is not a readable image"));

      img.onload = () => {
        const side = Math.min(img.width, img.height);
        const sx = (img.width - side) / 2;
        const sy = (img.height - side) / 2;
        const target = Math.min(size, side);

        const canvas = document.createElement("canvas");
        canvas.width = target;
        canvas.height = target;

        const ctx = canvas.getContext("2d");
        // JPEG has no alpha; without this, transparent PNGs come out black.
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, target, target);
        ctx.drawImage(img, sx, sy, side, side, 0, 0, target, target);

        resolve(canvas.toDataURL("image/jpeg", quality));
      };

      img.src = reader.result;
    };

    reader.readAsDataURL(file);
  });

/** Rough decoded size of a data URI, for showing what will be uploaded. */
export const dataUrlBytes = (dataUrl) => {
  const base64 = dataUrl.slice(dataUrl.indexOf(",") + 1);
  const padding = base64.endsWith("==") ? 2 : base64.endsWith("=") ? 1 : 0;
  return Math.round((base64.length * 3) / 4 - padding);
};
