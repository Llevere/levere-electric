import "server-only";
import { BlobImage } from "@/types/images";
import { LOCAL_GALLERY_IMAGES } from "@/photo-gallery/localGalleryImages";
import blobIndex from "./blobIndex.json";

/**
 * Photos in Vercel Blob, read from the committed index instead of listing
 * Blob at render time. Rebuild it with `npm run sync-images`.
 */
export async function getIndexedImages(prefix: string): Promise<BlobImage[]> {
  return (blobIndex as BlobImage[]).filter((i) => i.pathname.startsWith(prefix));
}

/** Blob-indexed photos for a prefix plus bundled ones not yet uploaded. */
export async function getGalleryImages(prefix: string): Promise<BlobImage[]> {
  const indexed = await getIndexedImages(prefix);
  const seen = new Set(indexed.map((i) => i.fileName));
  const local = LOCAL_GALLERY_IMAGES.filter(
    (i) => i.pathname.startsWith(prefix) && !seen.has(i.fileName),
  );
  return [...local, ...indexed];
}
