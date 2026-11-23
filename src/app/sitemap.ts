import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';
const base = 'https://devziaus.tech';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/privacy-policy', '/data-deletion'];
  return paths.map((path) => ({ url: `${base}${path}`, lastModified: new Date() }));
}
