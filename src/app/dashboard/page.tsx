import type { Metadata } from "next";
import Image from "next/image";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { hasPassword, isLoggedIn } from "./auth";
import LoginForm from "./LoginForm";
import {
  COUNTING_SINCE,
  DIRECT,
  PERIODS,
  getNumbers,
  type Count,
  type Days,
  type Row,
} from "./numbers";

export const metadata: Metadata = {
  title: { absolute: "Your website numbers" },
  description: null,
  openGraph: null,
  twitter: null,
  robots: { index: false, follow: false },
};

const people = (n: number) =>
  `${n.toLocaleString("en-CA")} ${n === 1 ? "person" : "people"}`;

function comparison({ now, before }: Count, days: Days) {
  if (before === null) return null;
  const change = now - before;
  if (change === 0) return `Same as the ${days} days before`;
  const amount = Math.abs(change).toLocaleString("en-CA");
  return `${amount} ${change > 0 ? "more" : "fewer"} than the ${days} days before`;
}

function Action({
  count,
  days,
  did,
  note,
}: {
  count: Count;
  days: Days;
  did: string;
  note: string;
}) {
  const change = comparison(count, days);
  return (
    <div className="border-t border-brand-cream/20 pt-5">
      <h2 className="text-xl font-medium leading-snug">
        <span className="block text-5xl tracking-[-0.02em] text-brand-gold">
          {count.now.toLocaleString("en-CA")}
        </span>
        <span className="mt-2 block">{did}</span>
      </h2>
      {change && <p className="mt-1">{change}</p>}
      <p className="mt-2 text-brand-warm-300">{note}</p>
    </div>
  );
}

function Ranking({
  title,
  rows,
  empty,
}: {
  title: string;
  rows: Row[];
  empty: string;
}) {
  return (
    <section>
      <h2 className="text-xl font-medium">{title}</h2>
      {rows.length === 0 && <p className="mt-4 text-brand-warm-300">{empty}</p>}
      <ol className="mt-4 space-y-2">
        {rows.map((row) => (
          <li key={row.name}>
            <div className="relative flex justify-between gap-4 px-3 py-2.5">
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 rounded bg-brand-navy-3"
                style={{ width: `${(row.people / rows[0].people) * 100}%` }}
              />
              <span className="relative min-w-0 break-words">{row.name}</span>
              <span className="relative shrink-0 font-medium">
                {people(row.people)}
              </span>
            </div>
            {row.name === DIRECT && (
              <p className="mt-1 px-3 text-sm text-brand-warm-300">
                They typed the address, used a bookmark, or we can&apos;t tell.
              </p>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

async function Numbers({ days }: { days: Days }) {
  const numbers = await getNumbers(days).catch((error) => {
    console.error("Dashboard numbers failed:", error);
    return null;
  });
  if (!numbers) {
    return (
      <p role="alert" className="mt-10 text-xl">
        The numbers aren&apos;t loading right now. Your website is not affected.
        Try again in a few minutes, and tell Matt if it keeps happening.
      </p>
    );
  }

  const { visitors, booking, phone, sources, bookingPages } = numbers;
  const since = COUNTING_SINCE.toLocaleDateString("en-CA", {
    dateStyle: "long",
    timeZone: "America/Toronto",
  });
  return (
    <>
      <h1 className="mt-10 text-4xl font-medium leading-[1.1] tracking-[-0.02em] sm:text-5xl">
        <span className="text-brand-gold">{people(visitors.now)}</span> visited
        your website in the last {days} days
      </h1>
      <p className="mt-4 text-xl">
        {comparison(visitors, days) ??
          `Counting started on ${since}, so it's too soon to compare.`}
      </p>

      <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
        <Action
          count={booking}
          days={days}
          did="pressed a booking button"
          note="This opens the request form. Check Jobber to see who sent it."
        />
        <Action
          count={phone}
          days={days}
          did="pressed your phone number"
          note="Calls dialled by hand aren't counted."
        />
      </div>

      <div className="mt-14 grid gap-12 md:grid-cols-2">
        <Ranking
          title="Where visitors came from"
          rows={sources}
          empty="No visitors in this time."
        />
        <Ranking
          title="Where they pressed a booking button"
          rows={bookingPages}
          empty="Nobody pressed a booking button in this time."
        />
      </div>

      <p className="mt-14 max-w-2xl border-t border-brand-cream/20 pt-5 text-brand-warm-300">
        Only people who press Allow on the cookie message are counted, so the
        real numbers are higher. Someone who visits on a phone and a computer
        counts as two people.
      </p>
    </>
  );
}

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ days?: string }>;
}) {
  // On the live site this page only exists at the analytics address.
  if (
    process.env.VERCEL_ENV === "production" &&
    (await headers()).get("host") !== "analytics.levere-electric.ca"
  ) {
    notFound();
  }

  const loggedIn = await isLoggedIn();
  const { days: asked } = await searchParams;
  const days = PERIODS.find((period) => String(period) === asked) ?? 7;

  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-8 sm:py-12">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
        <Image
          src="/FullLogo.png"
          alt="Levere Electric"
          width={176}
          height={80}
          priority
          className="h-16 w-36 object-contain object-left"
        />
        {loggedIn && (
          <nav aria-label="Time period" className="flex gap-1">
            {PERIODS.map((period) => (
              <a
                key={period}
                href={`?days=${period}`}
                aria-current={period === days ? "page" : undefined}
                className="flex min-h-11 items-center rounded-lg px-3 hover:bg-brand-navy-3 aria-[current]:bg-brand-cream aria-[current]:font-medium aria-[current]:text-brand-navy"
              >
                {period} days
              </a>
            ))}
          </nav>
        )}
      </div>

      {loggedIn ? (
        <Numbers days={days} />
      ) : (
        <>
          <h1 className="mt-12 text-4xl font-medium tracking-[-0.02em]">
            Your website numbers
          </h1>
          {hasPassword() ? (
            <LoginForm />
          ) : (
            <p className="mt-4 text-xl">This page isn&apos;t set up yet.</p>
          )}
        </>
      )}
    </div>
  );
}
