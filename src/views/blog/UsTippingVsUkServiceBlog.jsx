'use client';

import React from 'react';
import RelatedBlogs from '@/components/blog/RelatedBlogs';
import Seo from '@/components/Seo';
import Faq from '@/components/Faq';
import { Link } from 'react-router-dom';

const BlogPost = () => {
  const pageTitle = "US Tipping vs UK Service Charge Etiquette Guide";
  const pageDescription = "Compare US tipping norms (18%-22% pre-tax) with UK discretionary service charges (10%-12.5%), with worked USD and GBP restaurant bill examples.";
  const canonicalUrl = "/blog/us-tipping-vs-uk-service-charge-guide";

  const faqItems = [
    {
      question: "What is the standard restaurant tip in the US?",
      answer: "In the United States, 18% to 20% of the pre-tax bill is standard for good table service, with 15% for basic service and 22%+ for exceptional service."
    },
    {
      question: "Do I need to tip in the UK if a 12.5% service charge is already added?",
      answer: "No. If a discretionary service charge (typically 10% to 12.5%) is included on your UK bill, you do not need to leave an additional tip."
    },
    {
      question: "Should I calculate a US tip before or after sales tax?",
      answer: "Etiquette experts agree that tips should be calculated on the pre-tax subtotal, though many digital POS tablets default to post-tax percentages."
    },
    {
      question: "Can I ask to remove a discretionary service charge in the UK?",
      answer: "Yes. Under UK consumer law, any 'discretionary' service charge is optional and can be removed if you were unhappy with the service."
    },
    {
      question: "How much should I tip for coffee or counter service?",
      answer: "In both the US and UK, tipping at coffee shops or counter-service spots is completely optional—$1 or rounding up to the nearest pound is appreciated but never mandatory."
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
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">US Tipping vs UK Service Charge: Etiquette, Math & Bill Splitting</h1>
            <p className="text-lg text-slate-300">Avoid awkward moments and double-tipping when dining in New York or London with this clear transatlantic tipping guide.</p>
          </header>

          <img
            src="/og-preview.png"
            alt="US tipping versus UK service charge guide"
            width={1200}
            height={630}
            className="w-full h-auto rounded-xl mb-8 object-cover"
          />

          <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-6 mb-8">
            <h2 className="text-xl font-bold text-white mb-2">Quick Answer</h2>
            <p className="text-slate-200 leading-relaxed">
              In the US, tipping 18% to 20% on the pre-tax subtotal is expected because servers rely on tips for their income. In the UK, staff earn at least the National Living Wage, so 10% to 12.5% is standard—and if a discretionary service charge is already on the bill, no extra tip is needed.
            </p>
          </div>

          <div className="prose prose-lg prose-invert mx-auto">
            <p>
              Few cultural differences confuse transatlantic travelers more than restaurant bills. An American dining in London might accidentally tip 20% on top of an already-included 12.5% service charge, while a British visitor in Chicago might leave 10% and wonder why the server looks disappointed.
            </p>
            <p>
              You can split any group bill and calculate exact percentages in seconds using our <Link to="/lifestyle/tip-calculator" className="text-primary hover:underline">Tip Calculator</Link> and <Link to="/math/percentage-calculator" className="text-primary hover:underline">Percentage Calculator</Link>.
            </p>

            <h2 className="text-3xl font-bold text-white mt-12 mb-4">US vs UK Tipping Comparison Table</h2>
            <div className="overflow-x-auto my-8">
              <table className="w-full text-left border-collapse border border-slate-700">
                <thead>
                  <tr className="bg-slate-800 text-white">
                    <th className="p-3 border border-slate-700">Situation</th>
                    <th className="p-3 border border-slate-700">United States</th>
                    <th className="p-3 border border-slate-700">United Kingdom</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-3 border border-slate-700 font-semibold text-white">Sit-Down Restaurant</td>
                    <td className="p-3 border border-slate-700">18% – 20% (pre-tax)</td>
                    <td className="p-3 border border-slate-700">10% – 12.5% (if no service charge)</td>
                  </tr>
                  <tr className="bg-slate-800/40">
                    <td className="p-3 border border-slate-700 font-semibold text-white">Bar / Pub Drinks</td>
                    <td className="p-3 border border-slate-700">$1–$2 per drink or 15%–20%</td>
                    <td className="p-3 border border-slate-700">£0 (no tipping at the bar)</td>
                  </tr>
                  <tr>
                    <td className="p-3 border border-slate-700 font-semibold text-white">Taxis / Rideshare</td>
                    <td className="p-3 border border-slate-700">15% – 20%</td>
                    <td className="p-3 border border-slate-700">Round up or 10%</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 className="text-3xl font-bold text-white mt-12 mb-4">Worked Bill Examples</h2>
            <ul>
              <li><strong>US Dinner ($100 subtotal + $8.875% tax = $108.88):</strong> A 20% pre-tax tip is <strong>$20.00</strong>, bringing your total to <strong>$128.88</strong>.</li>
              <li><strong>UK Dinner (£80.00 food &amp; drinks, VAT included):</strong> A 12.5% service charge adds <strong>£10.00</strong>, bringing your total to <strong>£90.00</strong>.</li>
            </ul>

            <h2 className="text-3xl font-bold text-white mt-12 mb-4">Why US Tipping and UK Service Charges Diverge</h2>
            <p>
              The gulf between American tipping culture and British service charges comes down to labour law. Under the US Fair Labor Standards Act, many states allow a tipped minimum wage as low as $2.13/hour, meaning servers rely on 18%–22% tips to earn a living wage. In the UK, the National Living Wage applies equally to hospitality staff, so a 10%–12.5% discretionary service charge is a genuine bonus rather than base pay.
            </p>
            <p>
              When splitting a group bill, always calculate US tips on the pre-tax subtotal: Tip = Subtotal × Tip%, then Total = Subtotal + Tax + Tip. In the UK, 20% VAT is already baked into menu prices, so a 12.5% service charge is simply Menu Total × 0.125.
            </p>

            <div className="overflow-x-auto my-8">
              <table className="w-full text-left border-collapse border border-slate-700 rounded-xl overflow-hidden text-sm">
                <thead className="bg-slate-800 text-white">
                  <tr>
                    <th className="p-3 border border-slate-700">Hospitality Setting</th>
                    <th className="p-3 border border-slate-700">USA Customary Tip</th>
                    <th className="p-3 border border-slate-700">UK Customary Tip / Charge</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700 text-slate-300">
                  <tr>
                    <td className="p-3 font-medium text-white">Sit-Down Restaurant</td>
                    <td className="p-3">18% – 22% (pre-tax)</td>
                    <td className="p-3">10% – 12.5% (often auto-added)</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-white">Pub / Bar Counter</td>
                    <td className="p-3">$1 – $2 per drink or 15%–20%</td>
                    <td className="p-3">£0 (no tipping at the bar)</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-white">Coffee Shop / Counter</td>
                    <td className="p-3">$1 or 10%–15%</td>
                    <td className="p-3">£0 (optional tip jar)</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-white">Taxi / Rideshare</td>
                    <td className="p-3">15% – 20%</td>
                    <td className="p-3">Round up or 10%</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-white">Food Delivery</td>
                    <td className="p-3">15% – 20% ($5 minimum)</td>
                    <td className="p-3">£1 – £3 or 10%</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-white">Hotel Housekeeping</td>
                    <td className="p-3">$2 – $5 per night</td>
                    <td className="p-3">Optional (£1–£2/night)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 className="text-3xl font-bold text-white mt-12 mb-4">Group Bill-Splitting Worked Examples</h2>
            <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6 my-6 space-y-4">
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Example 1: 4-Person US Dinner ($240 Subtotal + 8.5% Sales Tax)</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Sales tax is $240 × 0.085 = $20.40. A 20% pre-tax tip is $240 × 0.20 = $48.00. Total bill = $240.00 + $20.40 + $48.00 = $308.40. Divided equally among 4 diners, each person pays $308.40 ÷ 4 = $77.10.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Example 2: 4-Person UK Dinner (£180 Menu Total, 12.5% Service Charge)</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Because 20% VAT is already included in the £180.00 menu total, the 12.5% discretionary service charge is £180.00 × 0.125 = £22.50. Total bill = £180.00 + £22.50 = £202.50. Split four ways, each diner pays £202.50 ÷ 4 = £50.63.
                </p>
              </div>
            </div>
          </div>

          <Faq items={faqItems} />
          
          <section aria-label="Official Reference Sources" className="mt-8 pt-6 border-t border-slate-800 text-xs text-slate-400">
            <p><strong className="text-slate-200">Official Reference Sources:</strong> <a href="https://www.gov.uk/tips-at-work" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">GOV.UK: Tips, Gratuities & Service Charges</a> &bull; <a href="https://www.dol.gov/agencies/whd/fact-sheets/15-tipped-employees-flsa" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">US DOL: Tipped Employees</a></p>
          </section>

          <RelatedBlogs currentSlug={canonicalUrl} />
        </article>
      </div>
    </>
  );
};

export default BlogPost;
