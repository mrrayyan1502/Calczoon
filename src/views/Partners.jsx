'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import {
  HeartHandshake as Handshake,
  Mail,
  BookOpen,
  Code2,
  CheckCircle2,
  ShieldCheck,
  Award,
} from 'lucide-react';
import Faq from '@/components/Faq';
import Seo from '@/components/Seo';

const partnerFaqs = [
  {
    question: 'Can professors, teachers, and students cite CalcZoon calculators in academic coursework?',
    answer:
      'Yes. Educators, students, and researchers across the US and UK are encouraged to cite CalcZoon calculators and educational guides in syllabi, lab reports, and research papers. We provide standardized APA 7th Edition, MLA 9th Edition, and Chicago citation formats on this page, and all underlying equations are cross-referenced on our Scientific References page.',
  },
  {
    question: 'Does CalcZoon accept paid backlinks, guest posts, or sponsored link exchanges?',
    answer:
      'No. In strict adherence to Google Search Essentials and our editorial independence policy, CalcZoon never participates in paid link schemes, reciprocal link exchanges, or paid guest posts. All external citations in our guides point strictly to primary peer-reviewed journals, government agencies (NIH, WHO, CDC, NHS, NIST, IRS, HMRC), and established academic textbooks.',
  },
  {
    question: 'How can a university or educational platform report a formula edge case or suggest a tool?',
    answer:
      'Academic reviewers and domain specialists can email our engineering and editorial team directly at calczy2025@gmail.com with the calculator URL, sample input parameters, and the peer-reviewed reference standard. Confirmed mathematical refinements are integrated into our automated regression test suite within 48 business hours.',
  },
  {
    question: 'Are institutions allowed to link to or reference CalcZoon tables in Open Educational Resources (OER)?',
    answer:
      'Yes. Schools, non-profit financial literacy programs, and clinical wellness educators may freely link to any CalcZoon calculator or reference our worked mathematical examples under fair educational use, provided proper attribution and a direct canonical link to the source calculator or guide are included.',
  },
];

const Partners = () => {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: partnerFaqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <Seo
        title="Academic Partners, Citations & Embed Resources | CalcZoon"
        description="Explore CalcZoon academic citation standards, institutional partnerships, open educational resources, and verification methodology for educators and publishers."
        canonicalUrl="/partners"
        schema={faqSchema}
      />
      <motion.div
        initial={{ opacity: 1, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-5xl mx-auto py-12 px-4 space-y-12"
      >
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader className="text-center p-8 pb-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider mx-auto mb-4">
              <Award className="w-4 h-4" />
              Academic &amp; Institutional Standards
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white">
              Academic Partnerships, Citations &amp; Educational Resources
            </h1>
            <p className="text-slate-300 text-lg mt-3 max-w-3xl mx-auto">
              Transparent Computational Standards for Educators, Researchers &amp; Financial Literacy Programs
            </p>
          </CardHeader>

          <CardContent className="space-y-10 text-slate-200 leading-relaxed px-6 md:px-10 py-6">
            {/* 40-60 Word Direct Answer Block */}
            <div className="bg-slate-900/70 border-l-4 border-emerald-400 p-5 rounded-r-2xl text-left shadow-lg">
              <p className="text-sm md:text-base text-slate-200 leading-relaxed">
                <strong>Direct Summary:</strong> CalcZoon collaborates with <strong>STEM educators, US/UK financial literacy non-profits, clinical nutrition researchers, and open-source developers</strong> to maintain open, transparent calculation utilities. Every calculator adheres to peer-reviewed mathematical and clinical standards, zero-storage client-side privacy, and strict editorial independence free from paid link schemes.
              </p>
            </div>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-white">Our Mission for Open Educational Utilities</h2>
              <p className="text-slate-300 text-base leading-relaxed">
                Across secondary schools, university quantitative courses, community financial counseling centers, and clinical nutrition practices in the United States and United Kingdom, instructors and practitioners need reliable online calculators that do not hide their methodology behind commercial paywalls or intrusive pop-ups. At CalcZoon, we design every tool to function both as an instant computational engine and as an open-book tutorial.
              </p>
              <p className="text-slate-300 text-base leading-relaxed">
                Whether a student is learning why <strong>Bessel&apos;s correction (n &minus; 1)</strong> is required in our{' '}
                <Link to="/math/statistics-calculator" className="text-emerald-400 hover:underline font-semibold">
                  Statistics Calculator
                </Link>
                , a homebuyer is verifying monthly principal reduction in our{' '}
                <Link to="/financial/mortgage-calculator" className="text-emerald-400 hover:underline font-semibold">
                  Mortgage Calculator
                </Link>
                , or a kinesiology student is comparing the <strong>Mifflin-St Jeor</strong> and <strong>Katch-McArdle</strong> equations in our{' '}
                <Link to="/health/tdee-calculator" className="text-emerald-400 hover:underline font-semibold">
                  TDEE Calculator
                </Link>
                , our documentation bridges the gap between raw equations and practical comprehension.
              </p>
            </section>

            <div className="border-t border-slate-700"></div>

            <section>
              <h2 className="text-2xl font-bold text-white mb-6">Institutional Collaboration Pillars</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-700/60 flex flex-col">
                  <div className="flex items-center gap-2 text-primary font-bold mb-3">
                    <BookOpen className="w-5 h-5 text-emerald-400" />
                    <span>STEM &amp; Financial Literacy</span>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    We partner with educators, curriculum designers, and student organizations seeking step-by-step mathematical proofs, worked numerical case studies in USD ($) and GBP (£), and accessible classroom calculation aids that reinforce algebraic and financial literacy.
                  </p>
                </div>

                <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-700/60 flex flex-col">
                  <div className="flex items-center gap-2 text-primary font-bold mb-3">
                    <Code2 className="w-5 h-5 text-sky-400" />
                    <span>Open Standards &amp; QA</span>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Our engineering team benchmarks every algorithm against federal and international reference datasets—including NIST Special Publication 811 for unit conversions, WHO/NHS clinical thresholds, and IEEE 754 floating-point precision guidelines.
                  </p>
                </div>

                <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-700/60 flex flex-col">
                  <div className="flex items-center gap-2 text-primary font-bold mb-3">
                    <CheckCircle2 className="w-5 h-5 text-amber-400" />
                    <span>Academic Peer Review</span>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    We invite university faculty, certified financial planners (CFPs), FCA advisers, registered dietitians (RDs), and statisticians to audit our calculation engines, review our{' '}
                    <Link to="/scientific-references" className="text-emerald-400 hover:underline">
                      Scientific References
                    </Link>
                    , and propose edge-case test vectors.
                  </p>
                </div>
              </div>
            </section>

            <div className="border-t border-slate-700"></div>

            {/* Static Comparison / Citation & Collaboration Table */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-white">
                Academic Citation Formats &amp; Institutional Reference Guide
              </h2>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                When referencing CalcZoon tools, formulas, or benchmark tables in academic papers, curriculum handouts, or journalism, please use one of the standard citation styles below alongside the primary scientific author citation listed on our{' '}
                <Link to="/scientific-references" className="text-emerald-400 hover:underline font-semibold">
                  Scientific References
                </Link>{' '}
                page.
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-700 bg-slate-900/80 text-white">
                      <th className="p-3.5 font-bold">Citation Style</th>
                      <th className="p-3.5 font-bold">Recommended Disciplines</th>
                      <th className="p-3.5 font-bold">Standard Citation Template</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-slate-300">
                    <tr className="hover:bg-slate-900/40">
                      <td className="p-3.5 font-semibold text-emerald-400">APA (7th Edition)</td>
                      <td className="p-3.5">Health Sciences, Nutrition, Kinesiology, Economics</td>
                      <td className="p-3.5 font-mono text-xs text-slate-200">
                        CalcZoon Editorial &amp; Research Team. (2026). <em>[Calculator or Guide Title]</em>. CalcZoon. https://calczoon.com/[path]
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-900/40">
                      <td className="p-3.5 font-semibold text-sky-400">MLA (9th Edition)</td>
                      <td className="p-3.5">Secondary Education, Humanities, General Journalism</td>
                      <td className="p-3.5 font-mono text-xs text-slate-200">
                        &quot;[Calculator or Guide Title].&quot; <em>CalcZoon</em>, 2026, calczoon.com/[path]. Accessed [Day Month Year].
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-900/40">
                      <td className="p-3.5 font-semibold text-amber-400">Chicago (17th Edition)</td>
                      <td className="p-3.5">Business, Finance, Actuarial &amp; Historical Studies</td>
                      <td className="p-3.5 font-mono text-xs text-slate-200">
                        CalcZoon. &quot;[Calculator or Guide Title].&quot; Last modified 2026. https://calczoon.com/[path].
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-900/40">
                      <td className="p-3.5 font-semibold text-rose-400">IEEE Numerical Style</td>
                      <td className="p-3.5">Computer Science, Engineering, Applied Mathematics</td>
                      <td className="p-3.5 font-mono text-xs text-slate-200">
                        [1] CalcZoon Engineering Team, &quot;[Calculator Title],&quot; <em>CalcZoon.com</em>, 2026. [Online]. Available: https://calczoon.com/[path].
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <div className="border-t border-slate-700"></div>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-emerald-400" />
                Editorial Ethics, Independence &amp; Anti-Spam Policy
              </h2>
              <p className="text-slate-300 text-base leading-relaxed">
                To safeguard user trust and maintain uncompromising compliance with search quality and YMYL (Your Money or Your Life) guidelines, all CalcZoon partnerships and citations operate under four strict ethical rules:
              </p>
              <ul className="list-disc list-inside space-y-2.5 text-slate-300 text-sm md:text-base pl-2">
                <li>
                  <strong>Zero Paid Link Building or Sponsored Guest Posts:</strong> We do not buy, sell, or trade backlinks, nor do we publish paid promotional articles or disguised affiliate advertorials.
                </li>
                <li>
                  <strong>Verifiable Primary Literature Only:</strong> Every equation deployed on CalcZoon must be traceable to published scientific literature (such as the <em>American Journal of Clinical Nutrition</em> or <em>ACOG Committee Opinions</em>) or established mathematical and banking conventions.
                </li>
                <li>
                  <strong>Non-Commercial Classroom &amp; OER Accessibility:</strong> All 25 active calculators and all long-form guides remain permanently free of registration walls so students and classrooms can access them without sharing personal email addresses.
                </li>
                <li>
                  <strong>Rapid Discrepancy Remediation:</strong> Any mathematical rounding discrepancy or citation update submitted by an educator or user is reviewed within 48 business hours via our{' '}
                  <Link to="/about" className="text-emerald-400 hover:underline font-semibold">
                    4-Step Verification Framework
                  </Link>
                  .
                </li>
              </ul>
            </section>

            <div className="border-t border-slate-700"></div>

            <section className="text-center bg-slate-900/50 border border-slate-700/70 p-8 rounded-2xl">
              <Handshake className="mx-auto h-12 w-12 text-emerald-400 mb-4" />
              <h2 className="text-3xl font-bold text-white">Connect With Our Editorial &amp; Research Desk</h2>
              <p className="text-slate-300 mt-3 mb-6 max-w-2xl mx-auto text-sm md:text-base">
                If your university department, non-profit organization, or technical team is interested in curriculum integration, formula validation, or educational collaboration, reach out directly to our team.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button asChild size="lg" className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold">
                  <Link to="/contact" className="flex items-center">
                    <Mail className="mr-2 h-5 w-5" /> Contact Our Partnerships Team
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-slate-700 text-white hover:bg-slate-800">
                  <Link to="/scientific-references" className="flex items-center">
                    <BookOpen className="mr-2 h-5 w-5 text-emerald-400" /> View Scientific Citations
                  </Link>
                </Button>
              </div>
            </section>
          </CardContent>
        </Card>

        <Faq items={partnerFaqs} />
      
      <section aria-label="Partnership and Editorial Standards" className="mt-12 p-8 bg-slate-900/60 border border-slate-700/80 rounded-2xl space-y-5 text-slate-300 leading-relaxed max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-white">How CalcZoon Partners With Educators, Publishers &amp; FinTech Teams</h2>
        <p>
          At CalcZoon, we believe high-accuracy financial, health, and mathematical tools should be accessible to everyone without paywalls or invasive tracking. Our partnership program connects universities, personal finance educators, healthcare clinics, and digital publishers with our library of 25 client-side calculators and 44+ in-depth educational guides.
        </p>
        <h3 className="text-xl font-semibold text-white">Our Commitment to E-E-A-T &amp; Mathematical Transparency</h3>
        <p>
          Every calculator on CalcZoon is built on verifiable, peer-reviewed methodologies—from the Mifflin-St Jeor and Katch-McArdle metabolic equations to ACOG obstetric dating guidelines, NIST metrology standards, and standard Truth-in-Lending (APR) amortization formulas. Partners who reference or embed CalcZoon resources can be confident that every formula is documented on our <a href="/scientific-references" className="text-sky-400 hover:underline">Scientific &amp; Mathematical References</a> page and tested for both US (USD $, US Customary) and UK (GBP £, Imperial/Metric) audiences.
        </p>
        <h3 className="text-xl font-semibold text-white">Collaboration Opportunities</h3>
        <p>
          We welcome inquiries from financial literacy nonprofits, STEM educators, and health &amp; wellness editors interested in co-developing educational resources, citing our calculators in curriculum materials, or proposing new Tier-1 UK/US calculator tools. Because all CalcZoon tools execute 100% locally in the user's browser, they are GDPR-friendly and safe for classroom and clinical environments. To discuss a partnership or editorial collaboration, please reach out via our <a href="/contact" className="text-sky-400 hover:underline">Contact page</a>.
        </p>
      </section>
</motion.div>
    </>
  );
};

export default Partners;
