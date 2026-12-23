'use client';

import React from 'react';
import RelatedBlogs from '@/components/blog/RelatedBlogs';
import Seo from '@/components/Seo';
import Faq from '@/components/Faq';
import { Link } from 'react-router-dom';

const BlogPost = () => {
  const pageTitle = "Profit Margin vs Markup: Formula & Examples";
  const pageDescription = "Learn the exact difference between profit margin and markup with simple formulas, a conversion chart, and worked USD and GBP retail pricing examples.";
  const canonicalUrl = "/blog/profit-margin-vs-markup-formula";

  const faqItems = [
    {
      question: "What is the main difference between profit margin and markup?",
      answer: "Profit margin expresses profit as a percentage of the selling price, while markup expresses profit as a percentage of the product's cost."
    },
    {
      question: "Why is markup always higher than profit margin?",
      answer: "Because cost is lower than selling price (for a profitable item), dividing the same dollar or pound profit by a smaller cost denominator always produces a larger percentage."
    },
    {
      question: "If I mark up a product by 50%, what is my profit margin?",
      answer: "A 50% markup equals a 33.33% profit margin. For example, an item costing $100 sold for $150 yields $50 profit, which is 50/150 = 33.33% of the selling price."
    },
    {
      question: "How do I calculate selling price from a target profit margin?",
      answer: "Divide your cost by (1 minus your target margin as a decimal). For a 40% margin on a £60 cost, divide £60 by 0.60 to get a £100 selling price."
    },
    {
      question: "Which metric should small businesses use for pricing?",
      answer: "Use markup when setting retail prices from wholesale costs, and use profit margin when analyzing financial statements and overall business profitability."
    }
  ];

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://calczoon.com${canonicalUrl}`
    },
    "headline": pageTitle,
    "description": pageDescription,
    "image": "https://calczoon.com/og-preview.png",
    "author": {
      "@type": "Organization",
      "name": "CalcZoon"
    },
    "publisher": {
      "@type": "Organization",
      "name": "CalcZoon",
      "logo": {
        "@type": "ImageObject",
        "url": "https://calczoon.com/calczoon-logo-full.png"
      }
    },
    "datePublished": "2026-12-19",
    "dateModified": "2026-12-19"
  };

  return (
    <>
      <Seo title={pageTitle} description={pageDescription} canonicalUrl={canonicalUrl} schema={blogSchema} faqSchema={faqItems} />
      <div className="w-full max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8 text-slate-300">
        <article>
          <header className="mb-8 text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Profit Margin vs Markup: Formulas, Conversion Chart & Pricing Examples</h1>
            <p className="text-lg text-slate-300">Confusing margin with markup is one of the fastest ways to underprice your products. Master both formulas with clear USD and GBP examples.</p>
          </header>

          <img
            src="/og-preview.png"
            alt="Profit margin versus markup formula and chart"
            width={1200}
            height={630}
            className="w-full h-auto rounded-xl mb-8 object-cover"
          />

          <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-6 mb-8">
            <h2 className="text-xl font-bold text-white mb-2">Quick Answer</h2>
            <p className="text-slate-200 leading-relaxed">
              Profit margin measures how much of your selling price is profit: (Profit ÷ Selling Price) × 100. Markup measures how much you add to your cost: (Profit ÷ Cost) × 100. A 50% markup on a $100 item gives a $150 price, which is only a 33.3% profit margin.
            </p>
          </div>

          <div className="prose prose-lg prose-invert mx-auto">
            <p>
              Whether you run an e-commerce store in the United States or a café in the United Kingdom, mixing up profit margin and markup can quietly erode your bottom line. If you aim for a 30% profit margin but accidentally apply a 30% markup to your wholesale costs, you will end up with only a 23.1% margin—leaving far less cash to cover rent, payroll, and taxes.
            </p>
            <p>
              You can double-check your pricing ratios in seconds using our <Link to="/math/percentage-calculator" className="text-primary hover:underline">Percentage Calculator</Link> and evaluate overall business returns with our <Link to="/financial/compound-interest-calculator" className="text-primary hover:underline">ROI Calculator</Link>.
            </p>

            <h2 className="text-3xl font-bold text-white mt-12 mb-4">The Two Formulas Explained</h2>
            <p>
              Both metrics start with the same dollar or pound profit (Selling Price minus Cost), but they divide that profit by different numbers:
            </p>
            <ul>
              <li><strong>Gross Profit Margin (%)</strong> = ((Selling Price − Cost) ÷ Selling Price) × 100</li>
              <li><strong>Markup (%)</strong> = ((Selling Price − Cost) ÷ Cost) × 100</li>
            </ul>
            <p>
              Because your selling price is higher than your cost, profit margin can never exceed 100% (unless your cost is zero). Markup, on the other hand, can easily be 100%, 200%, or even 500% in industries like software or hospitality.
            </p>

            <h2 className="text-3xl font-bold text-white mt-12 mb-4">Worked Examples: USD and GBP Pricing</h2>
            <h3 className="text-2xl font-bold text-white mt-8 mb-3">US Example: Selling a $80 Jacket for $120</h3>
            <ul>
              <li><strong>Profit:</strong> $120 − $80 = $40</li>
              <li><strong>Markup:</strong> ($40 ÷ $80) × 100 = <strong>50.0%</strong></li>
              <li><strong>Profit Margin:</strong> ($40 ÷ $120) × 100 = <strong>33.3%</strong></li>
            </ul>

            <h3 className="text-2xl font-bold text-white mt-8 mb-3">UK Example: Target 40% Margin on a £60 Cost</h3>
            <p>
              Suppose you want a 40% gross profit margin on a product that costs £60 to manufacture. Do not multiply £60 by 1.40 (that gives £84, which is a 40% markup and only a 28.6% margin). Instead, divide your cost by (1 − 0.40):
            </p>
            <ul>
              <li><strong>Selling Price:</strong> £60 ÷ 0.60 = <strong>£100.00</strong></li>
              <li><strong>Profit:</strong> £100 − £60 = £40</li>
              <li><strong>Check Margin:</strong> (£40 ÷ £100) × 100 = <strong>40.0%</strong> (which equals a 66.7% markup).</li>
            </ul>

            <h2 className="text-3xl font-bold text-white mt-12 mb-4">6-Tier Markup to Profit Margin Conversion Table</h2>
            <div className="overflow-x-auto my-8">
              <table className="w-full text-left border-collapse border border-slate-700">
                <thead>
                  <tr className="bg-slate-800 text-white">
                    <th className="p-3 border border-slate-700">Markup %</th>
                    <th className="p-3 border border-slate-700">Profit Margin %</th>
                    <th className="p-3 border border-slate-700">Cost ($100 / £100) → Price</th>
                    <th className="p-3 border border-slate-700">Typical Industry</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-3 border border-slate-700 font-semibold text-white">15%</td>
                    <td className="p-3 border border-slate-700">13.0%</td>
                    <td className="p-3 border border-slate-700">$115.00 / £115.00</td>
                    <td className="p-3 border border-slate-700">Grocery &amp; Wholesale</td>
                  </tr>
                  <tr className="bg-slate-800/40">
                    <td className="p-3 border border-slate-700 font-semibold text-white">25%</td>
                    <td className="p-3 border border-slate-700">20.0%</td>
                    <td className="p-3 border border-slate-700">$125.00 / £125.00</td>
                    <td className="p-3 border border-slate-700">Consumer Electronics</td>
                  </tr>
                  <tr>
                    <td className="p-3 border border-slate-700 font-semibold text-white">33.3%</td>
                    <td className="p-3 border border-slate-700">25.0%</td>
                    <td className="p-3 border border-slate-700">$133.33 / £133.33</td>
                    <td className="p-3 border border-slate-700">Home Goods &amp; Hardware</td>
                  </tr>
                  <tr className="bg-slate-800/40">
                    <td className="p-3 border border-slate-700 font-semibold text-white">50%</td>
                    <td className="p-3 border border-slate-700">33.3%</td>
                    <td className="p-3 border border-slate-700">$150.00 / £150.00</td>
                    <td className="p-3 border border-slate-700">General Retail</td>
                  </tr>
                  <tr>
                    <td className="p-3 border border-slate-700 font-semibold text-white">100%</td>
                    <td className="p-3 border border-slate-700">50.0%</td>
                    <td className="p-3 border border-slate-700">$200.00 / £200.00</td>
                    <td className="p-3 border border-slate-700">Apparel (Keystone Pricing)</td>
                  </tr>
                  <tr className="bg-slate-800/40">
                    <td className="p-3 border border-slate-700 font-semibold text-white">200%</td>
                    <td className="p-3 border border-slate-700">66.7%</td>
                    <td className="p-3 border border-slate-700">$300.00 / £300.00</td>
                    <td className="p-3 border border-slate-700">Hospitality &amp; SaaS</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 className="text-3xl font-bold text-white mt-12 mb-4">Don't Forget Sales Tax and VAT</h2>
            <p>
              In the US, sales tax is added at checkout, so your margin calculations use the pre-tax price. In the UK, retail prices include 20% VAT. Always strip out VAT (divide the VAT-inclusive price by 1.20) before calculating your true gross profit margin.
            </p>
            <p>
              For example, if a London boutique sells a handbag for £120.00 including 20% VAT, the net revenue is £120.00 ÷ 1.20 = £100.00. If the wholesale cost was £55.00, your true gross profit is £45.00, which is a <strong>45.0% gross margin</strong> (£45 ÷ £100)—not 54.2% (£65 ÷ £120).
            </p>

            <h2 className="text-3xl font-bold text-white mt-12 mb-4">How to Convert Between Margin and Markup</h2>
            <p>
              If you know your markup and want to find your margin, use: <strong>Margin = Markup ÷ (1 + Markup)</strong>. Conversely, if you know your target margin and need the exact markup to apply to your cost sheet, use: <strong>Markup = Margin ÷ (1 − Margin)</strong>. Keeping these two conversion formulas in your pricing spreadsheet prevents costly underpricing when negotiating with wholesale buyers or running seasonal promotions.
            </p>
          </div>

          <Faq items={faqItems} />
<RelatedBlogs currentSlug={canonicalUrl} />
        </article>
      </div>
    </>
  );
};

export default BlogPost;
