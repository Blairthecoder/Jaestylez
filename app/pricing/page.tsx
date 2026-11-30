import type { Metadata } from 'next';
import { breadcrumbSchema, faqSchema, pageMeta, siteUrl } from '@/app/lib/seo';
import { SiteShell } from '@/app/site-shell';
import { PricingColumns, PricingTabs } from '@/app/components/live-services';
import { PageBanner } from '@/app/components/sections';
import { PriceGuideTable } from '@/app/components/price-guide';
import { Faq } from '@/app/components/landing-client';
import { getServices } from '@/app/lib/wix-server';
import { priceFaqs, priceGroups, rangeLabel } from '@/app/lib/price-guide';
import { site } from '@/app/site-data';

// GSC: /pricing had 139 impressions and 0 clicks; "retwist prices", "loc comb out price", "starter loc prices",
// "microlocs price" and "how much are instant locs" all show impressions. Title and table answer those directly.
export const metadata: Metadata = pageMeta({
  title: 'Loc Retwist Prices & Loc Service Prices in Houston | Jae Stylez',
  description:
    'Current prices for loc retwists, starter locs, microlocs, instant locs, comb outs, twists and silk press at Jae Stylez in Stafford, TX. Book online.',
  path: '/pricing',
});

export default async function Page() {
  const groups = priceGroups(await getServices());
  const retwist = groups.find((g) => g.key === 'retwist');
  const faqs = [
    ...priceFaqs(groups),
    {
      q: 'Is there a deposit?',
      a: 'Yes. A non-refundable deposit reserves your appointment and is applied to your service total. Reschedules need at least 48 hours notice.',
    },
    {
      q: 'Why can the final price change?',
      a: 'Length, density, loc count and time since your last visit change how long a service takes. If your service needs to move up a tier, Jae confirms it with you before starting.',
    },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      faqSchema(faqs),
      breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Pricing' }]),
      {
        '@type': 'OfferCatalog',
        name: 'Jae Stylez service prices',
        itemListElement: groups
          .filter((g) => g.from !== null)
          .map((g) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: g.label,
              provider: { '@id': `${siteUrl}/#business` },
            },
            priceSpecification: {
              '@type': 'PriceSpecification',
              priceCurrency: 'USD',
              minPrice: g.from,
              ...(g.to && g.to !== g.from ? { maxPrice: g.to } : {}),
            },
          })),
      },
    ],
  };

  return (
    <SiteShell header="three" footerClassName="mt-80">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageBanner
        title="Loc & Natural Hair Prices"
        crumbs={[{ label: 'Pricing' }]}
      />

      <section className="pt-120 rpt-90 pb-80 rpb-60">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-9 col-lg-10">
              <h2 className="mb-20">
                Loc and natural hair prices in Stafford, TX
              </h2>
              <div className="quick-answer mb-35">
                <p className="mb-0">
                  {retwist && retwist.from !== null ? (
                    <>
                      <strong>
                        Loc retwists at Jae Stylez: {rangeLabel(retwist)}.
                      </strong>{' '}
                    </>
                  ) : null}
                  Prices below come straight from the booking calendar. A
                  non-refundable deposit reserves your time and is applied to
                  your total. Every service includes a shampoo, except braided
                  styles.
                </p>
              </div>
              <PriceGuideTable groups={groups} />
              <div className="landing-ctas mt-30">
                <a className="theme-btn" href={site.bookHref}>
                  book online <i className="far fa-long-arrow-right"></i>
                </a>
                <a className="theme-btn style-four" href="/loc-quiz">
                  not sure what to book?{' '}
                  <i className="far fa-long-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pricing-plan-page bg-lighter-two pt-120 rpt-90 pb-130 rpb-100">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-6 col-lg-7 col-md-11">
              <div className="section-title text-center mb-65">
                <h2 className="title">full service menu</h2>
                <p>Every service, time and deposit, by category.</p>
                <span className="sub-title">Pricing</span>
              </div>
            </div>
          </div>
          <PricingTabs />
        </div>
      </section>

      <section className="pt-120 rpt-90 pb-60">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-8 col-lg-10">
              <h2 className="mb-10">Price questions</h2>
              <Faq items={faqs} initialOpen={null} />
            </div>
          </div>
        </div>
      </section>

      <section className="pricing-area-two pt-60 rpt-40 pb-100 rpb-70">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-6 col-lg-8">
              <div className="section-title text-center mb-65">
                <h2 className="title">most booked categories</h2>
                <p>
                  A quick look at what is on the menu. The full list is on the
                  Book Online page.
                </p>
                <span className="sub-title">Pricing</span>
              </div>
            </div>
          </div>
          <PricingColumns />
        </div>
      </section>
    </SiteShell>
  );
}
