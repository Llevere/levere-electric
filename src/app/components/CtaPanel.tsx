import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/ssr";
import BookNowButton from "./BookNowButton";
import CallButton from "./CallButton";
import { AREAS_TEXT, BUSINESS, JOBBER, LICENCE_LABEL } from "@/lib/site";

type Props = {
  title?: string;
  text?: string;
  href?: string;
  label?: string;
  secondary?: { label: string; href: string };
};

/** Closing call to action at the bottom of a page. */
export default function CtaPanel({
  title = "Ready to plan your project?",
  text = `Tell us what you have in mind and where you are. Requests go straight to ${BUSINESS.owner}, and you get a written quote before any work starts.`,
  href = JOBBER.general,
  label = "Request a quote",
  secondary,
}: Props) {
  return (
    <section aria-labelledby="cta-heading" className="shell pb-16 lg:pb-24">
      <div className="grid gap-8 rounded-2xl border border-brand-cream/10 bg-brand-navy-2 p-6 md:p-10 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-7">
          <h2 id="cta-heading" className="h-section">
            {title}
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-brand-cream/80">
            {text}
          </p>
        </div>
        <div className="lg:col-span-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <BookNowButton href={href} label={label} />
            <CallButton />
          </div>
          {secondary && (
            <Link href={secondary.href} className="link-quiet mt-5">
              {secondary.label}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          )}
          <p className="mt-5 text-sm text-brand-cream/65">
            ESA licensed ({LICENCE_LABEL}) and fully insured. Serving{" "}
            {AREAS_TEXT} and the surrounding area.
          </p>
        </div>
      </div>
    </section>
  );
}
