import type { Metadata } from "next";
import ServicePage, {
  servicePageMetadata,
} from "@/components/service/ServicePage";
import { ALUMINUM_WIRING } from "@/services/serviceDetails";

export const metadata: Metadata = servicePageMetadata(ALUMINUM_WIRING);

export default function AluminumWiring() {
  return <ServicePage content={ALUMINUM_WIRING} />;
}
