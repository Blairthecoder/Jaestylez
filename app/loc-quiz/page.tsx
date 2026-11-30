import type { Metadata } from 'next';
import { SiteShell } from '@/app/site-shell';
import { PageBanner } from '@/app/components/sections';
import { LocQuiz } from '@/app/components/loc-quiz';
import { Testimonials } from '@/app/components/reviews-ui';
import { reviewsFor } from '@/app/content/reviews';
import { breadcrumbSchema, pageMeta } from '@/app/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Which Locs Are Right for Me? Starter, Instant or Microlocs Quiz',
  description:
    'Answer 4 quick questions to see whether starter locs, instant locs, microlocs, palm rolling or interlocking fits your hair and schedule. From a Stafford, TX loctician.',
  path: '/loc-quiz',
});

export default function Page() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Loc Quiz' }]),
    ],
  };
  return (
    <SiteShell header="three" footerClassName="mt-80">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageBanner
        title="Which Locs Are Right for You?"
        crumbs={[{ label: 'Loc Tools' }, { label: 'Loc Quiz' }]}
      />
      <section className="pt-120 rpt-90 pb-40">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-9 col-lg-10">
              <h2 className="mb-15">Find your loc method in four questions</h2>
              <p className="mb-35">
                Starter locs or instant locs? Palm rolling or interlocking? Four
                questions, then a recommendation based on how Jae matches
                methods to hair and schedules in the chair.
              </p>
              <LocQuiz />
            </div>
          </div>
        </div>
      </section>
      <Testimonials
        reviews={reviewsFor(['starter', 'locs', 'first-visit'], 3)}
      />
    </SiteShell>
  );
}
