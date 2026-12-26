/** Visitor tracking with PostHog. Nothing is sent unless the visitor allows it. */
import type { CaptureResult, PostHog } from "posthog-js";

const TOKEN = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
/** Without a token the site runs with no bar and no tracking. */
export const TRACKING_ENABLED = Boolean(TOKEN);

export type Choice = "allowed" | "denied";

const CHOICE_KEY = "levere-tracking-choice";
const BAR_ATTRIBUTE = "data-privacy-bar";
export const PRIVACY_BAR_ID = "privacy-bar";

/**
 * Runs before the first paint, so the bar is in place from the start instead
 * of pushing the page down later.
 */
export const SHOW_BAR_SCRIPT = `try{var c=localStorage.getItem("${CHOICE_KEY}")}catch(e){}if(c!=="allowed"&&c!=="denied")document.documentElement.setAttribute("${BAR_ATTRIBUTE}","")`;

export const isAdminPath = (path: string) => /^\/admin(\/|$)/.test(path);

// --- The visitor's choice ---------------------------------------------------

const listeners = new Set<() => void>();
// Used when storage is blocked: the choice then lasts for this page view.
let choiceInMemory: Choice | null = null;

export function readChoice(): Choice | null {
  try {
    const saved = localStorage.getItem(CHOICE_KEY);
    return saved === "allowed" || saved === "denied" ? saved : null;
  } catch {
    return choiceInMemory;
  }
}

/** Also fires when the choice changes in another tab. */
export function subscribeToChoice(onChange: () => void) {
  listeners.add(onChange);
  window.addEventListener("storage", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function saveChoice(choice: Choice) {
  choiceInMemory = choice;
  try {
    localStorage.setItem(CHOICE_KEY, choice);
  } catch {}
  document.documentElement.removeAttribute(BAR_ATTRIBUTE);
  listeners.forEach((listener) => listener());
}

export function openPrivacyBar() {
  document.documentElement.setAttribute(BAR_ATTRIBUTE, "");
  document.getElementById(PRIVACY_BAR_ID)?.focus();
}

// --- PostHog ----------------------------------------------------------------

const mayTrack = () =>
  readChoice() === "allowed" && !isAdminPath(location.pathname);

const isAdminUrl = (value: unknown) =>
  typeof value === "string" &&
  isAdminPath(value.replace(/^https?:\/\/[^/]+/, "").split(/[?#]/)[0]);

/** Last check before anything leaves the browser, recordings included. */
function beforeSend(event: CaptureResult | null): CaptureResult | null {
  if (!event || !mayTrack() || isAdminUrl(event.properties.$current_url)) {
    return null;
  }
  // A public page can still name an /admin page as the one before it.
  for (const props of [event.properties, event.$set, event.$set_once]) {
    for (const key in props) {
      if (isAdminUrl(props[key])) delete props[key];
    }
  }
  return event;
}

let posthog: PostHog | undefined;
let loading: Promise<PostHog> | undefined;

function load() {
  loading ??= import("posthog-js").then((module) => {
    posthog = module.default;
    posthog.init(TOKEN!, {
      api_host: "https://us.i.posthog.com",
      defaults: "2026-08-30", // page views on every page change, among others
      opt_out_capturing_by_default: true,
      opt_out_persistence_by_default: true,
      persistence: "localStorage", // no cookies
      // A queue would still be sent after the visitor changes to "No thanks".
      request_batching: false,
      before_send: beforeSend,
      capture_dead_clicks: true,
      mask_personal_data_properties: true, // ad click IDs
      disable_session_recording: isAdminPath(location.pathname),
      session_recording: {
        maskAllInputs: true,
        recordHeaders: false,
        recordBody: false,
        // Also runs on the page address, which can hold ad click IDs.
        maskCapturedNetworkRequestFn: (request) => {
          request.name = request.name?.split("?")[0];
          return request;
        },
      },
      // Unused features that would add requests or show things on the page.
      advanced_disable_feature_flags: true,
      capture_heatmaps: false,
      capture_performance: false,
      disable_surveys: true,
      disable_conversations: true,
      disable_product_tours: true,
    });
    applyChoice();
    return posthog;
  });
  return loading;
}

function applyChoice() {
  if (!posthog) return;
  if (readChoice() === "allowed") {
    posthog.opt_in_capturing({ captureEventName: false });
  } else if (posthog.has_opted_in_capturing() || readChoice() === "denied") {
    posthog.opt_out_capturing();
  }
}

/** Call when the choice changes, or on entering or leaving /admin. */
export function updateTracking(admin: boolean) {
  if (posthog) {
    if (admin) posthog.stopSessionRecording();
    else posthog.startSessionRecording();
    applyChoice();
    return;
  }
  const start = () => {
    // Someone who said no doesn't contact PostHog at all on later visits.
    if (readChoice() === "denied" || isAdminPath(location.pathname)) return;
    load().catch(() => {});
  };
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start, { once: true });
}

/** Sent as a beacon, so it survives a click that leaves the site. */
export function track(event: string, properties: Record<string, string>) {
  if (!mayTrack()) return;
  load()
    .then((ph) =>
      ph.capture(event, properties, {
        send_instantly: true,
        transport: "sendBeacon",
      }),
    )
    .catch(() => {});
}
