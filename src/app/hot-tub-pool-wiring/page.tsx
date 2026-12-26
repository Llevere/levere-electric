import type { Metadata } from "next";
import { getIndexedImages } from "@/lib/blob";
import ServicePage, {
  servicePageMetadata,
} from "@/components/service/ServicePage";
import { HOT_TUB_POOL_WIRING } from "@/services/serviceDetails";

export const metadata: Metadata = servicePageMetadata(HOT_TUB_POOL_WIRING);

export default async function HotTubPoolWiring() {
  const [photo] = await getIndexedImages("gallery/pool/IMG_20190619_170148.jpg");
  return <ServicePage content={HOT_TUB_POOL_WIRING} image={photo && { src: photo.url, alt: "Pool pump and equipment wiring by Levere Electric" }} />;
}
