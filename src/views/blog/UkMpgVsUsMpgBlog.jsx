'use client';

import React from 'react';
import RelatedBlogs from '@/components/blog/RelatedBlogs';
import Seo from '@/components/Seo';
import Faq from '@/components/Faq';
import { Link } from 'react-router-dom';

const BlogPost = () => {
  const pageTitle = "UK MPG vs US MPG: Fuel Cost & Conversion Guide";
  const pageDescription = "Why is UK MPG 20% higher than US MPG? Learn the exact gallon difference, how to convert UK MPG to US MPG and L/100km, and worked USD and GBP fuel cost examples.";
  const canonicalUrl = "/blog/uk-mpg-vs-us-mpg-fuel-cost-guide";

  const faqItems = [
    {
      question: "Why is UK MPG higher than US MPG for the exact same car?",
      answer: "A UK Imperial gallon is 4.546 liters, whereas a US gallon is 3.785 liters—about 20% smaller. Because a UK gallon holds 20% more fuel, a car travels 20% farther per UK gallon."
    },
    {
      question: "How do I convert UK MPG to US MPG?",
      answer: "Multiply UK MPG by 0.8327 (or divide by 1.201) to get US MPG. For example, 50 UK MPG equals 41.6 US MPG."
    },
    {
      question: "How do I convert US MPG to UK MPG?",
      answer: "Multiply US MPG by 1.201. For example, 35 US MPG equals 42.0 UK MPG."
    },
    {
      question: "Why is fuel priced per liter in the UK but per gallon in the US?",
      answer: "The UK switched to selling fuel in liters at the pump while keeping miles and MPG for road signs and vehicle efficiency. The US uses gallons for both."
    },
    {
      question: "How do I calculate my road trip fuel cost?",
      answer: "Divide your trip distance by your MPG to find gallons needed, then multiply by your local price per gallon."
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
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">UK MPG vs US MPG: Why British Cars Look 20% More Fuel-Efficient</h1>
            <p className="text-lg text-slate-300">A simple guide to Imperial vs US gallons, conversion formulas, and calculating real-world road trip fuel costs in USD and GBP.</p>
          </header>

          <img
            src="/og-preview.png"
            alt="UK MPG versus US MPG fuel cost guide"
            width={1200}
            height={630}
            className="w-full h-auto rounded-xl mb-8 object-cover"
          />

          <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-6 mb-8">
            <h2 className="text-xl font-bold text-white mb-2">Quick Answer</h2>
            <p className="text-slate-200 leading-relaxed">
              UK MPG is always 20.1% higher than US MPG for the exact same vehicle because an Imperial gallon (4.546 liters) is 20% larger than a US gallon (3.785 liters). To convert UK MPG to US MPG, multiply by 0.8327; to convert US MPG to UK MPG, multiply by 1.201.
            </p>
          </div>

          <div className="prose prose-lg prose-invert mx-auto">
            <p>
              If you have ever compared car reviews between the United States and the United Kingdom, you might have noticed something puzzling: the exact same hybrid hatchback rated at 50 MPG in the US is advertised at 60 MPG in the UK. It is not a different engine—it is a different gallon.
            </p>
            <p>
              You can estimate your exact trip expenses in seconds using our <Link to="/lifestyle/fuel-cost-calculator" className="text-primary hover:underline">Fuel Cost Calculator</Link> and check percentage differences with our <Link to="/math/percentage-calculator" className="text-primary hover:underline">Percentage Calculator</Link>.
            </p>

            <h2 className="text-3xl font-bold text-white mt-12 mb-4">Quick Conversion Table: UK MPG vs US MPG vs L/100km</h2>
            <div className="overflow-x-auto my-8">
              <table className="w-full text-left border-collapse border border-slate-700">
                <thead>
                  <tr className="bg-slate-800 text-white">
                    <th className="p-3 border border-slate-700">UK MPG (Imperial)</th>
                    <th className="p-3 border border-slate-700">US MPG</th>
                    <th className="p-3 border border-slate-700">Liters / 100 km</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-3 border border-slate-700 font-semibold text-white">30 MPG</td>
                    <td className="p-3 border border-slate-700">25.0 MPG</td>
                    <td className="p-3 border border-slate-700">9.4 L/100km</td>
                  </tr>
                  <tr className="bg-slate-800/40">
                    <td className="p-3 border border-slate-700 font-semibold text-white">45 MPG</td>
                    <td className="p-3 border border-slate-700">37.5 MPG</td>
                    <td className="p-3 border border-slate-700">6.3 L/100km</td>
                  </tr>
                  <tr>
                    <td className="p-3 border border-slate-700 font-semibold text-white">60 MPG</td>
                    <td className="p-3 border border-slate-700">50.0 MPG</td>
                    <td className="p-3 border border-slate-700">4.7 L/100km</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 className="text-3xl font-bold text-white mt-12 mb-4">Worked Fuel Cost Examples (300-Mile Trip)</h2>
            <ul>
              <li><strong>US Example (35 US MPG, $3.50/gallon):</strong> 300 ÷ 35 = 8.57 gallons × $3.50 = <strong>$30.00</strong>.</li>
              <li><strong>UK Example (42 UK MPG, £1.45/liter = £6.59/Imperial gallon):</strong> 300 ÷ 42 = 7.14 gallons × £6.59 = <strong>£47.05</strong>.</li>
            </ul>

            <h2 className="text-3xl font-bold text-white mt-12 mb-4">Annual Commuter Fuel Budget: US vs. UK</h2>
            <p>
              Because the Imperial gallon (4.54609 litres) is 20.095% larger than the US liquid gallon (3.78541 litres), a UK car rated at 48 UK MPG achieves exactly 40.0 US MPG. When comparing transatlantic vehicle specs—or calculating whether a hybrid or EV upgrade pays for itself—always convert to a single standard first. Use the exact conversion factor: US MPG = UK MPG × 0.832674, and UK MPG = US MPG × 1.20095.
            </p>
            <p>
              In addition to gallon size, fuel taxation creates a dramatic gap in annual running costs. US federal and state fuel taxes average roughly $0.50–$0.70 per US gallon, keeping pump prices near $3.20–$4.20/gal. In the UK, Fuel Duty (£0.5295/litre) plus 20% VAT means roughly half of the £1.40–£1.55/litre pump price goes to HMRC, making fuel-efficiency gains far more valuable per mile in Britain.
            </p>

            <div className="overflow-x-auto my-8">
              <table className="w-full text-left border-collapse border border-slate-700 rounded-xl overflow-hidden text-sm">
                <thead className="bg-slate-800 text-white">
                  <tr>
                    <th className="p-3 border border-slate-700">Metric / Benchmark</th>
                    <th className="p-3 border border-slate-700">United States (US Gallon)</th>
                    <th className="p-3 border border-slate-700">United Kingdom (Imperial Gallon)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700 text-slate-300">
                  <tr>
                    <td className="p-3 font-medium text-white">Gallon Volume</td>
                    <td className="p-3">3.78541 litres (128 US fl oz)</td>
                    <td className="p-3">4.54609 litres (160 UK fl oz)</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-white">Conversion Factor</td>
                    <td className="p-3">1 US gal = 0.8327 UK gal</td>
                    <td className="p-3">1 UK gal = 1.20095 US gal</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-white">Typical Pump Price</td>
                    <td className="p-3">$3.40 – $4.20 per US gallon</td>
                    <td className="p-3">£1.42 – £1.55 per litre (£6.45–£7.05/gal)</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-white">Testing Cycle</td>
                    <td className="p-3">EPA (5-cycle real-world adjusted)</td>
                    <td className="p-3">WLTP (Worldwide Harmonised)</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-white">40 US MPG Equivalent</td>
                    <td className="p-3">40.0 US MPG (5.88 L/100km)</td>
                    <td className="p-3">48.0 UK MPG (5.88 L/100km)</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-white">12,000-Mile Annual Fuel</td>
                    <td className="p-3">300 US gal ≈ $1,050/yr (@ $3.50)</td>
                    <td className="p-3">250 UK gal ≈ £1,648/yr (@ £6.59)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 className="text-3xl font-bold text-white mt-12 mb-4">Detailed Annual Commute Examples (15,000 Miles/Year)</h2>
            <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6 my-6 space-y-4">
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Example 1: US Midsize SUV (28 US MPG) vs. Hybrid (48 US MPG)</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Driving 15,000 miles per year at $3.60/US gallon: the 28 US MPG SUV burns 15,000 ÷ 28 = 535.7 gallons, costing 535.7 × $3.60 = $1,928.57/year. Switching to a 48 US MPG hybrid cuts consumption to 15,000 ÷ 48 = 312.5 gallons, costing $1,125.00/year—an annual saving of $803.57.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Example 2: UK Hatchback (45 UK MPG) vs. Diesel Estate (58 UK MPG)</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Driving 15,000 miles per year at £1.46/litre (£6.64/Imperial gallon): the 45 UK MPG petrol car uses 15,000 ÷ 45 = 333.3 Imperial gallons, costing 333.3 × £6.64 = £2,213.33/year. Upgrading to 58 UK MPG reduces usage to 258.6 gallons, costing £1,717.24/year—saving £496.09 annually.
                </p>
              </div>
            </div>
          </div>

          <Faq items={faqItems} />
          
          <section aria-label="Official Reference Sources" className="mt-8 pt-6 border-t border-slate-800 text-xs text-slate-400">
            <p><strong className="text-slate-200">Official Reference Sources:</strong> <a href="https://www.nist.gov/pml/special-publication-811" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">NIST SP 811: Unit Conversions</a></p>
          </section>

          <RelatedBlogs currentSlug={canonicalUrl} />
        </article>
      </div>
    </>
  );
};

export default BlogPost;
