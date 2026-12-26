/** Works out where a visitor came from, as labels for the Jobber booking link. */

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const;

export type Labels = Partial<Record<(typeof UTM_KEYS)[number], string>>;

const STORAGE_KEY = "levere-lead-source";
const MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;

const GOOGLE_CLICK_IDS = ["gclid", "gbraid", "wbraid"];
export const PAID_MEDIUM = /^(cpc|ppc|ads?|paid.*)$/i;
const FACEBOOK_NAME = /^(facebook|fb|meta)$/i;
const INSTAGRAM_NAME = /^(instagram|ig)$/i;

// Search only: mail.google.com and similar count as ordinary links.
export const GOOGLE_SEARCH_HOST =
  /^((www\.)?google\.([a-z]{2,3}|com?\.[a-z]{2})|com\.google\.android\.googlequicksearchbox)$/;
export const FACEBOOK_HOST = /(^|\.)(facebook|fb)\.com$/;
export const INSTAGRAM_HOST = /(^|\.)instagram\.com$/;

/** `save: "ifEmpty"` never replaces a source that is already saved. */
type Landing = { labels: Labels; save: "always" | "ifEmpty" };

function fromAddress(search: string): Landing | null {
  const params = new URLSearchParams(search);
  const given: Labels = {};
  for (const key of UTM_KEYS) {
    const value = params.get(key)?.trim();
    if (value) given[key] = value;
  }

  const googleClick = GOOGLE_CLICK_IDS.some((id) => params.get(id));
  const source =
    given.utm_source ??
    (googleClick ? "google" : params.get("fbclid") ? "facebook" : null);
  if (!source) return null;

  const paid = PAID_MEDIUM.test(given.utm_medium ?? "");
  let name = source;
  let medium: string | undefined;
  if (/^google$/i.test(source)) {
    const ad = googleClick || paid;
    name = ad ? "Google Ads" : "Google";
    medium = ad ? "cpc" : "organic";
  } else if (FACEBOOK_NAME.test(source)) {
    name = paid ? "Facebook Ads" : "Facebook";
    medium = "social";
  } else if (INSTAGRAM_NAME.test(source)) {
    name = paid ? "Instagram Ads" : "Instagram";
    medium = "social";
  }

  return {
    labels: {
      ...(medium && { utm_medium: medium }),
      ...given,
      utm_source: name,
    },
    // A bare fbclid is neither an ad nor a labelled link.
    save: given.utm_source || googleClick || paid ? "always" : "ifEmpty",
  };
}

function fromReferrer(referrer: string, ownHost: string): Labels {
  const bare = (host: string) => host.replace(/^www\./, "");
  let host = "";
  try {
    host = new URL(referrer).hostname;
  } catch {}

  if (!host || bare(host) === bare(ownHost)) {
    return { utm_source: "Website", utm_medium: "direct" };
  }
  if (GOOGLE_SEARCH_HOST.test(host)) {
    return { utm_source: "Google", utm_medium: "organic" };
  }
  if (FACEBOOK_HOST.test(host)) {
    return { utm_source: "Facebook", utm_medium: "social" };
  }
  if (INSTAGRAM_HOST.test(host)) {
    return { utm_source: "Instagram", utm_medium: "social" };
  }
  return {
    utm_source: "Website",
    utm_medium: "referral",
    utm_content: bare(host),
  };
}

function readSaved(): Labels | null {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if (saved?.labels?.utm_source && Date.now() - saved.at < MAX_AGE_MS) {
      return saved.labels;
    }
    localStorage.removeItem(STORAGE_KEY);
  } catch {}
  return null;
}

function save(labels: Labels) {
  // "Website" is the fallback; saving it would hide a better source later.
  if (/^website$/i.test(labels.utm_source ?? "")) return;
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ labels, at: Date.now() }),
    );
  } catch {}
}

/** Call once per page load: address, then saved source, then referrer. */
export function resolveLeadSource(): Labels {
  const landing = fromAddress(location.search);
  const saved = readSaved();
  if (landing) {
    if (landing.save === "always" || !saved) save(landing.labels);
    return landing.labels;
  }
  if (saved) return saved;

  const labels = fromReferrer(document.referrer, location.hostname);
  save(labels);
  return labels;
}

/** Adds the labels to a Jobber link, replacing any already on it. */
export function labelledUrl(href: string, labels: Labels): string {
  const url = new URL(href);
  for (const key of UTM_KEYS) {
    const value = labels[key];
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  // %20 instead of "+" for spaces, so every decoder reads "Google Ads".
  url.search = url.search.replace(/\+/g, "%20");
  return url.href;
}
