import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { CartDrawer, SiteFooter, SiteHeader } from '@/components/SiteChrome'
import { CartProvider } from '@/store/CartContext'
import { DEFAULT_DESCRIPTION, SEARCH_KEYWORDS, SITE_NAME, SITE_URL, absoluteUrl, organizationJsonLd } from '@/lib/seo'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Kenpoly Plastics Kenya | Plastic Chairs, Buckets & Household Products' },
      { name: 'description', content: DEFAULT_DESCRIPTION },
      { name: 'keywords', content: SEARCH_KEYWORDS.join(', ') },
      { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1' },
      { name: 'googlebot', content: 'index, follow' },
      { name: 'yandex', content: 'index, follow' },
      { name: 'geo.region', content: 'KE-110' },
      { name: 'geo.placename', content: 'Nairobi, Kenya' },
      { name: 'theme-color', content: '#0727a4' },
      { name: 'google-site-verification', content: 'pKybWZ23vQ_UY9H_BnQ4qhxNnRKtuTZGx0IEYfrs9iw' },
      { property: 'og:site_name', content: SITE_NAME },
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: 'en_KE' },
      { property: 'og:title', content: 'Kenpoly Plastics Kenya | Quality plastic products for every space' },
      { property: 'og:description', content: DEFAULT_DESCRIPTION },
      { property: 'og:url', content: SITE_URL },
      { property: 'og:image', content: absoluteUrl('/assets/catalog/comfi-chair-2045.png') },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&display=swap' },
      { rel: 'icon', href: '/assets/kenpoly-logo.svg' },
      { rel: 'sitemap', type: 'application/xml', href: '/sitemap.xml' },
    ],
    scripts: [
      { src: 'https://www.googletagmanager.com/gtag/js?id=G-Z0YKL27G1C', async: true },
      { children: "window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-Z0YKL27G1C');" },
      { type: 'application/ld+json', children: JSON.stringify(organizationJsonLd()) },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-KE">
      <head><HeadContent /></head>
      <body>
        <CartProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <CartDrawer />
        </CartProvider>
        <Scripts />
      </body>
    </html>
  )
}
