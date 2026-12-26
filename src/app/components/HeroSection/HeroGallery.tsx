import HeroGalleryClient, { type Slide } from "./HeroGalleryClient";

/**
 * Home hero photos, in order. All real Levere Electric jobs.
 * `src` is used as is; `file` is looked up in the Blob `home/` folder.
 */
const SLIDES: readonly ({ alt: string } & ({ src: string } | { file: string }))[] = [
  {
    src: "/projects/wallbox-home-charging.webp",
    alt: "Wallbox EV charger charging an electric SUV in a driveway, installed by Levere Electric in London, Ontario",
  },
  {
    file: "panel.jpg",
    alt: "New electrical panel installed and labelled by Levere Electric in London, Ontario",
  },
  {
    file: "kitchen.jpg",
    alt: "Kitchen lighting project by Levere Electric in London, Ontario",
  },
  {
    file: "1770236521584_20160217_150441.jpg",
    alt: "Electrical service equipment installed by Levere Electric",
  },
];

export default function HeroGallery({ images }: { images: Map<string, string> }) {
  const slides: Slide[] = SLIDES.flatMap((s) => {
    const src = "src" in s ? s.src : images.get(s.file);
    return src ? [{ src, alt: s.alt }] : [];
  });

  return <HeroGalleryClient slides={slides} />;
}
