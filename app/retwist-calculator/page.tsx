import type { Metadata } from 'next';
import { SiteShell } from '@/app/site-shell';
import { PageBanner } from '@/app/components/sections';
import { Faq } from '@/app/components/landing-client';
import { RetwistCalculator } from '@/app/components/retwist-tools';
import { breadcrumbSchema, faqSchema, pageMeta, siteUrl } from '@/app/lib/seo';
import { locMethods } from '@/app/content/loc-methods';
import { ProductPairing } from '@/app/components/product-pairing';

// Targets the "how often to retwist locs" cluster (3,000+ monthly impressions) with a tool, and feeds the reminder list.
export const metadata: Metadata = pageMeta({
  title: 'Loc Retwist Schedule Calculator: When Is My Next Retwist?',
  description:
    'Enter your last loc appointment and maintenance method to see your next retwist dates, add them to your calendar, and get a reminder.',
  path: '/retwist-calculator',
});

const faqs = locMethods.map((m) => ({
  q: m.question,
  a: `Every ${m.weeks[0]} to ${m.weeks[1]} weeks. After a new install, the first visit is ${m.firstVisit[0]} to ${m.firstVisit[1]} weeks out. ${m.note}`,
}));

export default function Page() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'Loc Retwist Schedule Calculator',
        url: `${siteUrl}/retwist-calculator/`,
        applicationCategory: 'LifestyleApplication',
        operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
        provider: { '@id': `${siteUrl}/#business` },
      },
      faqSchema(faqs),
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Retwist Calculator' },
      ]),
    ],
  };
  return (
    <SiteShell header="three" footerClassName="mt-80">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageBanner
        title="Retwist Schedule Calculator"
        crumbs={[{ label: 'Loc Tools' }, { label: 'Retwist Calculator' }]}
      />
      <section className="pt-120 rpt-90 pb-60">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-9 col-lg-10">
              <h2 className="mb-20">When is my next retwist?</h2>
              <div className="quick-answer mb-35">
                <p className="mb-0">
                  <strong>Short answer:</strong> palm-rolled locs every 4 to 6
                  weeks, interlocked locs every 6 to 10 weeks, instant locs
                  every 8 to 10 weeks. Retwisting more often than that thins the
                  root. Pick your method and last visit below to get your dates.
                </p>
              </div>
              <RetwistCalculator />
              <p className="mt-30">
                Want the full explanation? Read{' '}
                <a href="/blog/how-often-should-you-retwist-locs-signs-it-is-time-for-maintenance/">
                  how often you should retwist locs
                </a>{' '}
                or compare{' '}
                <a href="/blog/palm-roll-vs-interlocking-loc-maintenance/">
                  palm rolling vs interlocking
                </a>
                .
              </p>
              <ProductPairing className="mt-50" />
              <h2 className="mt-50 mb-10">Maintenance by method</h2>
              <Faq items={faqs} initialOpen={null} />
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
