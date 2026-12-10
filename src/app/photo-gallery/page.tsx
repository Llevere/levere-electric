import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/ssr";
import SkeletonImage from "@/components/SkeletonImage";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaPanel from "@/components/CtaPanel";
import { getGalleryImages } from "@/lib/blob";
import { AREAS_TEXT, pageMetadata } from "@/lib/site";
import type { BlobImage } from "@/types/images";
import {
  GalleryFolders,
  FOLDER_LABELS,
  FOLDER_DESCRIPTIONS,
  FOLDER_ALT,
} from "./galleryData";

export const metadata: Metadata = pageMetadata(
  "Electrical Project Photos, London, Ontario",
  "Real photos of Levere Electric's work in London, ON: EV charger installations, panel upgrades, lighting, and pool and hot-tub electrical.",
  "/photo-gallery",
);

function groupByFolder(images: BlobImage[]) {
  const folders = Object.values(GalleryFolders);
  const grouped = Object.fromEntries(
    folders.map((f) => [f, [] as BlobImage[]]),
  ) as Record<GalleryFolders, BlobImage[]>;

  for (const img of images) {
    const subfolder = img.pathname.split("/")[1];
    if (subfolder && subfolder in grouped) {
      grouped[subfolder as GalleryFolders].push(img);
    }
  }
  return grouped;
}

export default async function PhotoGalleryPage() {
  const images = await getGalleryImages("gallery/");
  const grouped = groupByFolder(images);

  return (
    <>
      <section className="shell pt-8 pb-16 lg:pb-24">
        <Breadcrumbs items={[{ label: "Photo gallery", href: "/photo-gallery" }]} />
        <h1 className="mt-8 text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-brand-cream sm:text-5xl">
          Electrical project photos
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-brand-cream/80">
          Real jobs by Levere Electric in {AREAS_TEXT}.
          No stock photos. Pick a category to see the full set.
        </p>

        {/* One cover photo per folder keeps this page to a few downloads. */}
        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {Object.values(GalleryFolders).map((folder, i) => {
            const list = grouped[folder];
            const cover = list[0];
            return (
              <Link
                key={folder}
                href={`/photo-gallery/${folder}`}
                className="group block"
              >
                <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl border border-brand-cream/10 bg-brand-navy-2 transition-colors group-hover:border-brand-cream/30">
                  {cover ? (
                    <SkeletonImage
                      src={cover.url}
                      alt={cover.alt ?? FOLDER_ALT[folder]}
                      fill
                      priority={i < 2}
                      sizes="(min-width: 1440px) 440px, (min-width: 1024px) 31vw, (min-width: 640px) 50vw, calc(100vw - 48px)"
                      className="object-cover"
                    />
                  ) : null}
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-3">
                  <h2 className="text-xl font-medium text-brand-cream transition-colors group-hover:text-brand-gold">
                    {FOLDER_LABELS[folder]}
                  </h2>
                  <span className="inline-flex items-center gap-1.5 text-sm tabular-nums text-brand-cream/65">
                    {list.length} photo{list.length === 1 ? "" : "s"}
                    <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-brand-cream/75">
                  {FOLDER_DESCRIPTIONS[folder]}
                </p>
              </Link>
            );
          })}
        </div>
      </section>
      <CtaPanel
        title="Like what you see?"
        text="Every photo here is our own work. Tell us about your project and we will give you a written quote."
      />
    </>
  );
}
