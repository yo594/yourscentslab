export type PixelEvent =
  | "PageView"
  | "ViewContent"
  | "AddToCart"
  | "InitiateCheckout"
  | "Purchase"
  | "Lead";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export function trackPixelEvent(event: PixelEvent, payload?: Record<string, unknown>) {
  if (typeof window === "undefined" || !window.fbq) {
    return;
  }

  window.fbq("track", event, payload ?? {});
}

