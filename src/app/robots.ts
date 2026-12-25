import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin/', '/przekieruj/'],
    },
    sitemap: 'https://www.gmt400.pl/sitemap.xml',
    host: 'https://www.gmt400.pl',
  }
}
