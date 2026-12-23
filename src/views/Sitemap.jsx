'use client';

import React from 'react';
import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import { Card, CardContent } from '@/components/ui/card';
import { blogPosts as blogRegistryPosts } from '@/data/blogRegistry';

const mainPages = [
  { path: '/', name: 'Home — CalcZoon Free Online Calculator Hub' },
  { path: '/calculators', name: 'All Calculators Directory (25 Active Tools)' },
  { path: '/scientific-references', name: 'Scientific References & Formula Citations' },
  { path: '/about', name: 'About CalcZoon — Mission & 4-Step Verification Process' },
  { path: '/contact', name: 'Contact CalcZoon Support & Editorial Research Team' },
  { path: '/privacy', name: 'Privacy Policy, Cookie Consent & AdSense Disclosure' },
  { path: '/terms-of-service', name: 'Terms of Service & Website Usage Conditions' },
  { path: '/disclaimer', name: 'Financial, Medical & Mathematical Disclaimer' },
  { path: '/partners', name: 'Academic Partners, Citations & Educational Resources' },
  { path: '/blog', name: 'Educational Blog & In-Depth Planning Guides Hub' },
];

const financialCalculators = [
  { path: '/financial-calculators', name: 'Financial Calculators Hub (Overview & Formula Table)' },
  { path: '/financial/mortgage-calculator', name: 'Mortgage Calculator — US/UK PITI & Amortization' },
  { path: '/financial/loan-calculator', name: 'Loan Payment & APR Calculator — Monthly Schedules' },
  { path: '/financial/compound-interest-calculator', name: 'Compound Interest Calculator — Multi-Frequency Growth' },
  { path: '/financial/currency-converter', name: 'Currency Converter — Daily ECB Reference Rates' },
  { path: '/financial/savings-calculator', name: 'Savings Goal Calculator — HYSA APY & UK ISA Targets' },
  { path: '/financial/retirement-calculator', name: 'Retirement Savings Calculator — 401(k), IRA & SIPP' },
  { path: '/financial/sip-calculator', name: 'DCA & SIP Investment Calculator — Monthly Index Compounding' },
];

const healthCalculators = [
  { path: '/health-fitness-calculators', name: 'Health & Fitness Calculators Hub (Overview & Table)' },
  { path: '/health/bmi-calculator', name: 'BMI Calculator — WHO Adult Weight Classifications' },
  { path: '/health/tdee-calculator', name: 'TDEE & BMR Calculator — Mifflin-St Jeor & Katch-McArdle' },
  { path: '/health/macro-calculator', name: 'Macro Calculator — Protein, Carb & Fat Grams' },
  { path: '/health/body-fat-calculator', name: 'Body Fat Calculator — U.S. Navy Circumference Method' },
  { path: '/health/calories-burned-calculator', name: 'Calories Burned Calculator — Ainsworth MET Expenditure' },
  { path: '/health/water-intake-calculator', name: 'Water Intake Calculator — Daily Hydration Needs' },
  { path: '/health/pregnancy-due-date-calculator', name: 'Pregnancy Due Date Calculator — LMP, Cycle & IVF' },
];

const mathCalculators = [
  { path: '/math-science-calculators', name: 'Math & Science Calculators Hub (Overview & Table)' },
  { path: '/math/percentage-calculator', name: 'Percentage Calculator — % Change, Markups & Proportions' },
  { path: '/math/fraction-calculator', name: 'Fraction Calculator — Step-by-Step LCD & GCD Proofs' },
  { path: '/math/scientific-calculator', name: 'Scientific Calculator — Trigonometry, Logs & Exponents' },
  { path: '/math/triangle-calculator', name: 'Triangle Calculator — Heron’s Formula & Law of Cosines' },
  { path: '/math/statistics-calculator', name: 'Statistics Calculator — Mean, Median, IQR & Std Dev' },
];

const lifestyleCalculators = [
  { path: '/lifestyle-everyday-calculators', name: 'Lifestyle & Everyday Calculators Hub (Overview & Table)' },
  { path: '/lifestyle/age-calculator', name: 'Age Calculator — Exact Chronological Age & Leap Years' },
  { path: '/lifestyle/discount-calculator', name: 'Discount & Sales Calculator — Stacked Coupons & Tax' },
  { path: '/lifestyle/tip-calculator', name: 'Tip & Bill Split Calculator — Pre-Tax & Group Splits' },
  { path: '/lifestyle/date-calculator', name: 'Date Duration Calculator — Calendar & Business Days' },
  { path: '/lifestyle/unit-converter', name: 'Unit Measurement Converter — NIST Metric & Imperial' },
  { path: '/lifestyle/fuel-cost-calculator', name: 'Fuel Cost Trip Calculator — US MPG, UK MPG & L/100km' },
];

const PageList = ({ title, description, pages }) => (
  <div className="mb-8">
    <h2 className="text-2xl font-semibold text-primary mb-2">{title}</h2>
    {description && <p className="text-xs sm:text-sm text-slate-400 mb-3 leading-relaxed">{description}</p>}
    <ul className="list-disc list-inside space-y-2 text-sm">
      {pages.map((page) => (
        <li key={page.path}>
          <Link to={page.path} className="text-slate-300 hover:text-primary hover:underline">
            {page.name}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

const Sitemap = () => {
  const dynamicBlogPages = Object.entries(blogRegistryPosts).map(([slug, post]) => ({
    path: `/blog/${slug}`,
    name: post.title,
  }));

  return (
    <>
      <Seo
        title="HTML Sitemap: All 25 Calculators & Blog Guides | CalcZoon"
        description="Complete HTML sitemap directory of all 25 free online calculators, category hubs, scientific references, and educational blog guides on CalcZoon.com."
        canonicalUrl="/sitemap"
      />
      <div className="max-w-5xl mx-auto py-8 px-4 space-y-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">CalcZoon HTML Sitemap &amp; Site Directory</h1>
          <p className="text-slate-300 max-w-4xl leading-relaxed text-sm md:text-base">
            Welcome to the complete HTML sitemap for CalcZoon.com. Use this structured directory to navigate directly to all 25 active online calculators across Personal Finance, Health &amp; Fitness, Mathematics &amp; Science, and Everyday Lifestyle utilities, alongside our {dynamicBlogPages.length} published educational guides, scientific formula citations, and institutional privacy and legal policies. Every calculator and guide listed below is free to access without registration and executes locally inside your browser.
          </p>
        </div>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <PageList
                title="Core Platform, Trust &amp; Policy Pages"
                description="Institutional overview, automated unit testing methodology, scientific citations, privacy compliance, and editorial contact channels."
                pages={mainPages}
              />
              <PageList
                title={`Educational Blog Guides (${dynamicBlogPages.length} Articles)`}
                description="In-depth US and UK guides covering mortgage overpayments, 401(k) vs. ISA investing, clinical nutrition formulas, and mathematical proofs."
                pages={dynamicBlogPages}
              />
            </div>
            <div>
              <PageList
                title="Financial Calculators (7 Tools)"
                description="Actuarial debt math, compound savings, retirement forecasting, dollar-cost averaging, and daily ECB reference FX conversion tools."
                pages={financialCalculators}
              />
              <PageList
                title="Health &amp; Fitness Calculators (7 Tools)"
                description="Evidence-based clinical screening and metabolic calculators supporting Metric, US Customary, and UK Imperial units."
                pages={healthCalculators}
              />
              <PageList
                title="Math &amp; Science Calculators (5 Tools)"
                description="Step-by-step symbolic and statistical solvers for proportions, fractions, trigonometry, triangle geometry, and variance."
                pages={mathCalculators}
              />
              <PageList
                title="Lifestyle &amp; Everyday Calculators (6 Tools)"
                description="Practical daily utilities for Gregorian age math, stacked retail discounts, dining tips, business days, NIST units, and fuel costs."
                pages={lifestyleCalculators}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default Sitemap;
