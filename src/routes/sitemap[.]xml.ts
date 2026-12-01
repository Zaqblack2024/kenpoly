import { createFileRoute } from '@tanstack/react-router'
import products from '@/data/products'
import { absoluteUrl, productPath } from '@/lib/seo'

function escapeXml(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;')
}

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = new URL(request.url).origin
        const lastmod = new Date().toISOString().slice(0, 10)
        const home = `  <url>\n    <loc>${escapeXml(absoluteUrl('/', origin))}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>`
        const items = products.map((product) => {
          const images = product.gallery
            .map((image) => `    <image:image>\n      <image:loc>${escapeXml(absoluteUrl(image, origin))}</image:loc>\n      <image:title>${escapeXml(`Kenpoly ${product.name}`)}</image:title>\n    </image:image>`)
            .join('\n')
          return `  <url>\n    <loc>${escapeXml(absoluteUrl(productPath(product), origin))}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n${images}\n  </url>`
        })
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${[home, ...items].join('\n')}\n</urlset>\n`
        return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } })
      },
    },
  },
})
