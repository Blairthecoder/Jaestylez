import type { Metadata } from 'next';
import { SiteShell } from '@/app/site-shell';
import { PageBanner } from '@/app/components/sections';
import { Testimonials } from '@/app/components/reviews-ui';
import { PriceGuideTable } from '@/app/components/price-guide';
import { allReviews } from '@/app/content/reviews';
import { photoMd, photos } from '@/app/content/photos';
import { getServices } from '@/app/lib/wix-server';
import { priceGroups } from '@/app/lib/price-guide';
import { breadcrumbSchema, pageMeta } from '@/app/lib/seo';
import { newClientOffer, site } from '@/app/site-data';

// Landing page for Instagram / TikTok bio links, Google Business Profile posts and any paid social.
// Link to it with UTM tags (see docs/utm-links.md). Kept out of the index: it repeats content from the service pages.
export const metadata: Metadata = {
  ...pageMeta({
    title: 'New Clients | Book Your First Loc Appointment | Jae Stylez',
    description:
      'New to Jae Stylez? What to expect at your first loc or natural hair appointment in Stafford, TX, current prices, and how to book.',
    path: '/new-clients',
  }),
  robots: { index: false, follow: true },
};

const STEPS = [
  {
    title: 'Pick your service',
    text: 'Not sure? Take the 1-minute loc quiz or book an in-salon consultation.',
  },
  {
    title: 'Reserve with a deposit',
    text: 'A non-refundable deposit holds your time and comes off your total.',
  },
  {
    title: 'Come in with clean, detangled hair',
    text: 'Shampoo is included with every service except braided styles.',
  },
  {
    title: 'Leave with a plan',
    text: 'Jae walks you through aftercare and your next maintenance date before you leave.',
  },
];

const SHOWCASE = [
  'locsTop',
  'locsTwisted',
  'starterSide',
  'locsPonytail',
  'twists',
  'locsUpdo',
]
  .map((k) => photos[k])
  .filter(Boolean);

export default async function Page() {
  const groups = priceGroups(await getServices()).filter((g) =>
    [
      'retwist',
      'interlock',
      'starter',
      'instant',
      'microlocs',
      'twists',
    ].includes(g.key),
  );
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'New Clients' }]),
    ],
  };
  return (
    <SiteShell header="three" footerClassName="mt-80">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageBanner
        title="New Clients Start Here"
        crumbs={[{ label: 'New Clients' }]}
      />

      <section className="pt-120 rpt-90 pb-60">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-8 col-lg-10 text-center">
              <span className="landing-eyebrow">
                Licensed loctician · Stafford, TX
              </span>
              <h2 className="mb-20">
                Healthy locs, clean parts, no tension at the root
              </h2>
              <p>
                {site.ownerNickname} has been doing locs and natural hair for
                clients across Stafford, Sugar Land, Missouri City, Richmond and
                Houston for years. Here is everything you need for your first
                visit.
              </p>
              {newClientOffer && (
                <div className="quick-answer my-30 text-left">
                  <p className="mb-0">
                    <strong>{newClientOffer.headline}.</strong>{' '}
                    {newClientOffer.terms}
                  </p>
                </div>
              )}
              <div className="landing-ctas justify-content-center mt-30">
                <a className="theme-btn" href={site.bookHref}>
                  book your first visit{' '}
                  <i className="far fa-long-arrow-right"></i>
                </a>
                <a className="theme-btn style-four" href="/loc-quiz">
                  take the loc quiz
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-60">
        <div className="container">
          <div className="row">
            {SHOWCASE.map((p) => (
              <div key={p.file} className="col-lg-4 col-6 mb-30">
                <img
                  src={photoMd(p)}
                  alt={p.alt}
                  loading="lazy"
                  decoding="async"
                  style={{ width: '100%', height: 'auto', borderRadius: 8 }}
                />
              </div>
            ))}
          </div>
          <p className="text-center">
            <a href="/hair-styles">See more work in the gallery</a>
          </p>
        </div>
      </section>

      <section className="bg-lighter-two pt-100 rpt-80 pb-100 rpb-80">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-9 col-lg-10">
              <h2 className="mb-30 text-center">
                How your first appointment works
              </h2>
              <div className="row">
                {STEPS.map((s, i) => (
                  <div key={s.title} className="col-md-6 mb-30">
                    <h3 className="h5">
                      {i + 1}. {s.title}
                    </h3>
                    <p className="mb-0">{s.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {groups.length > 0 && (
        <section className="pt-100 rpt-80 pb-40">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-xl-9 col-lg-10">
                <h2 className="mb-20">Popular services and prices</h2>
                <PriceGuideTable groups={groups} />
                <p className="mt-15">
                  <a href="/pricing">Full price list</a> · {site.address} ·{' '}
                  <a href={site.phoneHref}>{site.phone}</a>
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      <Testimonials reviews={allReviews.slice(0, 6)} />
    </SiteShell>
  );
}
