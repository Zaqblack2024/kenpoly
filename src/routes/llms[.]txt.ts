import { createFileRoute } from '@tanstack/react-router'
import products from '@/data/products'
import { DEFAULT_DESCRIPTION, productPath } from '@/lib/seo'

export const Route = createFileRoute('/llms.txt')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = new URL(request.url).origin
        const lines = [
          '# Kenpoly Plastics (Kenya)',
          '',
          `> ${DEFAULT_DESCRIPTION}`,
          '',
          'Kenpoly (sometimes spelled "Kenpolly") is a Kenyan maker of durable plastic products for homes, farms and businesses, based on Lunga Lunga Road, Industrial Area, Nairobi. Prices are in Kenyan shillings (KSh). Orders are placed with a Kenpoly agent by WhatsApp or phone on 0108197844 (+254 108 197844), who confirms stock, delivery across Kenya and payment.',
          '',
          '## Products',
          '',
          ...products.map((product) => `- [${product.name}](${origin}${productPath(product)}): ${product.category}, KSh ${product.price.toLocaleString('en-KE')}. ${product.shortDescription}`),
          '',
          '## Contact',
          '',
          '- WhatsApp: https://wa.me/254108197844',
          '- Phone: 0108197844',
          '- Email: care@kenpoly.com',
          '- TikTok: https://www.tiktok.com/@kenpoly87',
          `- Sitemap: ${origin}/sitemap.xml`,
          '',
        ]
        return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } })
      },
    },
  },
})
