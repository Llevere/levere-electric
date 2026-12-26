import "server-only";
import { getPost } from "@/blog/posts";
import { MOBILE_EXTRA_ITEMS, NAV_ITEMS } from "@/components/Nav/navItems";
import {
  FACEBOOK_HOST,
  GOOGLE_SEARCH_HOST,
  INSTAGRAM_HOST,
  PAID_MEDIUM,
} from "@/lib/leadSource";

const QUERY_URL = "https://us.posthog.com/api/projects/845997/query/";

export const PERIODS = [7, 30, 90] as const;
export type Days = (typeof PERIODS)[number];

/** The first day visits were counted. */
export const COUNTING_SINCE = new Date("2026-12-26T00:00:00-05:00");

/** `before` is the same length of time just before; null when it wasn't all counted. */
export type Count = { now: number; before: number | null };
export type Row = { name: string; people: number };

type Cell = string | number | null;

async function ask(name: string, query: string): Promise<Cell[][]> {
  const response = await fetch(QUERY_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.POSTHOG_PERSONAL_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query: { kind: "HogQLQuery", query }, name }),
    next: { revalidate: 300 },
  });
  if (!response.ok) throw new Error(`PostHog answered ${response.status}`);
  const { results } = await response.json();
  if (!Array.isArray(results)) throw new Error("PostHog sent no results");
  return results;
}

// Leaves out preview copies of the site.
const ON_SITE =
  "properties.$host IN ('www.levere-electric.ca', 'levere-electric.ca')";

async function getTotals(days: Days) {
  const people = (event: string) => `
    uniqIf(person_id, event = '${event}' AND timestamp >= now() - INTERVAL ${days} DAY),
    uniqIf(person_id, event = '${event}' AND timestamp < now() - INTERVAL ${days} DAY)`;
  const [row] = await ask(
    "dashboard totals",
    `SELECT ${["$pageview", "booking_click", "phone_click"].map(people).join()}
    FROM events
    WHERE timestamp >= now() - INTERVAL ${days * 2} DAY
      AND event IN ('$pageview', 'booking_click', 'phone_click')
      AND ${ON_SITE}`,
  );
  const canCompare =
    Date.now() - days * 2 * 24 * 60 * 60 * 1000 >= COUNTING_SINCE.getTime();
  const count = (i: number): Count => ({
    now: Number(row[i]),
    before: canCompare ? Number(row[i + 1]) : null,
  });
  return { visitors: count(0), booking: count(2), phone: count(4) };
}

export const DIRECT = "Straight to your website";

function sourceName(
  referrer: string,
  utmSource: string,
  utmMedium: string,
  googleClick: boolean,
) {
  const ad = PAID_MEDIUM.test(utmMedium);
  const from = (name: RegExp, host: RegExp) =>
    utmSource ? name.test(utmSource) : host.test(referrer);

  if (googleClick) return "Google ads";
  if (from(/^google( ads)?$/i, GOOGLE_SEARCH_HOST)) {
    return ad ? "Google ads" : "Google";
  }
  if (from(/^(facebook|fb|meta)$/i, FACEBOOK_HOST)) {
    return ad ? "Facebook ads" : "Facebook";
  }
  if (from(/^(instagram|ig)$/i, INSTAGRAM_HOST)) {
    return ad ? "Instagram ads" : "Instagram";
  }
  if (utmSource) return utmSource;
  const site = referrer.replace(/^www\./, "");
  return !site || site === "$direct" || site === "levere-electric.ca"
    ? DIRECT
    : site;
}

/** Each visitor counts once, under where they first came from. */
async function getSources(days: Days): Promise<Row[]> {
  const first = (value: string) => `argMin(${value}, timestamp)`;
  const rows = await ask(
    "dashboard sources",
    `SELECT referrer, utm_source, utm_medium, google_click, count() AS people
    FROM (
      SELECT person_id,
        ${first("coalesce(properties.$referring_domain, '')")} AS referrer,
        ${first("coalesce(properties.utm_source, '')")} AS utm_source,
        ${first("coalesce(properties.utm_medium, '')")} AS utm_medium,
        ${first("coalesce(properties.gclid, '') != ''")} AS google_click
      FROM events
      WHERE timestamp >= now() - INTERVAL ${days} DAY
        AND event = '$pageview'
        AND ${ON_SITE}
      GROUP BY person_id
    )
    GROUP BY referrer, utm_source, utm_medium, google_click
    ORDER BY people DESC
    LIMIT 500`,
  );
  const totals = new Map<string, number>();
  for (const [referrer, source, medium, click, people] of rows) {
    const name = sourceName(
      String(referrer),
      String(source),
      String(medium),
      Boolean(click),
    );
    totals.set(name, (totals.get(name) ?? 0) + Number(people));
  }
  return [...totals]
    .map(([name, people]) => ({ name, people }))
    .sort((a, b) => b.people - a.people)
    .slice(0, 5);
}

function pageName(path: string) {
  if (path === "/") return "Home page";
  if (path === "/book") return "Request a quote";
  const post = path.startsWith("/blog/") && getPost(path.slice(6));
  if (post) return post.title;
  const item = [...NAV_ITEMS, ...MOBILE_EXTRA_ITEMS].find(
    ({ href }) => href === path,
  );
  return item?.label ?? path;
}

async function getBookingPages(days: Days): Promise<Row[]> {
  const rows = await ask(
    "dashboard booking pages",
    `SELECT properties.page AS page, uniq(person_id) AS people
    FROM events
    WHERE timestamp >= now() - INTERVAL ${days} DAY
      AND event = 'booking_click'
      AND ${ON_SITE}
    GROUP BY page
    ORDER BY people DESC
    LIMIT 5`,
  );
  return rows.map(([page, people]) => ({
    name: pageName(String(page)),
    people: Number(people),
  }));
}

export async function getNumbers(days: Days) {
  const [totals, sources, bookingPages] = await Promise.all([
    getTotals(days),
    getSources(days),
    getBookingPages(days),
  ]);
  return { ...totals, sources, bookingPages };
}
