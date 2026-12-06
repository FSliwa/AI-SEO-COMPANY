export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/r/'],
    },
    sitemap: 'https://www.ai-seo-company.pl/sitemap.xml',
  };
}
