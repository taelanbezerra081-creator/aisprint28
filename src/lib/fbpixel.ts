// Meta Pixel ("Pixel AI Sprint") event helpers.
// The pixel base code (init + PageView) lives in the root route head
// (src/routes/__root.tsx) so it loads on every route, EN and ES.
// Purchase is intentionally NOT fired here: checkout and payment happen on
// Hotmart, which sends its own Purchase event for this same pixel.

export const FB_PIXEL_ID = "1959183192119508";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export function trackFbEvent(
  event: string,
  params?: Record<string, unknown>,
): void {
  if (typeof window === "undefined" || typeof window.fbq !== "function") {
    return;
  }
  if (params) {
    window.fbq("track", event, params);
  } else {
    window.fbq("track", event);
  }
}

const LEAD_STORAGE_KEY = "aisprint:lead-tracked";

/** Fire Lead exactly once per browser session, when the quiz is completed. */
export function trackLeadOnce(): void {
  if (typeof window === "undefined") return;
  try {
    if (window.sessionStorage.getItem(LEAD_STORAGE_KEY)) return;
    window.sessionStorage.setItem(LEAD_STORAGE_KEY, "1");
  } catch {
    // Storage unavailable (private mode, etc.) — still fire the event.
  }
  trackFbEvent("Lead", { content_name: "AI Sprint" });
}

/** Fire InitiateCheckout when a Hotmart checkout button is clicked. */
export function trackInitiateCheckout(value: number): void {
  trackFbEvent("InitiateCheckout", {
    content_name: "AI Sprint",
    value,
    currency: "USD",
  });
}
