export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/history',
          '/admin/',
          '/api/private/',
          '/search?',
          '/*?preview=',
          '/*?output=',
          '/*?share=',
          '/*?utm_',
          '/*?fbclid=',
          '/*?gclid=',
          '/*?ref=',
        ],
      },
      {
        userAgent: [
          'OAI-SearchBot',
          'GPTBot',
          'ChatGPT-User',
          'Claude-SearchBot',
          'ClaudeBot',
          'Claude-User',
          'PerplexityBot',
          'Perplexity-User',
          'Google-Extended',
          'Applebot-Extended',
        ],
        allow: '/',
      },
    ],
    sitemap: 'https://calczoon.com/sitemap.xml',
  };
}
