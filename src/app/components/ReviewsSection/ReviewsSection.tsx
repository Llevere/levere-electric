import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import SectionHeader from "@/components/SectionHeader";
import { REVIEWS } from "./reviews";
import { StarIcon, GoogleIcon } from "./icons";
import { BUSINESS } from "@/lib/site";

// Google ignores self-authored aggregateRating/review markup on LocalBusiness
// pages, and a "3 reviews" count understated the real Google count, so the
// review JSON-LD was removed. The reviews stay visible as plain text.

function formatMonth(dateString: string): string {
  // Absolute dates: pages are prerendered, so "x months ago" went stale.
  return new Date(`${dateString}T12:00:00Z`).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    timeZone: "UTC",
  });
}

type Review = (typeof REVIEWS)[number];

/** One review, shown in full. `featured` sets the larger type of the lead review. */
function ReviewFigure({
  review,
  featured = false,
}: {
  review: Review;
  featured?: boolean;
}) {
  return (
    <figure
      className={`flex h-full flex-col rounded-2xl border border-brand-cream/10 bg-brand-navy-2 ${
        featured ? "p-6 lg:p-10" : "p-6"
      }`}
    >
      <div
        className="flex gap-0.5"
        role="img"
        aria-label={`${review.rating} out of 5 stars`}
      >
        {Array.from({ length: 5 }, (_, i) => (
          <StarIcon key={i} filled={i < review.rating} />
        ))}
      </div>
      <blockquote
        className={`mt-4 whitespace-pre-line text-brand-cream/90 ${
          featured
            ? "text-lg leading-relaxed lg:text-xl lg:leading-relaxed"
            : "text-sm leading-relaxed"
        }`}
      >
        {review.text}
      </blockquote>
      <figcaption className="mt-auto flex items-center justify-between gap-4 pt-6">
        <div>
          <div className="font-medium text-brand-cream">{review.name}</div>
          <div className="text-sm text-brand-cream/65">
            {formatMonth(review.date)}
          </div>
        </div>
        <GoogleIcon />
      </figcaption>
    </figure>
  );
}

export default function ReviewsSection() {
  // The longest review leads; the rest sit beside it.
  const [lead, ...rest] = [...REVIEWS].sort(
    (a, b) => b.text.length - a.text.length,
  );

  return (
    <section
      aria-labelledby="reviews-heading"
      className="border-t border-brand-cream/10"
    >
      <div className="shell section-y">
        <SectionHeader
          id="reviews-heading"
          title="What our customers say"
          intro="A few of the reviews homeowners in London and area have left on Google."
          action={
            <a
              href={BUSINESS.googleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-quiet"
            >
              Read all of our reviews on Google
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          }
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ReviewFigure review={lead} featured />
          </div>
          <div className="grid gap-6 lg:col-span-5">
            {rest.map((review) => (
              <ReviewFigure key={review.name} review={review} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
