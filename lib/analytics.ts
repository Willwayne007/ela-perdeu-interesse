export type AnalyticsEvent =
  | "analysis_started"
  | "analysis_completed"
  | "paywall_viewed"
  | "checkout_clicked";

type EventProperties = Record<string, string | number | boolean | undefined>;

export function trackEvent(event: AnalyticsEvent, properties: EventProperties = {}) {
  if (typeof window === "undefined") return;

  window.dispatchEvent(
    new CustomEvent("mvp_analytics_event", {
      detail: { event, properties, timestamp: new Date().toISOString() },
    }),
  );

  if (process.env.NODE_ENV !== "production") {
    console.info("[analytics]", event, properties);
  }
}
