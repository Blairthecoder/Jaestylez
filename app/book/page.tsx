import type { Metadata } from 'next';
import { breadcrumbSchema, faqSchema, pageMeta, siteUrl } from '@/app/lib/seo';
import { SiteShell } from '@/app/site-shell';
import { BookingFlow } from '@/app/components/booking-flow';
import { PageBanner } from '@/app/components/sections';
import { PriceGuideTable } from '@/app/components/price-guide';
import { Faq } from '@/app/components/landing-client';
import { getServices } from '@/app/lib/wix-server';
import { priceGroups } from '@/app/lib/price-guide';
import { areas } from '@/app/content/areas';
import { bookingFaqs, gettingHere, notice } from '@/app/content/booking';
import { site, styleLinks } from '@/app/site-data';

// "book online" had 258 impressions on the old Wix URL. Target the money query directly and give Google real text to index
// (the picker below is client-rendered, so everything crawlable lives in this server-rendered content).
export const metadata: Metadata = pageMeta({
  title: 'Book a Loctician in Stafford, TX | Online Booking | Jae Stylez',
  description:
    'Book locs, retwists, starter locs, microlocs, twists or a silk press online with Jae Stylez in Stafford, TX. See live openings and prices, reserve with a deposit.',
  path: '/book',
});

// One static page serves every service: the service is picked from ?service=... in the browser.
export default async function Page() {
  const groups = priceGroups(await getServices());
  const faqs = bookingFaqs.slice(0, 8).map((f) => ({ q: f.q, a: f.a }));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      faqSchema(faqs),
      breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: 'Book Online' }]),
      {
        '@type': 'WebPage',
        '@id': `${siteUrl}/book/#page`,
        url: `${siteUrl}/book/`,
        name: 'Book a Loctician in Stafford, TX',
        about: { '@id': `${siteUrl}/#business` },
        potentialAction: {
          '@type': 'ReserveAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${siteUrl}/book/`,
            actionPlatform: [
              'http://schema.org/DesktopWebPlatform',
              'http://schema.org/MobileWebPlatform',
            ],
          },
          result: { '@type': 'Reservation', name: 'Hair appointment at Jae Stylez' },
        },
      },
    ],
  };

  return (
    <SiteShell header="three" footerClassName="mt-80">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageBanner
        title="Book a Loctician in Stafford, TX"
        crumbs={[{ label: 'Services', href: '/services' }, { label: 'Book Online' }]}
      />

      <section className="pt-100 rpt-70">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-9 col-lg-10 text-center">
              <h2 className="mb-20">Reserve your appointment with Jae</h2>
              <p>
                Pick a service, a day and a time below. Openings are live, and a deposit holds your spot. Jae Stylez is a
                licensed loctician at {site.address}, serving Stafford, Sugar Land, Missouri City and Southwest Houston.
                Appointments only, no walk-ins. {notice}
              </p>
              <p>
                <a href={site.phoneHref}>Call or text {site.phone}</a> if you are not sure what to book. The{' '}
                <a href="/services">in-salon consultation</a> is the right first step for new loc clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      <BookingFlow />

      <section className="pt-20 pb-60">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-9 col-lg-10">
              <h2 className="mb-20">Services and prices you can book online</h2>
              <PriceGuideTable groups={groups} />
              <p className="mt-20">
                Full price list on the <a href="/pricing">pricing page</a>. Not sure which loc service fits? Take the{' '}
                <a href="/loc-quiz">2-minute loc quiz</a> or use the <a href="/retwist-calculator">retwist calculator</a>.
              </p>
              <ul className="list-style-one mt-20">
                {styleLinks
                  .filter((l) => l.href)
                  .map((l) => (
                    <li key={l.href}>
                      <a href={l.href}>{l.label}</a>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-60">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-9 col-lg-10">
              <h2 className="mb-20">Hours and location</h2>
              <p>
                <a href={site.mapsUrl}>{site.address}</a>. {gettingHere.join(' ')}
              </p>
              <ul className="list-style-one">
                {site.hours.map((h) => (
                  <li key={h.day}>
                    {h.day}: {h.time}
                  </li>
                ))}
              </ul>
              <p className="mt-20">
                Booking from nearby?{' '}
                {areas.map((a, i) => (
                  <span key={a.slug}>
                    {i > 0 && ', '}
                    <a href={`/areas/${a.slug}`}>{a.city}</a>
                  </span>
                ))}
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-100 rpb-70">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-9 col-lg-10">
              <h2 className="mb-20">Booking questions</h2>
              <Faq items={faqs} initialOpen={null} />
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
