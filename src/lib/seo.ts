import products, { type Product } from '@/data/products'

/** Canonical public origin. Update this if a custom domain (e.g. kenpoly.com) is attached in Netlify. */
export const SITE_URL = 'https://kenpoly.netlify.app'
export const SITE_NAME = 'Kenpoly Plastics'
export const PHONE_INTERNATIONAL = '+254108197844'

/** Search phrases (including common misspellings) that customers use to find Kenpoly and plastic products in Kenya. */
export const SEARCH_KEYWORDS = [
  'Kenpoly', 'Kenpoly plastics', 'Kenpoly products', 'Kenpoly Kenya', 'Kenpoly Nairobi', 'kenpolly', 'kenpolly plastics', 'ken poly', 'kenpoly manufacturers',
  'plastic products Kenya', 'plastic products Nairobi', 'plastic manufacturers in Kenya', 'plastic chairs Kenya', 'plastic chairs price in Kenya',
  'household plastic products Kenya', 'plastic buckets Kenya', 'plastic basins Kenya', 'laundry basket Kenya', 'dustbin Kenya', 'plastic storage boxes Kenya',
  'dish rack Kenya', 'plastic water bottles Kenya', 'lunch box Kenya', 'poultry equipment Kenya', 'chick drinker Kenya', 'chick feeder Kenya', 'egg trays Kenya',
  'industrial buckets Kenya', 'wholesale plastic products Kenya', 'buy plastic products online Kenya',
]

export const DEFAULT_DESCRIPTION =
  'Kenpoly Plastics Kenya – shop durable plastic chairs, buckets, basins, laundry baskets, dustbins, storage boxes, bottles, lunch boxes and poultry equipment. Order online by WhatsApp with delivery across Kenya.'

export function productPath(product: Product) {
  return `/products/${product.id}`
}

export function absoluteUrl(path: string, origin = SITE_URL) {
  return new URL(path, origin).toString()
}

export function productKeywords(product: Product) {
  return [product.name, `Kenpoly ${product.name}`, `${product.name} price in Kenya`, `${product.category} Kenya`, 'Kenpoly plastics', 'plastic products Kenya'].join(', ')
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'Store'],
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: ['Kenpoly', 'Kenpoly Manufacturers', 'Kenpolly', 'kenpoly.com'],
        url: SITE_URL,
        logo: absoluteUrl('/assets/kenpoly-logo.svg'),
        image: absoluteUrl('/assets/catalog/comfi-chair-2045.png'),
        description: DEFAULT_DESCRIPTION,
        telephone: PHONE_INTERNATIONAL,
        email: 'care@kenpoly.com',
        priceRange: 'KSh 25 - KSh 5,000',
        currenciesAccepted: 'KES',
        areaServed: { '@type': 'Country', name: 'Kenya' },
        address: { '@type': 'PostalAddress', streetAddress: 'Lunga Lunga Road, Industrial Area', addressLocality: 'Nairobi', addressCountry: 'KE' },
        sameAs: ['https://www.tiktok.com/@kenpoly87'],
        keywords: SEARCH_KEYWORDS.join(', '),
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: SITE_NAME,
        alternateName: 'Kenpoly',
        url: SITE_URL,
        inLanguage: 'en-KE',
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'ItemList',
        name: 'Kenpoly plastic products in Kenya',
        itemListElement: products.map((product, index) => ({ '@type': 'ListItem', position: index + 1, url: absoluteUrl(productPath(product)), name: product.name })),
      },
    ],
  }
}

export function productJsonLd(product: Product) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.gallery.map((image) => absoluteUrl(image)),
    sku: product.slug,
    category: product.category,
    brand: { '@type': 'Brand', name: 'Kenpoly' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: product.rating, reviewCount: product.reviews },
    offers: {
      '@type': 'Offer',
      url: absoluteUrl(productPath(product)),
      priceCurrency: 'KES',
      price: product.price,
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      areaServed: 'KE',
      seller: { '@id': `${SITE_URL}/#organization` },
    },
  }
}
