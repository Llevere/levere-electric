import type { Metadata } from "next";
import { getIndexedImages } from "@/lib/blob";
import ServicePage, {
  servicePageMetadata,
} from "@/components/service/ServicePage";
import { LIGHTING_INSTALLATION } from "@/services/serviceDetails";

export const metadata: Metadata = servicePageMetadata(LIGHTING_INSTALLATION);

export default async function LightingInstallation() {
  const [photo] = await getIndexedImages("gallery/lighting/IMG_1032.jpg");
  return <ServicePage content={LIGHTING_INSTALLATION} image={photo && { src: photo.url, alt: "Kitchen with pot lights, island pendants and shelf lighting by Levere Electric" }} />;
}
