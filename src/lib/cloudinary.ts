/**
 * Client-safe Cloudinary helper.
 * Only uses public cloud name for generating URLs.
 * Never exposes API Secret to the browser bundle.
 */
export const CLOUDINARY_CLOUD_NAME =
  process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "dplnxifrx";

/**
 * Helper to construct an optimized Cloudinary delivery URL
 * @param publicId The Cloudinary public ID or path
 * @param transformations Optional Cloudinary transformation string (e.g. "f_auto,q_auto,w_800")
 */
export function getCloudinaryUrl(
  publicId: string,
  transformations: string = "f_auto,q_auto"
): string {
  const cleanId = publicId.startsWith("/") ? publicId.slice(1) : publicId;
  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${transformations}/${cleanId}`;
}
