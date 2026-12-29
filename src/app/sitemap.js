import { blogPosts } from '@/data/blogRegistry';
import {
  healthCalculators,
  financialCalculators,
  mathCalculators,
  lifestyleCalculators,
} from '@/data/calculatorRegistry';

export default function sitemap() {
  const baseUrl = 'https://calczoon.com';
  const stableDate = '2026-12-17';

  const staticRoutes = [
    '',
    '/about',
    '/contact',
    '/privacy',
    '/terms-of-service',
    '/disclaimer',
    '/sitemap',
    '/calculators',
    '/scientific-references',
    '/financial-calculators',
    '/health-fitness-calculators',
    '/math-science-calculators',
    '/lifestyle-everyday-calculators',
    '/blog',
    '/an-to-mm-converter',
    '/an-fuel-line-size-calculator',
    '/thread-identifier',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: stableDate,
    changeFrequency: 'weekly',
    priority:
      route === ''
        ? 1.0
        : route === '/sitemap'
        ? 0.5
        : 0.8,
  }));

  const blogRoutes = Object.keys(blogPosts).map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified:
      blogPosts[slug]?.dateModified ||
      blogPosts[slug]?.datePublished ||
      stableDate,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const healthRoutes = Object.keys(healthCalculators).map((slug) => ({
    url: `${baseUrl}/health/${slug}`,
    lastModified: stableDate,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const financialRoutes = Object.keys(financialCalculators).map((slug) => ({
    url: `${baseUrl}/financial/${slug}`,
    lastModified: stableDate,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const mathRoutes = Object.keys(mathCalculators).map((slug) => ({
    url: `${baseUrl}/math/${slug}`,
    lastModified: stableDate,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const lifestyleRoutes = Object.keys(lifestyleCalculators).map((slug) => ({
    url: `${baseUrl}/lifestyle/${slug}`,
    lastModified: stableDate,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  return [
    ...staticRoutes,
    ...healthRoutes,
    ...financialRoutes,
    ...mathRoutes,
    ...lifestyleRoutes,
    ...blogRoutes,
  ];
}
