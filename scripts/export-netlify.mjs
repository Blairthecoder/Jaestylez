import { cp, mkdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const projectRoot = process.cwd();
const clientDir = path.join(projectRoot, 'dist', 'client');
const serverEntry = path.join(projectRoot, 'dist', 'server', 'index.js');
const outputDir = path.join(projectRoot, 'dist-netlify');
const origin = process.env.NEXT_PUBLIC_SITE_URL || 'https://iamjaestylez.com';

const routes = [
  '/',
  '/about',
  '/salon-transformation',
  '/hair-styles',
  '/services',
  '/pricing',
  '/service-details',
  '/two-strand-twists',
  '/instant-locs',
  '/loc-retwist-and-palm-roll',
  '/starter-locs',
  '/silk-press',
  '/interlocking-loc-maintenance',
  '/goddess-locs',
  '/micro-locs',
  '/monday-appointments',
  '/shop',
  '/product-details',
  '/blog',
  '/blog-details',
  '/contact',
  '/book',
  '/booking-confirmed',
  '/retwist-calculator',
  '/loc-quiz',
  '/new-clients',
];

// One static page per bookable service, straight from Wix Bookings.
async function fetchServiceSlugs() {
  const { createClient, OAuthStrategy } = await import('@wix/sdk');
  const { services } = await import('@wix/bookings');
  const clientId = process.env.NEXT_PUBLIC_WIX_CLIENT_ID || '91133d63-5037-41ae-b7fd-f830b7719346';
  const client = createClient({ modules: { services }, auth: OAuthStrategy({ clientId }) });
  let result = await client.services.queryServices().limit(100).find();
  const all = [...result.items];
  while (result.hasNext()) {
    result = await result.next();
    all.push(...result.items);
  }
  return all
    .filter((s) => s._id && s.name && !s.hidden && s.onlineBooking?.enabled !== false && s.urls?.bookingPage)
    .map((s) => s.mainSlug?.name ?? s.urls.bookingPage.split('/').pop());
}

const serviceSlugs = await fetchServiceSlugs();
routes.push(...serviceSlugs.map((slug) => `/services/${slug}`));

// One static page per blog post, straight from Wix Blog, and one per service area.
async function fetchBlogSlugs() {
  const { createClient, OAuthStrategy } = await import('@wix/sdk');
  const { posts } = await import('@wix/blog');
  const clientId = process.env.NEXT_PUBLIC_WIX_CLIENT_ID || '91133d63-5037-41ae-b7fd-f830b7719346';
  const client = createClient({ modules: { posts }, auth: OAuthStrategy({ clientId }) });
  let result = await client.posts.queryPosts().limit(100).find();
  const all = [...result.items];
  while (result.hasNext()) {
    result = await result.next();
    all.push(...result.items);
  }
  return all.map((p) => p.slug).filter(Boolean);
}

const blogSlugs = await fetchBlogSlugs();
routes.push(...blogSlugs.map((slug) => `/blog/${slug}`));
async function fetchProductSlugs() {
  const { createClient, OAuthStrategy } = await import('@wix/sdk');
  const { products } = await import('@wix/stores');
  const clientId = process.env.NEXT_PUBLIC_WIX_CLIENT_ID || '91133d63-5037-41ae-b7fd-f830b7719346';
  const client = createClient({ modules: { products }, auth: OAuthStrategy({ clientId }) });
  const result = await client.products.queryProducts().limit(100).find();
  return result.items.filter((p) => p.visible !== false && p.slug).map((p) => p.slug);
}

routes.push(...(await fetchProductSlugs()).map((slug) => `/shop/${slug}`));
routes.push(...['sugar-land', 'missouri-city', 'richmond', 'southwest-houston'].map((slug) => `/areas/${slug}`));

await rm(outputDir, { recursive: true, force: true });
await mkdir(outputDir, { recursive: true });
await cp(clientDir, outputDir, { recursive: true });

const worker = (await import(pathToFileURL(serverEntry).href)).default;
const mimeTypes = new Map([
  ['.css', 'text/css; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.png', 'image/png'],
  ['.svg', 'image/svg+xml'],
  ['.woff2', 'font/woff2'],
  ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'],
  ['.webp', 'image/webp'],
  ['.gif', 'image/gif'],
  ['.woff', 'font/woff'],
  ['.ttf', 'font/ttf'],
]);

const env = {
  ASSETS: {
    async fetch(request) {
      const url = new URL(request.url);
      const relativePath = decodeURIComponent(url.pathname).replace(/^\/+/, '');
      const filePath = path.join(clientDir, relativePath);
      try {
        const details = await stat(filePath);
        if (!details.isFile()) return new Response('Not found', { status: 404 });
        const body = await readFile(filePath);
        return new Response(body, { headers: { 'content-type': mimeTypes.get(path.extname(filePath)) || 'application/octet-stream' } });
      } catch {
        return new Response('Not found', { status: 404 });
      }
    },
  },
};

const executionContext = { waitUntil() {}, passThroughOnException() {} };

async function render(route, outputPath, expectedStatus = 200) {
  const response = await worker.fetch(new Request(new URL(route, origin)), env, executionContext);
  const contentType = response.headers.get('content-type') || '(none)';
  if (response.status !== expectedStatus || !contentType.includes('text/html')) {
    // A 500 here means the route threw while server-rendering. The status
    // alone says nothing useful, so surface the response body — that is where
    // the server-side stack trace ends up.
    let body = '';
    try {
      body = (await response.text()).slice(0, 4000);
    } catch (error) {
      body = `<could not read response body: ${error.message}>`;
    }
    throw new Error(
      `Could not export ${route}: received ${response.status}, content-type ${contentType}\n`
      + `----- response body -----\n${body}\n-------------------------`,
    );
  }
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, await response.text(), 'utf8');
}

// Render every route before failing, so one build shows whether a break is
// isolated to a single page or affects the whole site.
const failures = [];

for (const route of routes) {
  const outputPath = route === '/'
    ? path.join(outputDir, 'index.html')
    : path.join(outputDir, route.slice(1), 'index.html');
  try {
    await render(route, outputPath);
  } catch (error) {
    failures.push(error.message);
  }
}

try {
  await render('/page-not-found', path.join(outputDir, '404.html'), 404);
} catch (error) {
  failures.push(error.message);
}

if (failures.length > 0) {
  console.error(`\nExport failed for ${failures.length} route(s):\n`);
  for (const failure of failures) console.error(`${failure}\n`);
  process.exit(1);
}

const hidden = new Set(['/booking-confirmed', '/service-details', '/blog-details', '/product-details', '/new-clients']);
const urls = routes.filter((r) => !hidden.has(r));
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((r) => `  <url><loc>${origin}${r === '/' ? '/' : r + '/'}</loc></url>`).join('\n')}
</urlset>
`;
await writeFile(path.join(outputDir, 'sitemap.xml'), sitemap, 'utf8');
await writeFile(
  path.join(outputDir, 'robots.txt'),
  `User-agent: *\nAllow: /\nDisallow: /booking-confirmed/\n\nSitemap: ${origin}/sitemap.xml\n`,
  'utf8',
);

console.log(`Exported ${routes.length} pages, a 404 page, robots.txt and sitemap.xml to dist-netlify.`);
