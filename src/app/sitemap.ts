import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://mangacanvas.com';

  const paths = [
    '',
    '/shop',
    '/collections',
    '/about',
    '/contact',
    '/auth',
    '/policies/privacy',
    '/policies/refund',
    '/policies/shipping',
    '/policies/terms',
  ];

  return paths.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: path === '' ? 1 : path === '/shop' ? 0.9 : 0.6,
  }));
}
