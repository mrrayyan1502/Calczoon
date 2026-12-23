'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { ShieldCheck, Cookie, Mail, Users, Megaphone, Eye, Lock } from 'lucide-react';
import Seo from '@/components/Seo';

const Privacy = () => {
  return (
    <>
      <Seo
        title="Privacy Policy, Cookie Consent & Data Safety | CalcZoon"
        description="Read CalcZoon’s UK GDPR, EU GDPR, and US CCPA Privacy Policy. Learn about client-side privacy, Google Analytics consent, and Google AdSense DART cookie opt-outs."
        canonicalUrl="https://calczoon.com/privacy"
      />
      <motion.div
        initial={{ opacity: 1, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8"
      >
        <Card className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          <CardHeader className="text-center bg-slate-800/30 border-b border-slate-700/40 p-8 md:p-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
              Transparency &amp; Data Rights
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-sky-400">
              Privacy Policy &amp; Advertising Disclosure
            </h1>
            <p className="text-slate-300 text-sm mt-3">Last Updated: December 17, 2026</p>
          </CardHeader>

          <CardContent className="space-y-8 text-slate-300 leading-relaxed px-6 md:px-10 py-8">
            <p className="text-base md:text-lg">
              Welcome to <strong>CalcZoon</strong> (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;), operated at{' '}
              <a href="https://calczoon.com" className="text-emerald-400 hover:underline">
                https://calczoon.com
              </a>
              . We believe in complete transparency regarding how visitor information is handled. This Privacy Policy explains our client-side calculation architecture, our consent-gated use of cookies, third-party advertising disclosures (including Google AdSense and the DoubleClick DART cookie), and your legal rights under UK GDPR, the Privacy and Electronic Communications Regulations (PECR), EU GDPR, and US State Privacy Laws (including the California Consumer Privacy Act / CPRA, Virginia VCDPA, and Colorado CPA).
            </p>

            <div className="p-4 bg-emerald-950/30 border border-emerald-500/30 rounded-xl flex items-start gap-3">
              <ShieldCheck className="h-6 w-6 text-emerald-400 shrink-0 mt-0.5" />
              <p className="text-sm text-emerald-200">
                <strong>Browser-Based Calculations &amp; Local History:</strong> Calculations across our tools run directly in your web browser (except the Currency Converter, which requests daily ECB reference rates via <code>/api/currency</code>). Recent calculation history is saved only in your browser&apos;s <code>localStorage</code> and is not transmitted to our servers.
              </p>
            </div>

            <div className="space-y-8 divide-y divide-slate-800/80">
              {/* Section 1: Google AdSense & Advertising */}
              <div className="pt-6 flex items-start gap-4">
                <div className="p-2.5 bg-amber-500/10 rounded-xl text-amber-400 shrink-0 mt-1">
                  <Megaphone className="h-6 w-6" />
                </div>
                <div className="space-y-3">
                  <h2 className="text-xl md:text-2xl font-bold text-white">
                    1. Google AdSense &amp; Third-Party Advertising Disclosure
                  </h2>
                  <p className="text-sm leading-relaxed">
                    To keep all 25 active calculators and all educational guides 100% free without subscriptions or paywalls, CalcZoon may display advertisements served by <strong>Google AdSense</strong> and Google-certified third-party ad networks.
                  </p>
                  <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700/60 space-y-2 text-sm">
                    <p className="font-semibold text-white">Important Disclosures Regarding Google Advertising &amp; Cookies:</p>
                    <ul className="list-disc list-inside space-y-2 pl-2 text-slate-300 text-xs md:text-sm">
                      <li>
                        <strong>Third-Party Vendors:</strong> Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to CalcZoon or other websites on the Internet.
                      </li>
                      <li>
                        <strong>DoubleClick DART Cookie:</strong> Google&apos;s use of advertising cookies (including the DoubleClick DART cookie) enables Google and its partners to serve advertisements to users based on their visit to CalcZoon and/or other sites across the web.
                      </li>
                      <li>
                        <strong>Personalized vs. Non-Personalized Ads (UK/EU/US):</strong> Visitors in the United Kingdom, EEA, and applicable US states are presented with consent controls before non-essential advertising or analytics cookies are set. If you decline personalized advertising, only contextual or non-personalized ads may be shown.
                      </li>
                      <li>
                        <strong>How to Opt Out of Personalized Advertising:</strong> Users may opt out of personalized advertising by visiting{' '}
                        <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-emerald-400 underline hover:text-emerald-300">
                          Google Ads Settings
                        </a>
                        . You can also opt out of a third-party vendor&apos;s use of cookies for personalized advertising by visiting{' '}
                        <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-emerald-400 underline hover:text-emerald-300">
                          www.aboutads.info/choices
                        </a>{' '}
                        (US Digital Advertising Alliance) or{' '}
                        <a href="https://www.youronlinechoices.com" target="_blank" rel="noopener noreferrer" className="text-emerald-400 underline hover:text-emerald-300">
                          www.youronlinechoices.com
                        </a>{' '}
                        (UK/EU EDAA).
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Section 2: Cookies & Tracking Technologies */}
              <div className="pt-6 flex items-start gap-4">
                <div className="p-2.5 bg-sky-500/10 rounded-xl text-sky-400 shrink-0 mt-1">
                  <Cookie className="h-6 w-6" />
                </div>
                <div className="space-y-3">
                  <h2 className="text-xl md:text-2xl font-bold text-white">2. Cookies, Local Storage &amp; Consent Gating</h2>
                  <p className="text-sm leading-relaxed">
                    A cookie is a small text file stored on your device, and browser <code className="text-emerald-300">localStorage</code> allows client-side preference saving. We categorize these technologies into three clear groups:
                  </p>
                  <ul className="list-disc list-inside space-y-2 pl-2 text-sm text-slate-300">
                    <li>
                      <strong>Strictly Necessary / Functional Storage:</strong> Used to remember your cookie consent choice (<code className="text-emerald-300">cookie-consent-status</code>), unit system toggles (Metric vs. US Customary / UK Imperial), and your optional local calculation history on the <Link to="/history" className="text-emerald-400 hover:underline">/history</Link> page. This data never leaves your device.
                    </li>
                    <li>
                      <strong>Analytics Cookies (Google Analytics 4 — <code className="text-emerald-300">G-8S1TR6NVS5</code>):</strong> Loaded <em>only after</em> you click &quot;Accept All&quot; on our cookie consent banner. When accepted, GA4 collects aggregated, anonymized traffic statistics (such as page views, device type, and country-level region) to help us improve calculator usability.
                    </li>
                    <li>
                      <strong>Advertising Cookies:</strong> Deployed by Google AdSense and authorized partners (subject to your consent preferences) to measure ad impressions, prevent click fraud, and limit ad frequency.
                    </li>
                  </ul>
                  <p className="text-xs text-slate-400">
                    You can withdraw consent or clear cookies at any time using your browser&apos;s privacy settings. Disabling local storage may reset your saved calculation history or unit preferences.
                  </p>
                </div>
              </div>

              {/* Section 3: Information We Do NOT Collect */}
              <div className="pt-6 flex items-start gap-4">
                <div className="p-2.5 bg-emerald-500/10 rounded-xl text-emerald-400 shrink-0 mt-1">
                  <Eye className="h-6 w-6" />
                </div>
                <div className="space-y-3">
                  <h2 className="text-xl md:text-2xl font-bold text-white">3. Information We Do Not Collect</h2>
                  <p className="text-sm leading-relaxed">
                    CalcZoon does not require account registration, login credentials, or email sign-ups to use any of our 25 calculators. Specifically, we never collect, harvest, or store:
                  </p>
                  <ul className="list-disc list-inside space-y-1.5 pl-2 text-sm text-slate-300">
                    <li>Your personal financial figures (loan amounts, mortgages, annual salaries, tax brackets, or investment balances).</li>
                    <li>Your personal health or medical metrics (weight, height, waist/neck measurements, calorie deficits, or pregnancy dates).</li>
                    <li>Credit card numbers, bank account credentials, Social Security Numbers, or National Insurance numbers.</li>
                  </ul>
                </div>
              </div>

              {/* Section 4: GDPR & CCPA Rights */}
              <div className="pt-6 flex items-start gap-4">
                <div className="p-2.5 bg-purple-500/10 rounded-xl text-purple-400 shrink-0 mt-1">
                  <Users className="h-6 w-6" />
                </div>
                <div className="space-y-3">
                  <h2 className="text-xl md:text-2xl font-bold text-white">
                    4. Your Legal Rights (UK GDPR, EU GDPR &amp; US State Privacy Laws)
                  </h2>
                  <p className="text-sm leading-relaxed">
                    Depending on your jurisdiction, you hold enforceable statutory rights over any personal data processed through cookies or direct email correspondence:
                  </p>
                  <div className="grid md:grid-cols-2 gap-4 text-xs md:text-sm">
                    <div className="bg-slate-800/40 p-4 rounded-lg border border-slate-700/50 space-y-1.5">
                      <h3 className="font-semibold text-white">UK GDPR, PECR &amp; EU GDPR Rights</h3>
                      <p className="text-slate-300">
                        You have the right of access (Subject Access Request), rectification, erasure (&quot;right to be forgotten&quot;), restriction of processing, data portability, and the right to withdraw cookie consent at any time without detriment. Our lawful basis for essential functionality is legitimate interest, and our lawful basis for analytics/advertising cookies is explicit prior consent.
                      </p>
                    </div>
                    <div className="bg-slate-800/40 p-4 rounded-lg border border-slate-700/50 space-y-1.5">
                      <h3 className="font-semibold text-white">US State Privacy Rights (CA CCPA/CPRA, VA, CO)</h3>
                      <p className="text-slate-300">
                        California, Virginia, and Colorado residents have the right to know what categories of personal data are collected, request deletion of personal information held from direct inquiries, and opt out of the &quot;sale&quot; or &quot;sharing&quot; of personal information for cross-context behavioral advertising. <strong>CalcZoon does not sell personal data.</strong>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 5: Data Retention & Security */}
              <div className="pt-6 flex items-start gap-4">
                <div className="p-2.5 bg-indigo-500/10 rounded-xl text-indigo-400 shrink-0 mt-1">
                  <Lock className="h-6 w-6" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-xl md:text-2xl font-bold text-white">5. Data Security, Children&apos;s Privacy &amp; Policy Updates</h2>
                  <p className="text-sm leading-relaxed">
                    All traffic to CalcZoon.com is encrypted in transit using HTTPS / TLS with Strict Transport Security (HSTS). If you email us directly via our <Link to="/contact" className="text-emerald-400 hover:underline">Contact page</Link>, we retain your correspondence only as long as necessary to resolve your inquiry. CalcZoon is a general-audience educational utility and does not knowingly collect personal information from children under 13 (US COPPA) or under 16 (UK/EU GDPR).
                  </p>
                </div>
              </div>

              {/* Section 6: Data Controller Contact */}
              <div className="pt-6 flex items-start gap-4">
                <div className="p-2.5 bg-rose-500/10 rounded-xl text-rose-400 shrink-0 mt-1">
                  <Mail className="h-6 w-6" />
                </div>
                <div className="space-y-3">
                  <h2 className="text-xl md:text-2xl font-bold text-white">6. Data Controller Contact Information</h2>
                  <p className="text-sm leading-relaxed">
                    If you have questions regarding this Privacy Policy, our Google AdSense disclosures, or wish to exercise your UK GDPR, EU GDPR, or US CCPA rights, please contact our Data Protection desk:
                  </p>
                  <div className="bg-slate-800/60 p-4 rounded-lg border border-slate-700 text-sm space-y-1">
                    <p className="font-semibold text-white">CalcZoon (Data Controller)</p>
                    <p className="text-slate-300">Location: Operating from the United Kingdom</p>
                    <p className="text-slate-300">
                      Official Contact &amp; Support:{' '}
                      <a href="mailto:calczy2025@gmail.com" className="text-primary hover:underline">
                        calczy2025@gmail.com
                      </a>
                    </p>
                    <p className="text-slate-300">
                      Website:{' '}
                      <Link to="/contact" className="text-primary hover:underline">
                        calczoon.com/contact
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </>
  );
};

export default Privacy;
