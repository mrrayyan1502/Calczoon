'use client';

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, TrendingUp, HeartPulse, Calculator, Sparkles } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { blogPosts } from '@/data/blogRegistry';

const inferBlogCategory = (slug, post) => {
  if (post?.category) {
    const cat = post.category.toLowerCase();
    if (cat.includes('health') || cat.includes('fitness')) return 'health';
    if (cat.includes('math') || cat.includes('science')) return 'math';
    if (cat.includes('lifestyle') || cat.includes('everyday')) return 'lifestyle';
    if (cat.includes('finan')) return 'financial';
  }
  const text = `${slug} ${post?.title || ''}`.toLowerCase();
  if (
    /bmi|tdee|macro|body-fat|calories-burned|water-intake|pregnancy|ivf|met-values|mifflin|protein-intake|hydration/.test(
      text
    )
  ) {
    return 'health';
  }
  if (/math|triangle|percentage|fraction|statistics|standard-deviation|profit-margin/.test(text)) {
    return 'math';
  }
  if (
    /age-calculator|discount|fuel-cost|mpg|tipping|service-charge|date-calculator|unit-conversion/.test(
      text
    )
  ) {
    return 'lifestyle';
  }
  return 'financial';
};

const categoryIconMap = {
  financial: TrendingUp,
  health: HeartPulse,
  math: Calculator,
  lifestyle: Sparkles,
};

const getDeterministicOffset = (str, mod) => {
  if (!mod || mod <= 0) return 0;
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return hash % mod;
};

const RelatedBlogs = ({ category, currentPath: propCurrentPath }) => {
  const location = useLocation();
  const currentPath = propCurrentPath || location.pathname;

  const allBlogs = Object.entries(blogPosts).map(([slug, post]) => {
    const cat = inferBlogCategory(slug, post);
    return {
      slug,
      path: `/blog/${slug}`,
      title: post.title,
      description: post.description,
      category: cat,
      icon: categoryIconMap[cat] || BookOpen,
    };
  });

  const currentBlog = allBlogs.find((b) => b.path === currentPath);
  const targetCategory = category
    ? category.toLowerCase()
    : currentBlog?.category || 'financial';

  const categoryBlogs = allBlogs.filter((b) => b.category === targetCategory);
  const currentIndexInCat = categoryBlogs.findIndex((b) => b.path === currentPath);
  const pool = categoryBlogs.filter((b) => b.path !== currentPath);

  let related = [];
  if (pool.length > 0) {
    const startOffset =
      currentIndexInCat >= 0
        ? currentIndexInCat % pool.length
        : getDeterministicOffset(currentPath || targetCategory, pool.length);

    const count = Math.min(3, pool.length);
    for (let i = 0; i < count; i++) {
      related.push(pool[(startOffset + i) % pool.length]);
    }
  }

  if (related.length < 3) {
    const others = allBlogs.filter(
      (b) => b.path !== currentPath && !related.some((r) => r.path === b.path)
    );
    const otherOffset = getDeterministicOffset(currentPath || 'calczoon', others.length);
    for (let i = 0; related.length < 3 && i < others.length; i++) {
      related.push(others[(otherOffset + i) % others.length]);
    }
  }

  if (related.length === 0) return null;

  return (
    <div className="mt-16 border-t border-slate-700/50 pt-10 pb-6 w-full not-prose">
      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <BookOpen className="text-emerald-400" />
        Continue Reading
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {related.map((blog) => {
          const Icon = blog.icon || BookOpen;
          return (
            <Link key={blog.path} to={blog.path} className="block group">
              <Card className="bg-slate-800/40 border-slate-700 hover:border-emerald-500/50 hover:bg-slate-800/80 transition-all duration-300 h-full">
                <CardContent className="p-5 flex flex-col h-full">
                  <div className="mb-4 bg-slate-900/50 p-3 rounded-lg w-fit group-hover:bg-emerald-500/10 transition-colors">
                    <Icon className="w-6 h-6 text-emerald-400" />
                  </div>
                  <h4 className="font-semibold text-slate-200 group-hover:text-emerald-400 transition-colors line-clamp-2 mb-2">
                    {blog.title}
                  </h4>
                  {blog.description && (
                    <p className="text-xs text-slate-400 line-clamp-2 mb-3">
                      {blog.description}
                    </p>
                  )}
                  <div className="mt-auto pt-3 text-emerald-400 text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                    Read Article <span aria-hidden="true">&rarr;</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default RelatedBlogs;
