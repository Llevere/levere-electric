import type { Metadata } from "next";
import { getIndexedImages } from "@/lib/blob";
import ServicePage, {
  servicePageMetadata,
} from "@/components/service/ServicePage";
import { ELECTRICAL_REPAIRS } from "@/services/serviceDetails";

export const metadata: Metadata = servicePageMetadata(ELECTRICAL_REPAIRS);

export default async function ElectricalRepairs() {
  const [photo] = await getIndexedImages("services/residential-repair.jpg");
  return <ServicePage content={ELECTRICAL_REPAIRS} image={photo && { src: photo.url, alt: "Electrical equipment installed by Levere Electric" }} />;
}
