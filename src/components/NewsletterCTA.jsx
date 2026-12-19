'use client';

import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, BookOpen, Calculator, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const NewsletterCTA = () => {
  return (
    <section className="py-12 md:py-16 bg-slate-900/60 border border-slate-800 rounded-2xl max-w-6xl mx-auto px-6">
      <div className="max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
          <ShieldCheck className="w-4 h-4" />
          Peer-Reviewed Formula Transparency
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Explore Our Verified Formula Library &amp; Scientific References
        </h2>
        <p className="text-base md:text-lg text-slate-300 mb-8 leading-relaxed">
          Every calculator on CalcZoon is built on documented mathematical, actuarial, and clinical equations—from Mifflin-St Jeor and U.S. Navy body composition equations to US/UK mortgage amortization and compound growth models. Inspect our primary citations, worked proofs, and editorial verification standards.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button asChild size="lg" className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold">
            <Link to="/scientific-references" className="inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" />
              Scientific References &amp; Citations
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="border-slate-700 text-white hover:bg-slate-800">
            <Link to="/calculators" className="inline-flex items-center gap-2">
              <Calculator className="w-4 h-4 text-emerald-400" />
              Browse All 25 Calculators
            </Link>
          </Button>
          <Button asChild variant="ghost" size="lg" className="text-slate-300 hover:text-white hover:bg-slate-800/60">
            <Link to="/blog" className="inline-flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-sky-400" />
              Read In-Depth Guides
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default NewsletterCTA;
