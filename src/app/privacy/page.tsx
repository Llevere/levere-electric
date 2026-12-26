import Breadcrumbs from "@/components/Breadcrumbs";
import { PrivacyChoicesButton } from "@/components/PrivacyBar";
import { BUSINESS, PHONE_HREF, pageMetadata } from "@/lib/site";
import { TRACKING_ENABLED } from "@/lib/tracking";

export const metadata = pageMetadata(
  "Privacy and Cookies",
  `What ${BUSINESS.name} collects when you contact us or visit this website, why, and how to see it, correct it or say no to cookies.`,
  "/privacy",
);

const UPDATED = "December 25, 2026";

const STORED = [
  {
    name: "ph_…_posthog",
    kind: "Cookie, with a copy in browser storage",
    use: "PostHog’s random ID for your browser, and details of your visit",
    kept: "Up to a year. Only set after Allow, and deleted if you change to No thanks.",
  },
  {
    name: "ph_…_posthog_cpm",
    kind: "Cookie",
    use: "Helps PostHog read the cookie above",
    kept: "The same as above",
  },
  {
    name: "levere-tracking-choice, __ph_opt_in_out_…",
    kind: "Browser storage",
    use: "Remembers whether you pressed Allow or No thanks",
    kept: "Until you clear your browser’s data",
  },
  {
    name: "levere-lead-source",
    kind: "Browser storage",
    use: "Remembers how you found us, for the booking link",
    kept: "Up to 30 days, whichever button you press",
  },
];

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-12 max-w-3xl space-y-4">
      <h2 className="text-2xl font-medium tracking-tight text-brand-cream">
        {title}
      </h2>
      {children}
    </section>
  );
}

function PolicyLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="link-gold"
    >
      {children}
    </a>
  );
}

export default function PrivacyPage() {
  return (
    <article className="shell pt-8 pb-16 leading-relaxed text-brand-cream/80 lg:pb-24">
      <Breadcrumbs items={[{ label: "Privacy and cookies", href: "/privacy" }]} />
      <h1 className="mt-8 text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-brand-cream sm:text-5xl">
        Privacy and cookies
      </h1>
      <p className="mt-6 max-w-3xl text-lg">
        This page explains what {BUSINESS.name} collects when you contact us or
        visit this website, what we do with it, and the choices you have. Last
        updated {UPDATED}.
      </p>

      <Section title="What you give us">
        <p>
          When you call, email or book a job, we collect what you tell us. That
          is usually your name, address, phone number, email address and details
          of the work you need. We use it to answer you, prepare quotes, do the
          work and bill for it.
        </p>
        <p>
          We don&apos;t sell your personal information, and we don&apos;t share
          it with other companies for their own marketing.
        </p>
      </Section>

      <Section title="If you press Allow">
        <p>
          We use a service called PostHog to see how people use the site, so we
          can make it clearer and easier to use. It records:
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>the pages you open, how long you stay and how far you scroll</li>
          <li>what you click, including the booking and phone buttons</li>
          <li>text you highlight on a page, up to 100 characters</li>
          <li>
            the site or ad that sent you here, your type of device and browser,
            and your approximate location, such as your city
          </li>
        </ul>
        <p>
          We don&apos;t record your screen or what you type, and we don&apos;t
          send PostHog your name, phone number or email address.
        </p>
        <p>
          PostHog saves cookies, which are small files in your browser. They hold
          a random ID so it can recognise a return visit, and it keeps a copy in
          your browser&apos;s storage. The cookies last for up to a year. They
          are only set after you press Allow, and they are deleted if you change
          to No thanks.
        </p>
        <p>
          PostHog stores this information for us in the United States. It is
          outside Canada, so the laws there apply to it. Your browser&apos;s
          internet (IP) address reaches PostHog when it connects. PostHog uses
          it to estimate your location, and we have set PostHog not to store
          it. See{" "}
          <PolicyLink href="https://posthog.com/privacy">
            PostHog&apos;s privacy policy
          </PolicyLink>
          .
        </p>
      </Section>

      <Section title="How long it is kept">
        <p>
          PostHog keeps these records for about one year. It may take a few more
          weeks to clear them out after that.
        </p>
      </Section>

      <Section title="How to say no">
        <p>
          Press No thanks when we ask, and none of the information above is
          recorded. The site works the same either way. Until you choose, your
          browser may fetch settings and code from PostHog, but it sends nothing about
          what you do here.
        </p>
        <p>
          You can change your mind at any time
          {TRACKING_ENABLED ? (
            <>
              :{" "}
              <PrivacyChoicesButton className="link-gold cursor-pointer" />
            </>
          ) : (
            " with the Cookie choices link at the bottom of every page"
          )}
          . If you change to No thanks, it stops right away. Your choice
          is saved in your browser, so clearing your browser&apos;s data means
          we will ask again.
        </p>
      </Section>

      <Section title="What is saved in your browser">
        <table className="block w-full text-left sm:table">
          <thead className="sr-only sm:not-sr-only sm:table-header-group">
            <tr className="border-b border-brand-cream/20 text-brand-cream">
              <th scope="col" className="py-3 pr-6 font-medium">Name</th>
              <th scope="col" className="py-3 pr-6 font-medium">What it does</th>
              <th scope="col" className="py-3 font-medium">How long it stays</th>
            </tr>
          </thead>
          <tbody className="block sm:table-row-group">
            {STORED.map(({ name, kind, use, kept }) => (
              <tr
                key={name}
                className="block border-b border-brand-cream/10 py-4 align-top sm:table-row"
              >
                <th
                  scope="row"
                  className="block font-normal sm:table-cell sm:w-2/5 sm:py-3 sm:pr-6"
                >
                  <span className="wrap-anywhere text-brand-cream">{name}</span>
                  <span className="block text-sm">{kind}</span>
                </th>
                <td className="block pt-2 sm:table-cell sm:py-3 sm:pr-6">
                  {use}
                </td>
                <td className="block pt-1 sm:table-cell sm:py-3">{kept}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section title="Basic visitor counts">
        <p>
          Our website host, Vercel, counts visits for us with Vercel Web
          Analytics, whichever button you press. It records the page, the site
          that sent you, and your general location, device and browser. It
          doesn&apos;t use cookies or tell us who you are. See{" "}
          <PolicyLink href="https://vercel.com/docs/analytics/privacy-policy">
            how Vercel handles this
          </PolicyLink>
          .
        </p>
      </Section>

      <Section title="Booking a job">
        <p>
          Our booking buttons open a form on Jobber, the service we use to
          manage our work. What you enter there is covered by{" "}
          <PolicyLink href="https://www.getjobber.com/privacy-policy/">
            Jobber&apos;s own privacy policy
          </PolicyLink>
          , and we don&apos;t track what you do there.
        </p>
        <p>
          The link to the form includes a short label saying how you found us,
          such as &ldquo;Google&rdquo; or &ldquo;Facebook Ads&rdquo;, and the
          name of the ad campaign if there was one. This shows us which
          advertising works. The label is saved in your browser for up to 30
          days, whichever button you press, and reaches Jobber only if you open
          a booking form.
        </p>
      </Section>

      <Section title="Your rights">
        <p>
          You can ask to see the personal information we have about you, ask us
          to correct or delete it, or tell us to stop using it. We may have to
          keep some records, such as invoices for tax.
        </p>
        <p>
          Website visits are different. PostHog knows visitors only by a random
          ID, not by name, so we can&apos;t tell which visits were yours to show
          or delete them. Changing to No thanks deletes the cookies and stops
          any new records. Older ones are cleared after about a year.
        </p>
      </Section>

      <Section title="Questions and complaints">
        <p>
          {BUSINESS.owner}, the owner, is responsible for privacy at{" "}
          {BUSINESS.name}. Email{" "}
          <a href={`mailto:${BUSINESS.email}`} className="link-gold">
            {BUSINESS.email}
          </a>{" "}
          or call{" "}
          <a href={PHONE_HREF} className="link-gold">
            {BUSINESS.phone}
          </a>
          .
        </p>
        <p>
          Please contact us first, so we can try to put it right. If you are not
          satisfied with our answer, you can complain to the{" "}
          <PolicyLink href="https://www.priv.gc.ca/en/report-a-concern/">
            Privacy Commissioner of Canada
          </PolicyLink>
          .
        </p>
      </Section>

      <Section title="Changes to this page">
        <p>
          If we change how we handle your information, we will update this page
          and the date at the top. If we want to use cookies for something new,
          we will ask you again first.
        </p>
      </Section>
    </article>
  );
}
