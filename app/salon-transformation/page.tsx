import type { Metadata } from 'next';
import { breadcrumbSchema, pageMeta, siteUrl } from '@/app/lib/seo';
import { SiteShell } from '@/app/site-shell';
import { PageBanner } from '@/app/components/sections';
import { site } from '@/app/site-data';

export const metadata: Metadata = pageMeta({
  title: 'Salon Transformation | Jae Stylez Loc Studio in Stafford, TX',
  description:
    'See the before and after of the Jae Stylez studio on Murphy Rd in Stafford, TX: new accent wall, mirror lighting, lounge seating and a private styling space for locs and natural hair.',
  path: '/salon-transformation',
  image: '/videos/salon/salon-after.jpg',
});

const videos = [
  {
    key: 'before',
    label: 'Before',
    title: 'The empty suite',
    src: '/videos/salon/salon-before',
    text: 'Plain gray walls, a single station and a shampoo bowl. A good starting point, not yet a space that felt like Jae Stylez.',
    uploaded: '2026-12-04',
  },
  {
    key: 'after',
    label: 'After',
    title: 'The finished studio',
    src: '/videos/salon/salon-after',
    text: 'A wood-slat accent wall with the Jae Stylez logo, a backlit arched mirror, a lounge area for waiting clients, and a styling station built for long appointments.',
    uploaded: '2026-12-04',
  },
  {
    key: 'ambient',
    label: 'After · evening',
    title: 'Studio ambience',
    src: '/videos/salon/salon-after-ambient',
    text: 'The same room with the ambient lighting on. The mirror glow and accent lights set the tone for evening appointments.',
    uploaded: '2026-12-04',
  },
];

const highlights = [
  { title: 'Branded accent wall', text: 'Wood-slat wall with the Jae Stylez logo behind the styling station.' },
  { title: 'Backlit arched mirror', text: 'Even lighting at the chair, useful for checking parts, edges and finished locs.' },
  { title: 'Lounge seating', text: 'A sofa and rug for clients arriving early or waiting between steps.' },
  { title: 'Shampoo bowl on site', text: 'Wash, style and finish in one visit without leaving the suite.' },
];

export default function Page() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Salon Transformation' }]),
      ...videos.map((v) => ({
        '@type': 'VideoObject',
        name: `Jae Stylez studio ${v.label.toLowerCase()}: ${v.title}`,
        description: v.text,
        thumbnailUrl: `${siteUrl}${v.src}.jpg`,
        contentUrl: `${siteUrl}${v.src}.mp4`,
        uploadDate: v.uploaded,
      })),
    ],
  };

  return (
    <SiteShell header="three" footerClassName="mt-80">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageBanner title="Salon Transformation" crumbs={[{ label: 'Salon Transformation' }]} />

      <section className="pt-120 rpt-90 pb-60">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-8 col-lg-10">
              <div className="section-title text-center mb-60">
                <h2 className="title">From empty suite to Jae Stylez studio</h2>
                <p>
                  Take a walkthrough of the space at {site.address}. Same room, before and after the build-out.
                </p>
                <span className="sub-title">before &amp; after</span>
              </div>
            </div>
          </div>
          <div className="row justify-content-center">
            {videos.map((v) => (
              <div key={v.key} className="col-xl-4 col-md-6 mb-50">
                <figure className="salon-video m-0">
                  <span className="theme-btn" style={{ display: 'inline-block', marginBottom: 15, cursor: 'default' }}>
                    {v.label}
                  </span>
                  <video
                    controls
                    playsInline
                    preload="none"
                    poster={`${v.src}.jpg`}
                    style={{ width: '100%', aspectRatio: '9 / 16', objectFit: 'cover', background: '#000' }}
                    aria-label={`${v.label}: ${v.title}`}
                  >
                    <source src={`${v.src}.mp4`} type="video/mp4" />
                  </video>
                  <figcaption className="mt-20">
                    <h3 className="h5">{v.title}</h3>
                    <p>{v.text}</p>
                  </figcaption>
                </figure>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-100 rpb-70">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-8 col-lg-10">
              <div className="section-title text-center mb-40">
                <h2 className="title">What changed</h2>
                <span className="sub-title">the studio</span>
              </div>
              <ul className="list-style-one my-20">
                {highlights.map((h) => (
                  <li key={h.title}>
                    <strong>{h.title}.</strong> {h.text}
                  </li>
                ))}
              </ul>
              <div className="text-center mt-40">
                <a href="/services#book" className="theme-btn">
                  book your visit <i className="far fa-long-arrow-right"></i>
                </a>{' '}
                <a href="/contact" className="theme-btn btn-border">
                  directions &amp; hours <i className="far fa-long-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
