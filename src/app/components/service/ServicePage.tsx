import {
  JOBBER,
  pageMetadata,
  serviceJsonLd,
  type FAQ,
} from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import FAQSection from "@/components/FAQ/FAQSection";
import CtaPanel from "@/components/CtaPanel";
import Placeholder from "./Placeholder";
import ServiceHero from "./ServiceHero";
import {
  BenefitGrid,
  CheckColumns,
  RelatedLinks,
  SplitSection,
  StepList,
  type Benefit,
} from "./ServiceSections";

type CheckedList = { title: string; items: readonly string[] };

export type ServicePageContent = {
  path: string;
  /** Short name for the breadcrumb and the label above the title. */
  label: string;
  /** Page title, without "in London, Ontario" (added in the heading). */
  heading: string;
  metaTitle: string;
  metaDescription: string;
  serviceType: string;
  /** Answer-first paragraph that search and AI answers can quote directly. */
  lead: string;
  overview: { title: string; paragraphs: readonly string[] };
  lists: readonly [CheckedList, CheckedList];
  benefits: { title: string; items: readonly Benefit[] };
  steps: readonly Benefit[];
  /** Jobs that need a price and a typical time from Brandon. */
  pricedJobs: readonly string[];
  /** Before-and-after pairs to photograph. */
  photoPairs: readonly string[];
  /** Business facts only Brandon can confirm. */
  toConfirm: readonly string[];
  faqs: readonly FAQ[];
  related: readonly { label: string; href: string }[];
  cta: { title: string; text: string };
};

export function servicePageMetadata(c: ServicePageContent) {
  return pageMetadata(c.metaTitle, c.metaDescription, c.path);
}

/** Layout shared by the service pages whose content lives in `serviceDetails.ts`. */
export default function ServicePage({
  content: c,
  image,
}: {
  content: ServicePageContent;
  image?: { src: string; alt: string } | null;
}) {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: c.heading,
          serviceType: c.serviceType,
          description: c.metaDescription,
          path: c.path,
        })}
      />

      <ServiceHero
        crumb={{ label: c.label, href: c.path }}
        eyebrow={c.label}
        title={
          <>
            {c.heading} in{" "}
            <span className="text-brand-gold">London, Ontario</span>
          </>
        }
        lead={c.lead}
        quoteHref={JOBBER.general}
        quoteLabel="Request a quote"
        image={image}
      />

      <SplitSection title={c.overview.title}>
        <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-brand-cream/85">
          {c.overview.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </SplitSection>

      <CheckColumns lists={c.lists} />

      <SplitSection
        title="What it costs"
        intro="Prices are before HST. You get a written quote before any work starts."
      >
        <dl className="border-t border-brand-cream/10">
          {c.pricedJobs.map((job) => (
            <div
              key={job}
              className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-b border-brand-cream/10 py-4"
            >
              <dt className="text-base text-brand-cream/85">{job}</dt>
              <dd className="flex flex-wrap gap-2">
                <Placeholder>price?</Placeholder>
                <Placeholder>time on site?</Placeholder>
              </dd>
            </div>
          ))}
        </dl>
      </SplitSection>

      <SplitSection
        title="Before and after"
        intro="Recent work in London and area."
      >
        <div className="grid gap-8">
          {c.photoPairs.map((pair) => (
            <figure key={pair}>
              <div className="grid grid-cols-2 gap-4">
                {["Before", "After"].map((side) => (
                  <div
                    key={side}
                    className="flex aspect-4/3 items-center justify-center rounded-2xl border border-dashed border-brand-gold/60 bg-brand-navy-2 p-3 text-center"
                  >
                    <Placeholder>{`${side.toLowerCase()} photo`}</Placeholder>
                  </div>
                ))}
              </div>
              <figcaption className="mt-3 flex flex-wrap items-center gap-2 text-sm text-brand-cream/75">
                {pair}
                <Placeholder>which town, and what was done?</Placeholder>
              </figcaption>
            </figure>
          ))}
        </div>
      </SplitSection>

      <SplitSection
        title="Details to confirm"
        intro="For review only. This section comes out before the page goes live."
      >
        <ul className="space-y-3">
          {c.toConfirm.map((q) => (
            <li key={q}>
              <Placeholder>{q}</Placeholder>
            </li>
          ))}
        </ul>
      </SplitSection>

      <BenefitGrid title={c.benefits.title} items={c.benefits.items} />

      <StepList title="How it works" steps={c.steps} />

      <FAQSection title={`${c.label} questions`} items={c.faqs} />

      <RelatedLinks links={c.related} />

      <CtaPanel title={c.cta.title} text={c.cta.text} />
    </>
  );
}
