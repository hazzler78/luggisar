import { NextResponse } from 'next/server'

interface SitemapUrl {
  url: string
  lastModified: Date
  changeFrequency: string
  priority: number
}

export function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://luggisar.com'
  const locales = ['en', 'sv']
  const pages = ['', '/videos', '/characters', '/blog', '/community', '/store', '/press', '/events', '/about', '/contact']

  const urls: SitemapUrl[] = []

  // Generate URLs for each locale and page
  locales.forEach(locale => {
    pages.forEach(page => {
      urls.push({
        url: `${baseUrl}/${locale}${page}`,
        lastModified: new Date(),
        changeFrequency: page === '' ? 'daily' : 'weekly',
        priority: page === '' ? 1 : 0.8,
      })
    })
  })

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${urls.map(url => `
  <url>
    <loc>${url.url}</loc>
    <lastmod>${url.lastModified.toISOString()}</lastmod>
    <changefreq>${url.changeFrequency}</changefreq>
    <priority>${url.priority}</priority>
  </url>`).join('')}
</urlset>`

  return new NextResponse(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
    },
  })
}
