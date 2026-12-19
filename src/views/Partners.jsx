'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { HeartHandshake as Handshake, Mail, BookOpen, Code2, CheckCircle2 } from 'lucide-react';
import Seo from '@/components/Seo';

const Partners = () => {
  return (
    <>
      <Seo
        title="Contact & Collaboration Inquiries | CalcZoon"
        description="How to contact CalcZoon about educational use, formula corrections, and technical integration inquiries."
        canonicalUrl="/partners"
      />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto py-12 px-4"
      >
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-primary">Collaboration &amp; Correction Inquiries</h1>
            <p className="text-slate-300 text-lg mt-2">Transparent Calculation Tools, Open to Corrections</p>
          </CardHeader>
          <CardContent className="space-y-8 text-slate-200 leading-relaxed px-4 md:px-8 py-6">
            
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Our Mission for Open Utilities</h2>
              <p className="text-slate-300">
                At CalcZoon, our objective is to provide transparent calculation tools that make mathematical and scientific formulas accessible to everyone. We welcome correction reports and inquiries from teachers, students, and developers who use these tools. CalcZoon does not currently claim formal academic partnerships; if that changes, named partners will be listed here.
              </p>
            </section>

            <div className="border-t border-slate-700"></div>

            <section>
              <h2 className="text-2xl font-bold text-white mb-6">Collaboration Areas</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-slate-900/50 p-5 rounded-xl border border-slate-700/60 flex flex-col">
                  <div className="flex items-center gap-2 text-primary font-bold mb-3">
                    <BookOpen className="w-5 h-5 text-emerald-400" />
                    <span>Education &amp; STEM</span>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Teachers and students are welcome to use the calculators and worked examples in class. Tell us if an example is unclear or wrong.
                  </p>
                </div>

                <div className="bg-slate-900/50 p-5 rounded-xl border border-slate-700/60 flex flex-col">
                  <div className="flex items-center gap-2 text-primary font-bold mb-3">
                    <Code2 className="w-5 h-5 text-sky-400" />
                    <span>Technical Integration</span>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Questions about linking to or embedding a calculator can be sent through the contact page.
                  </p>
                </div>

                <div className="bg-slate-900/50 p-5 rounded-xl border border-slate-700/60 flex flex-col">
                  <div className="flex items-center gap-2 text-primary font-bold mb-3">
                    <CheckCircle2 className="w-5 h-5 text-amber-400" />
                    <span>Formula Corrections</span>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    If you spot a formula error, send the calculator URL, your inputs, and the reference you are checking against. Confirmed errors are fixed and noted.
                  </p>
                </div>
              </div>
            </section>

            <div className="border-t border-slate-700"></div>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Partnership Principles</h2>
              <p className="text-slate-300 mb-4">
                To maintain editorial integrity and comply with search quality standards, CalcZoon follows strict guidelines:
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-300 text-sm">
                <li>We do not participate in paid link building, reciprocal link schemes, or sponsored guest blogging.</li>
                <li>All calculation formulas must be verifiable against published scientific literature or established mathematical standards.</li>
                <li>Collaboration inquiries must provide genuine educational or utility value to end users.</li>
              </ul>
            </section>

            <div className="border-t border-slate-700"></div>

            <section className="text-center bg-slate-800/30 p-8 rounded-lg">
              <Handshake className="mx-auto h-12 w-12 text-primary mb-4" />
              <h2 className="text-3xl font-bold text-white">Get in Touch</h2>
              <p className="text-slate-300 mt-2 mb-6 max-w-2xl mx-auto">
                For corrections, educational use, or technical questions, please get in touch.
              </p>
              <Button asChild size="lg">
                <Link to="/contact" className="flex items-center">
                  <Mail className="mr-2 h-5 w-5" /> Contact CalcZoon
                </Link>
              </Button>
            </section>
          
          </CardContent>
        </Card>
      </motion.div>
    </>
  );
};

export default Partners;
