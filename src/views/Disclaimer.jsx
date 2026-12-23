'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { AlertTriangle, HeartPulse, Landmark, Brain, ShieldAlert, Globe } from 'lucide-react';
import Seo from '@/components/Seo';

const Disclaimer = () => {
  return (
    <>
      <Seo
        title="Financial, Medical & Mathematical Disclaimer | CalcZoon"
        description="Important legal disclaimer for CalcZoon. All calculator results and content are for informational and educational purposes only. Always consult a qualified professional for medical or financial decisions."
        canonicalUrl="https://calczoon.com/disclaimer"
      />
      <motion.div
        initial={{ opacity: 1, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8"
      >
        <Card className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          <CardHeader className="text-center bg-slate-800/30 border-b border-slate-700/40 p-8 md:p-10">
            <div className="inline-flex items-center justify-center w-16 h-16 mb-4 rounded-2xl bg-amber-500/10 border border-amber-500/20">
              <AlertTriangle className="h-8 w-8 text-amber-400" />
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-300">
              Disclaimer &amp; Professional Advice Notice
            </h1>
            <p className="text-slate-300 text-sm mt-3">Last Updated: December 17, 2026</p>
          </CardHeader>

          <CardContent className="space-y-8 text-slate-300 leading-relaxed px-6 md:px-10 py-8">
            {/* Primary Notice Box */}
            <div className="p-5 bg-amber-500/10 border-l-4 border-amber-400 rounded-r-xl space-y-2">
              <p className="text-base md:text-lg font-bold text-amber-300">
                Important Notice: Results Are for Educational &amp; Informational Purposes Only
              </p>
              <p className="text-sm text-slate-200 leading-relaxed">
                All 25 calculators, mathematical formulas, worked examples, and long-form articles published on <strong>CalcZoon.com</strong> are provided strictly for general informational and educational planning. Under no circumstances should any output from this website be relied upon as certified financial, mortgage, investment, tax (IRS or HMRC), legal, or medical advice.
              </p>
            </div>

            <div className="space-y-6">
              {/* Financial Decisions Notice */}
              <div className="p-6 bg-slate-800/50 border border-slate-700/70 rounded-xl space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-emerald-500/10 rounded-lg text-emerald-400">
                    <Landmark className="h-6 w-6" />
                  </div>
                  <h2 className="text-xl font-bold text-white">1. Financial, Mortgage &amp; Investment Decisions Disclaimer</h2>
                </div>
                <div className="text-sm text-slate-300 space-y-2.5 leading-relaxed">
                  <p>
                    Our financial calculators (including our{' '}
                    <Link to="/financial/mortgage-calculator" className="text-emerald-400 hover:underline">Mortgage</Link>,{' '}
                    <Link to="/financial/loan-calculator" className="text-emerald-400 hover:underline">Loan</Link>,{' '}
                    <Link to="/financial/compound-interest-calculator" className="text-emerald-400 hover:underline">Compound Interest</Link>,{' '}
                    <Link to="/financial/savings-calculator" className="text-emerald-400 hover:underline">Savings</Link>,{' '}
                    <Link to="/financial/retirement-calculator" className="text-emerald-400 hover:underline">Retirement</Link>,{' '}
                    <Link to="/financial/currency-converter" className="text-emerald-400 hover:underline">Currency</Link>, and{' '}
                    <Link to="/financial/sip-calculator" className="text-emerald-400 hover:underline">DCA &amp; SIP</Link>{' '}
                    tools) apply standard actuarial equations to compute hypothetical projections from the numbers you supply.
                  </p>
                  <p>
                    These deterministic projections cannot account for individual credit scores, lender origination fees, Private Mortgage Insurance (PMI), UK Stamp Duty or US property tax assessments, changing Federal Reserve or Bank of England base rates, or equity market volatility. Similarly, tax and retirement discussions involving US 401(k)/Roth IRA or UK ISA/SIPP accounts are educational overviews rather than individualized tax counsel.
                  </p>
                  <p className="font-semibold text-white">
                    Always consult a licensed Certified Financial Planner (CFP), FCA-regulated independent financial adviser, mortgage broker, CPA, or chartered accountant before signing a loan contract or executing major investment decisions.
                  </p>
                </div>
              </div>

              {/* Medical & Health Decisions Notice */}
              <div className="p-6 bg-slate-800/50 border border-slate-700/70 rounded-xl space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-rose-500/10 rounded-lg text-rose-400">
                    <HeartPulse className="h-6 w-6" />
                  </div>
                  <h2 className="text-xl font-bold text-white">2. Medical, Nutrition &amp; Obstetric Screening Disclaimer</h2>
                </div>
                <div className="text-sm text-slate-300 space-y-2.5 leading-relaxed">
                  <p>
                    Tools in our Health &amp; Fitness category—such as{' '}
                    <Link to="/health/bmi-calculator" className="text-rose-400 hover:underline">BMI</Link>,{' '}
                    <Link to="/health/tdee-calculator" className="text-rose-400 hover:underline">TDEE</Link>,{' '}
                    <Link to="/health/macro-calculator" className="text-rose-400 hover:underline">Macro</Link>,{' '}
                    <Link to="/health/body-fat-calculator" className="text-rose-400 hover:underline">U.S. Navy Body Fat</Link>,{' '}
                    <Link to="/health/calories-burned-calculator" className="text-rose-400 hover:underline">Calories Burned</Link>,{' '}
                    <Link to="/health/water-intake-calculator" className="text-rose-400 hover:underline">Water Intake</Link>, and{' '}
                    <Link to="/health/pregnancy-due-date-calculator" className="text-rose-400 hover:underline">Pregnancy Due Date</Link>{' '}
                    calculators—are population-calibrated screening models derived from published clinical research (WHO, NIH, CDC, NHS, and ACOG).
                  </p>
                  <p>
                    These mathematical estimators do not diagnose disease, assess individual metabolic disorders, or substitute for diagnostic imaging such as DEXA scans or first-trimester obstetric ultrasound dating.
                  </p>
                  <p className="font-semibold text-white">
                    Never disregard professional medical advice or delay clinical care because of a calculation result. Consult a licensed physician, midwife, OB-GYN, or registered dietitian before starting an aggressive calorie deficit, supplementation protocol, or prenatal regimen.
                  </p>
                </div>
              </div>

              {/* Mathematical & General Tools */}
              <div className="p-6 bg-slate-800/50 border border-slate-700/70 rounded-xl space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-sky-500/10 rounded-lg text-sky-400">
                    <Brain className="h-6 w-6" />
                  </div>
                  <h2 className="text-xl font-bold text-white">3. Mathematical, Conversion &amp; Third-Party Data Notice</h2>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  While our engineering team benchmarks every algorithm against NIST SP 811 constants and documented mathematical proofs (detailed on our{' '}
                  <Link to="/scientific-references" className="text-sky-400 hover:underline">Scientific References</Link>{' '}
                  page), math, date, fuel cost, and unit conversion tools are provided &quot;as-is.&quot; Reference foreign exchange rates displayed in the Currency Converter reflect third-party daily ECB feeds and differ from retail bank or wire transfer quotes. Always independently verify critical engineering, legal, or commercial figures.
                </p>
              </div>

              {/* External Links & No Client Relationship */}
              <div className="p-6 bg-slate-800/40 border border-slate-700/60 rounded-xl space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-amber-500/10 rounded-lg text-amber-400">
                    <Globe className="h-6 w-6" />
                  </div>
                  <h2 className="text-xl font-bold text-white">4. No Fiduciary, Medical, or Client Relationship</h2>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Using CalcZoon calculators, reading our educational guides, or contacting our team via email does not establish an adviser-client, doctor-patient, or fiduciary relationship between you and CalcZoon. Outbound links to external institutions are provided strictly for citation and verification convenience.
                </p>
              </div>

              {/* Limitation of Liability */}
              <div className="p-6 bg-slate-800/30 border border-slate-700/50 rounded-xl space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-purple-500/10 rounded-lg text-purple-400">
                    <ShieldAlert className="h-6 w-6" />
                  </div>
                  <h2 className="text-xl font-bold text-white">5. Limitation of Liability</h2>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  By using CalcZoon.com, you expressly agree that CalcZoon, its operators, developers, and contributors shall not be liable for any direct, indirect, incidental, or consequential damages resulting from reliance on the calculations, estimates, or content provided on this website. You assume sole responsibility for any actions taken based on our tools.
                </p>
              </div>
            </div>

            <p className="text-center text-slate-400 text-sm pt-6 border-t border-slate-800">
              If you have any questions about this disclaimer, please reach out to us at{' '}
              <a href="mailto:calczy2025@gmail.com" className="text-primary hover:underline">
                calczy2025@gmail.com
              </a>{' '}
              or visit our{' '}
              <Link to="/contact" className="text-primary hover:underline">
                Contact Page
              </Link>
              .
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </>
  );
};

export default Disclaimer;
