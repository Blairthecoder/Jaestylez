import type { Metadata } from 'next';
import { breadcrumbSchema, pageMeta, siteUrl } from '@/app/lib/seo';
import { galleryPhotos, photoUrl } from '@/app/content/photos';
import { site } from '@/app/site-data';
import { SiteShell } from '@/app/site-shell';
import { GalleryGrid } from '@/app/components/gallery-grid';
import { PageBanner } from '@/app/components/sections';
import { Testimonials } from '@/app/components/reviews-ui';
import { reviewsFor } from '@/app/content/reviews';

export const metadata: Metadata = pageMeta({
  title: 'Locs, Twists & Braids Photo Gallery | Jae Stylez, Stafford TX',
  description:
    'See real loc retwists, starter locs, twists, braids, curls and silk presses by Jae Stylez, a licensed loctician in Stafford, TX. Book the style you want.',
  path: '/hair-styles',
});

// ImageGallery + ImageObject schema so the salon's own photos can show in Google Images with credit.
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ImageGallery',
      name: 'Jae Stylez hair gallery',
      url: `${siteUrl}/hair-styles/`,
      about: { '@id': `${siteUrl}/#business` },
      image: galleryPhotos.map((p) => ({
        '@type': 'ImageObject',
        contentUrl: `${siteUrl}${photoUrl(p)}`,
        caption: `${p.alt}, by ${site.name} in Stafford, TX`,
        creator: { '@type': 'Person', name: site.owner },
        creditText: site.name,
        copyrightNotice: site.name,
        acquireLicensePage: `${siteUrl}/contact/`,
      })),
    },
    breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Hair Styles' }]),
  ],
};

export default function Page() {
  return (
    <SiteShell header="three" footerClassName="mt-80">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageBanner title="Hair Styles" crumbs={[{ label: 'Hair Styles' }]} />
      <section className="gallery-page-area rel z-1 pt-120 rpt-90 pb-100 rpb-70">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-6 col-lg-8">
              <div className="section-title text-center mb-50">
                <h2 className="title">Jae styles hair gallery</h2>
                <p>Locs, twists, braids, curls and silk presses from the chair. Filter by style and tap a photo to see it larger.</p>
                <span className="sub-title">gallery</span>
              </div>
            </div>
          </div>
        </div>
        <div className="container-fluid">
          <GalleryGrid />
        </div>
        <div className="text-center mt-40">
          <a className="theme-btn" href="/services#book">
            book your style <i className="far fa-long-arrow-right"></i>
          </a>
        </div>
      </section>
      <Testimonials
        reviews={reviewsFor(['styles', 'gallery', 'first-visit'], 3)}
        title="What our clients say"
        text="Google reviews from clients about their styles."
      />
    </SiteShell>
  );
}
