'use client';

import React from 'react';
import Seo from '@/components/Seo';
import AccuracyStandardsSection from '@/components/AccuracyStandardsSection';
import PageHeader from '@/components/PageHeader';
import { ShieldCheck } from 'lucide-react';

const Testimonials = () => {
  return (
    <>
      <Seo
        title="Accuracy Standards & Verification Methodology | CalcZoon"
        description="Learn how CalcZoon calculators are checked against published formulas and worked examples."
        canonicalUrl="/testimonials"
      />
      <div className="max-w-6xl mx-auto py-12 px-4">
        <PageHeader
          title="Accuracy Standards & Formula Verification"
          description="We prioritize transparency. Calculator formulas are checked against published equations and worked examples; health and finance results are educational estimates, not professional advice."
          icon={ShieldCheck}
        />
        <AccuracyStandardsSection />
      </div>
    </>
  );
};

export default Testimonials;
