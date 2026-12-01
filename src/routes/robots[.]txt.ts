import { createFileRoute } from '@tanstack/react-router'

// Search engines and AI crawlers that are explicitly welcomed to index the storefront.
const crawlers = [
  'Googlebot', 'Googlebot-Image', 'Google-Extended', 'Bingbot', 'YandexBot', 'YandexImages', 'DuckDuckBot', 'Baiduspider', 'Applebot', 'Applebot-Extended',
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'anthropic-ai', 'PerplexityBot', 'Perplexity-User',
  'CCBot', 'Meta-ExternalAgent', 'Amazonbot', 'cohere-ai', 'MistralAI-User', 'facebookexternalhit', 'Twitterbot', 'LinkedInBot', 'WhatsApp',
]

export const Route = createFileRoute('/robots.txt')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url)
        const body = [
          ...crawlers.flatMap((agent) => [`User-agent: ${agent}`, 'Allow: /', '']),
          'User-agent: *',
          'Allow: /',
          'Disallow: /.netlify/',
          '',
          `Host: ${url.host}`,
          `Sitemap: ${url.origin}/sitemap.xml`,
          '',
        ].join('\n')
        return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } })
      },
    },
  },
})
