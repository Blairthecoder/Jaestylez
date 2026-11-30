import type { Metadata } from 'next';
import { SiteShell } from '@/app/site-shell';
import { PageBanner } from '@/app/components/sections';
import { Faq } from '@/app/components/landing-client';
import { Testimonials } from '@/app/components/reviews-ui';
import { PriceGuideTable } from '@/app/components/price-guide';
import { ProductPairing } from '@/app/components/product-pairing';
import { reviewsFor } from '@/app/content/reviews';
import { photoMd, photos } from '@/app/content/photos';
import { retwistOnly } from '@/app/content/top-services';
import { getServices } from '@/app/lib/wix-server';
import { priceGroups, rangeLabel } from '@/app/lib/price-guide';
import { breadcrumbSchema, faqSchema, pageMeta, siteUrl } from '@/app/lib/seo';
import { site } from '@/app/site-data';

// Men's services are Jae's #2 booking by volume ("Man Bund simple half shaved", Wix orders report Nov 2026),
// and "man bund" already shows in Search Console, but the site had no page for them.
export const metadata: Metadata = pageMeta({
  title: "Men's Locs in Houston | Retwist, Man Bun & Half-Shaved Styles",
  description:
    "Men's loc retwists, man bun styles with a half-shaved finish, starter locs and men's braids in Stafford, TX. Live prices and online booking. Serving Sugar Land and Houston.",
  path: '/mens-locs',
});

const faqs = [
  {
    q: "How often should men retwist their locs?",
    a: 'Every 4 to 6 weeks for palm-rolled locs and every 6 to 10 weeks for interlocked locs. If you work out daily or wear a hat often, interlocking holds longer between visits.',
  },
  {
    q: 'Can you retwist and style my locs into a bun in one visit?',
    a: 'Yes. Book the man bun option and the retwist, shampoo and style are done in the same appointment.',
  },
  {
    q: 'Do you shave or line up the sides?',
    a: 'The half-shaved option keeps the sides clean so the bun stands out. Tell Jae what you have now when you book and she will confirm what fits your cut.',
  },
  {
    q: 'Can I start locs on short hair?',
    a: 'Yes. Comb coils can start on short hair. Book starter locs or a consultation if you are not sure your hair is long enough.',
  },
  {
    q: 'How long does a men’s retwist take?',
    a: 'Times for each option are listed when you book. Loc count and length change the time, and Jae confirms before starting if your service needs to move up a tier.',
  },
];

export default async function Page() {
  const services = await getServices();
  const groups = priceGroups(services);
  const mens = groups.filter((g) => g.key === 'mens');
  const retwist = retwistOnly(services);
  const mensRange = mens[0] ? rangeLabel(mens[0]) : '';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: "Men's locs",
        serviceType: "Men's loc retwist and styling",
        description: metadata.description,
        provider: { '@id': `${siteUrl}/#business` },
        areaServed: ['Stafford', 'Sugar Land', 'Missouri City', 'Richmond', 'Houston'].map((name) => ({ '@type': 'City', name })),
      },
      faqSchema(faqs),
      breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: "Men's Locs" }]),
    ],
  };

  return (
    <SiteShell header="three" footerClassName="mt-80">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageBanner title="Men's Locs" crumbs={[{ label: 'Services', href: '/services' }, { label: "Men's Locs" }]} />

      <section className="service-details-area py-130 rpt-90 rpb-100">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-9">
              <div className="service-details-content">
                <span className="landing-eyebrow">Stafford, TX · Serving Greater Houston</span>
                <h2>Men&apos;s loc retwists and man bun styles</h2>
                <p className="landing-lead">
                  Clean roots, neat parts and a style that holds up through work, the gym and Houston heat. {site.ownerNickname}{' '}
                  retwists, styles and maintains men&apos;s locs, from starter locs to long locs pulled into a bun with
                  a half-shaved finish.
                </p>
                <div className="quick-answer mb-30">
                  <p className="mb-0">
                    <strong>Short answer:</strong> men&apos;s locs need a retwist every 4 to 6 weeks (palm roll) or 6 to
                    10 weeks (interlocking).
                    {mensRange ? ` Men's styles at Jae Stylez: ${mensRange}.` : ''}
                    {retwist?.price ? ` A retwist only starts at ${retwist.price}.` : ''}
                  </p>
                </div>
                <div className="landing-ctas">
                  <a className="theme-btn" href={mens[0]?.services[0]?.bookingUrl ?? site.bookHref} data-track="book_click">
                    book a man bun <i className="far fa-long-arrow-right"></i>
                  </a>
                  {retwist && (
                    <a className="theme-btn style-four" href={retwist.bookingUrl} data-track="book_click">
                      book a retwist only
                    </a>
                  )}
                </div>

                <div className="row my-45">
                  <div className="col-6">
                    <img src={photoMd(photos.locsTop)} alt={photos.locsTop.alt} loading="lazy" decoding="async" style={{ width: '100%', height: 'auto', borderRadius: 8 }} />
                  </div>
                  <div className="col-6">
                    <img src={photoMd(photos.menBraids)} alt={photos.menBraids.alt} loading="lazy" decoding="async" style={{ width: '100%', height: 'auto', borderRadius: 8 }} />
                  </div>
                </div>

                {mens.length > 0 && (
                  <div className="content mb-45" id="prices">
                    <h2>Men&apos;s services and prices</h2>
                    <PriceGuideTable groups={mens} detailed />
                    <p className="mt-15">
                      Every retwist also works for men&apos;s locs. <a href="/loc-retwist-and-palm-roll#prices">See retwist prices</a>.
                    </p>
                  </div>
                )}

                <div className="content mb-45">
                  <h2>What&apos;s included</h2>
                  <ul className="list-style-one">
                    <li>Root check for thinning, buildup and locs starting to join</li>
                    <li>Shampoo with every loc service</li>
                    <li>Retwist with palm rolling or interlocking, matched to how your locs were started</li>
                    <li>Bun, barrels or two-strand style finished in the same visit</li>
                    <li>Fully dried before you leave so the retwist holds</li>
                  </ul>
                </div>

                <div className="content mb-45">
                  <h2>Which maintenance fits your routine</h2>
                  <p>
                    <strong>Palm rolling</strong> is the gentlest option and holds 4 to 6 weeks.{' '}
                    <strong>Interlocking</strong> holds 6 to 10 weeks through sweat, washing and swimming, which is why
                    a lot of men who train or work outside choose it. Not sure? Take the <a href="/loc-quiz">loc quiz</a>{' '}
                    or read <a href="/blog/palm-roll-vs-interlocking-loc-maintenance/">palm roll vs interlocking</a>.
                  </p>
                  <p>
                    Starting from scratch? See <a href="/starter-locs">starter locs</a>. Want to plan your next visit? Use the{' '}
                    <a href="/retwist-calculator">retwist calculator</a>.
                  </p>
                </div>

                <ProductPairing
                  title="Between visits"
                  intro="Scalp oil and a water-based gel keep roots neat and the scalp healthy under a bun."
                  compact
                />

                <div className="content mb-45">
                  <h2>Men&apos;s locs FAQ</h2>
                  <Faq items={faqs} initialOpen={null} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Testimonials reviews={reviewsFor(['locs', 'retwist', 'maintenance'], 3)} />
    </SiteShell>
  );
}
