'use client';

import { useEffect } from 'react';

// GA4 plus site-wide conversion events. Set NEXT_PUBLIC_GA_ID (G-XXXXXXX) in Netlify to turn it on; without it
// nothing loads and track() is a no-op. Mark these events as key events in GA4: book_click, phone_click,
// booking_confirmed, reminder_signup, quiz_complete.

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? '';

type Params = Record<string, string | number | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const UTM_KEY = 'jae-first-touch';

/** Send a GA4 event. Safe to call before GA loads or when GA is off. */
export function track(event: string, params: Params = {}) {
  if (typeof window === 'undefined' || !window.gtag) return;
  let firstTouch: Params = {};
  try {
    firstTouch = JSON.parse(window.sessionStorage.getItem(UTM_KEY) ?? '{}');
  } catch {}
  window.gtag('event', event, {
    ...firstTouch,
    ...params,
    page_path: window.location.pathname,
  });
}

const isBookingLink = (href: string) =>
  /#book\b|\/book\/?(\?|$)|\/services\/[^/]+\/?#book|bookings|book-online|booking-calendar/i.test(
    href,
  );

/** Loads gtag once and tracks booking/phone/email/directions clicks anywhere on the page. */
export function Analytics() {
  useEffect(() => {
    // Keep the first UTM source of the session so later conversions can be tied to the bio link or campaign.
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('utm_source') && !window.sessionStorage.getItem(UTM_KEY)) {
        window.sessionStorage.setItem(
          UTM_KEY,
          JSON.stringify({
            first_source: params.get('utm_source') ?? undefined,
            first_medium: params.get('utm_medium') ?? undefined,
            first_campaign: params.get('utm_campaign') ?? undefined,
          }),
        );
      }
    } catch {}

    if (GA_ID && !window.gtag) {
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
      document.head.appendChild(script);
      window.dataLayer = window.dataLayer ?? [];
      window.gtag = function gtag() {
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer!.push(arguments);
      };
      window.gtag('js', new Date());
      window.gtag('config', GA_ID);
    }

    function onClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const link = target?.closest?.('a, button') as
        | HTMLAnchorElement
        | HTMLButtonElement
        | null;
      if (!link) return;
      const explicit = link.getAttribute('data-track');
      const href =
        link instanceof HTMLAnchorElement
          ? (link.getAttribute('href') ?? '')
          : '';
      const label = (link.textContent ?? '').trim().slice(0, 60);
      if (explicit)
        return track(explicit, { link_text: label, link_url: href });
      if (href.startsWith('tel:'))
        return track('phone_click', { link_text: label });
      if (href.startsWith('mailto:'))
        return track('email_click', { link_text: label });
      if (/google\.com\/maps|maps\.app|goo\.gl\/maps/.test(href))
        return track('directions_click', { link_text: label });
      if (href && isBookingLink(href))
        return track('book_click', { link_text: label, link_url: href });
    }
    document.addEventListener('click', onClick, { capture: true });
    return () =>
      document.removeEventListener('click', onClick, { capture: true });
  }, []);
  return null;
}

/** Fires one event when mounted (e.g. booking_confirmed on the thank-you page). */
export function TrackOnMount({
  event,
  params,
}: {
  event: string;
  params?: Params;
}) {
  useEffect(() => {
    // Give gtag a moment to load on a fresh page view.
    const id = window.setTimeout(() => track(event, params), 600);
    return () => window.clearTimeout(id);
  }, [event, params]);
  return null;
}
