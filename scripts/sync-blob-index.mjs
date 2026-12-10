/**
 * Rebuild src/app/lib/blobIndex.json, the list of photos in Vercel Blob that
 * the pages read instead of listing Blob at render time.
 *
 *   npm run sync-images
 *
 * Run it after anything changes in Blob (upload-gallery.mjs does it for you),
 * then commit the JSON file and deploy.
 *
 * Needs BLOB_READ_WRITE_TOKEN in .env.local.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { list } from "@vercel/blob";

const PREFIXES = ["home/", "services/", "gallery/"];
const IMAGE_EXT = /\.(png|jpe?g|webp|avif)$/i;
const OUT = new URL("../src/app/lib/blobIndex.json", import.meta.url);

// Load .env.local without a dotenv dependency.
function loadEnv() {
  try {
    for (const line of readFileSync(new URL("../.env.local", import.meta.url), "utf8").split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
  } catch {
    /* .env.local optional if the token is already exported */
  }
}

export async function writeBlobIndex() {
  loadEnv();
  if (!process.env.BLOB_READ_WRITE_TOKEN) throw new Error("BLOB_READ_WRITE_TOKEN is not set");

  const blobs = [];
  for (const prefix of PREFIXES) {
    let cursor;
    do {
      const page = await list({ prefix, cursor, limit: 1000 });
      blobs.push(...page.blobs);
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
  }

  const images = blobs
    .filter((b) => !b.pathname.endsWith("/") && b.size > 0 && IMAGE_EXT.test(b.pathname))
    .map((b) => ({
      url: b.url,
      pathname: b.pathname,
      fileName: decodeURIComponent(b.pathname.split("/").pop()),
      size: b.size,
      uploadedAt: b.uploadedAt ? new Date(b.uploadedAt).toISOString() : undefined,
    }))
    .sort((a, b) => a.pathname.localeCompare(b.pathname));

  writeFileSync(OUT, JSON.stringify(images, null, 2) + "\n");
  for (const prefix of PREFIXES) {
    console.log(`index ${prefix} -> ${images.filter((i) => i.pathname.startsWith(prefix)).length} images`);
  }
  console.log(`Wrote ${fileURLToPath(OUT)}. Commit it and deploy so the pages pick up the change.`);
  return images.length;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  writeBlobIndex().catch((e) => {
    console.error(e.message ?? e);
    process.exit(1);
  });
}
