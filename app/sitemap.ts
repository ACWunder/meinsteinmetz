import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.meinsteinmetz.at';
  const now = new Date();
  return [
    { url: `${base}/`,           lastModified: now, changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/leistungen`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/galerie`,    lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/ueber-uns`,  lastModified: now, changeFrequency: 'yearly',  priority: 0.6 },
    { url: `${base}/kontakt`,    lastModified: now, changeFrequency: 'yearly',  priority: 0.8 },
  ];
}
