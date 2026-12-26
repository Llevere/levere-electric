import { Phone } from "@phosphor-icons/react/ssr";
import { BUSINESS, PHONE_HREF } from "@/lib/site";

/** Outlined click-to-call button, paired with BookNowButton. */
export default function CallButton() {
  return (
    <a href={PHONE_HREF} className="btn btn-secondary w-full md:w-fit">
      <Phone size={18} aria-hidden="true" />
      Call {BUSINESS.phone}
    </a>
  );
}
