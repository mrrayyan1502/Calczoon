'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen } from 'lucide-react';
import Seo from '@/components/Seo';

const references = [
  {
    calculator: 'TDEE & BMR Calculators',
    category: 'Health & Fitness',
    formulas: [
      {
        name: 'Mifflin-St Jeor Formula',
        methodType: 'Primary Peer-Reviewed Research',
        source: 'Mifflin, M. D., St Jeor, S. T., Hill, L. A., Scott, B. J., Daugherty, S. A., & Koh, Y. O. (1990). A new predictive equation for resting energy expenditure in healthy individuals. The American Journal of Clinical Nutrition, 51(2), 241-247.',
        link: 'https://doi.org/10.1093/ajcn/51.2.241'
      },
      {
        name: 'Revised Harris-Benedict Formula',
        methodType: 'Primary Peer-Reviewed Research',
        source: 'Roza, A. M., & Shizgal, H. M. (1984). The Harris Benedict equation reevaluated: resting energy requirements and the body cell mass. The American Journal of Clinical Nutrition, 40(1), 168-182.',
        link: 'https://doi.org/10.1093/ajcn/40.1.168'
      },
      {
        name: 'Katch-McArdle Formula',
        methodType: 'Primary Peer-Reviewed Research',
        source: 'Katch, F. I., & McArdle, W. D. (1973). Prediction of body density from simple anthropometric measurements in college-age men and women. Human Biology, 45(3), 445-454.',
        link: 'https://www.jstor.org/stable/41463337'
      }
    ]
  },
  {
    calculator: 'BMI Calculator',
    category: 'Health & Fitness',
    formulas: [
      {
        name: 'Body Mass Index (BMI Classification)',
        methodType: 'Official Consensus Guideline',
        source: 'World Health Organization (WHO). (2000). Obesity: Preventing and managing the global epidemic. Report of a WHO Consultation. WHO Technical Report Series 894. Geneva: World Health Organization.',
        link: 'https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight'
      }
    ]
  },
  {
    calculator: 'Body Fat Calculator',
    category: 'Health & Fitness',
    formulas: [
      {
        name: 'U.S. Navy Body Fat Estimation Method',
        methodType: 'Primary Research & Defense Technical Report',
        source: 'Hodgdon, J. A., & Beckett, M. B. (1984). Prediction of percent body fat for U.S. Navy men and women from body circumferences and height. Reports No. 84-29 and 84-11. Naval Health Research Center, San Diego, CA.',
        link: 'https://apps.dtic.mil/sti/citations/ADA143899'
      }
    ]
  },
  {
    calculator: 'Calories Burned Calculator',
    category: 'Health & Fitness',
    formulas: [
      {
        name: 'Compendium of Physical Activities (METs)',
        methodType: 'Primary Peer-Reviewed Research',
        source: 'Ainsworth, B. E., Haskell, W. L., Herrmann, S. D., Meckes, N., Bassett, D. R. Jr., Tudor-Locke, C., Greer, J. L., Vezina, J., Whitt-Glover, M. C., & Leon, A. S. (2011). 2011 Compendium of Physical Activities: a second update of codes and MET values. Medicine & Science in Sports & Exercise, 43(8), 1575-1581.',
        link: 'https://doi.org/10.1249/MSS.0b013e31821ece12'
      }
    ]
  },
  {
    calculator: 'Water Intake Calculator',
    category: 'Health & Fitness',
    formulas: [
      {
        name: 'Dietetic Baseline Rule of Thumb (35 ml/kg)',
        methodType: 'Dietetic Estimation Rule of Thumb',
        source: 'A widely used practical hydration heuristic (30–35 ml of fluid per kg of body weight) utilized in clinical nutrition and sports dietetics to approximate baseline daily fluid needs. Note: This rule of thumb is a practical estimation guideline and is NOT an official formula or universal prescription established by NASEM.',
        link: 'https://en.wikipedia.org/wiki/Fluid_replacement'
      },
      {
        name: 'Dietary Reference Intakes for Water (Population Benchmarks)',
        methodType: 'Official Consensus Guideline',
        source: 'National Academies of Sciences, Engineering, and Medicine (NASEM) / Institute of Medicine (IOM). (2005). Dietary Reference Intakes for Water, Potassium, Sodium, Chloride, and Sulfate. Washington, DC: The National Academies Press. Establishes general population Adequate Intake (AI) benchmarks of 3.7 L/day for adult men and 2.7 L/day for adult women (total water from all beverages and moisture in food combined); does not prescribe an individual mathematical formula or the 35 ml/kg equation.',
        link: 'https://doi.org/10.17226/10925'
      }
    ]
  },
  {
    calculator: 'Pregnancy Due Date Calculator',
    category: 'Health & Obstetrics',
    formulas: [
      {
        name: "Naegele's Rule for Estimated Due Date (EDD)",
        methodType: 'Established Obstetrical Method',
        source: 'Naegele, F. C. (1812). Erfahrungen und Abhandlungen aus dem Gebiethe der Krankheiten des weiblichen Geschlechtes. Mannheim: Tobias Loeffler. Standard 280-day (40-week) gestational calculation adding 7 days to the first day of the Last Menstrual Period (LMP) and subtracting 3 calendar months (or adding 9 months and 7 days), assuming a 28-day cycle with ovulation on day 14.',
        link: 'https://en.wikipedia.org/wiki/Naegele%27s_rule'
      },
      {
        name: 'ACOG Committee Opinion No. 700 & NICE / NHS Antenatal Dating Guidelines',
        methodType: 'Official Consensus Guideline',
        source: 'American College of Obstetricians and Gynecologists (ACOG), AIUM, & SMFM. (2017, Reaffirmed 2022). Committee Opinion No. 700: Methods for Estimating the Due Date. Obstetrics & Gynecology, 129(5), e150-e154; alongside UK National Institute for Health and Care Excellence (NICE) Guideline NG201: Antenatal Care. Clinical standards for gestational dating, first-trimester Crown-Rump Length (CRL) ultrasound redating, and IVF Day-3 (+263 days) / Day-5 (+261 days) embryo transfer age determination.',
        link: 'https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2017/05/methods-for-estimating-the-due-date'
      },
      {
        name: "Parikh's Formula for Non-28-Day Menstrual Cycles",
        methodType: 'Primary Peer-Reviewed Research',
        source: "Parikh, R. M. (2007). Parikh's formula to minimize errors in calculating expected date of delivery. Medical Hypotheses, 68(4), 941. Adjusts Naegele's Rule for menstrual cycle lengths differing from 28 days by calculating EDD = LMP + 280 days + (Cycle Length - 28 days).",
        link: 'https://doi.org/10.1016/j.mehy.2006.06.059'
      }
    ]
  },
  {
    calculator: 'Loan, Mortgage & Investment Calculators',
    category: 'Financial',
    formulas: [
      {
        name: 'Compound Interest & Annuity Growth',
        methodType: 'Established Mathematical Method',
        source: 'Classical compound interest formulation for lump sum principal growth and ordinary annuities: A = P(1 + r/n)^(nt) + PMT * [((1 + r/n)^(nt) - 1) / (r/n)].',
        link: 'https://en.wikipedia.org/wiki/Compound_interest'
      },
      {
        name: 'Fixed-Rate Loan Amortization (Annuity Formula)',
        methodType: 'Established Mathematical Method',
        source: 'Standard fixed-rate amortizing annuity equation calculating monthly principal and interest payments: M = P * [r(1 + r)^n] / [(1 + r)^n - 1].',
        link: 'https://en.wikipedia.org/wiki/Amortization_calculator'
      },
      {
        name: 'Monthly Dollar-Cost & Pound-Cost Averaging (Annuity Due)',
        methodType: 'Established Mathematical Method',
        source: 'Future value calculation for periodic beginning-of-month contributions (401(k), Roth IRA, Stocks & Shares ISA, or regular investment plans) compounded over monthly time horizons: FV = P * [((1 + i)^n - 1) / i] * (1 + i).',
        link: 'https://en.wikipedia.org/wiki/Annuity'
      }
    ]
  },
  {
    calculator: 'Retirement Calculator',
    category: 'Financial',
    formulas: [
      {
        name: '4% Safe Withdrawal Rule & Portfolio Longevity',
        methodType: 'Primary Peer-Reviewed Research',
        source: 'Bengen, W. P. (1994). Determining withdrawal rates using historical data. Journal of Financial Planning, 7(4), 171-180. Followed by Cooley, P. L., Hubbard, C. M., & Walz, D. T. (1998). Retirement savings: Choosing a withdrawal rate that is sustainable. Journal of the American Association of Individual Investors, 20(2), 16-21 (The Trinity Study).',
        link: 'https://www.retailinvestor.org/pdf/Bengen1.pdf'
      }
    ]
  },
  {
    calculator: 'Triangle Calculator',
    category: 'Math & Geometry',
    formulas: [
      {
        name: "Heron's Formula for Triangle Area",
        methodType: 'Established Mathematical Method',
        source: "Heron of Alexandria (c. 60 AD). Metrica (Book I). Standard geometric method calculating the area of any triangle from its three side lengths without requiring perpendicular height: Area = sqrt(s(s-a)(s-b)(s-c)) where s = (a+b+c)/2.",
        link: 'https://mathworld.wolfram.com/HeronsFormula.html'
      },
      {
        name: 'Pythagorean Theorem & Triangle Inequality',
        methodType: 'Established Mathematical Method',
        source: "Euclid of Alexandria (c. 300 BC). Elements (Book I, Proposition 47 and Proposition 20). Geometric proof that in a right triangle a^2 + b^2 = c^2, and that any non-degenerate triangle satisfies a + b > c, a + c > b, b + c > a.",
        link: 'https://mathworld.wolfram.com/PythagoreanTheorem.html'
      }
    ]
  },
  {
    calculator: 'Statistics Calculator',
    category: 'Math & Statistics',
    formulas: [
      {
        name: "Bessel's Correction for Sample Variance & Standard Deviation",
        methodType: 'Established Mathematical Method',
        source: "Bessel, F. W. (1815); Pearson, K. (1894). Use of degrees of freedom n - 1 instead of n in the denominator when computing sample variance to eliminate negative bias in estimating the population variance from a finite sample.",
        link: 'https://mathworld.wolfram.com/BesselsCorrection.html'
      }
    ]
  },
  {
    calculator: 'Unit Converter',
    category: 'Metrology & Physics',
    formulas: [
      {
        name: 'Guide for the Use of the International System of Units (SI)',
        methodType: 'Metrology Standard',
        source: 'Thompson, A., & Taylor, B. N. (2008). NIST Special Publication 811: Guide for the Use of the International System of Units (SI). National Institute of Standards and Technology (NIST), Gaithersburg, MD.',
        link: 'https://www.nist.gov/pml/special-publication-811'
      }
    ]
  },
  {
    calculator: 'Pregnancy Due Date Calculator',
    category: 'Health & Obstetrics',
    formulas: [
      {
        name: "Naegele's Rule for Estimated Due Date (EDD)",
        methodType: 'Classical Obstetric Standard',
        source: 'Naegele, F. C. (1812). Erfahrungen und Abhandlungen aus dem Gebiethe der Krankheiten des weiblichen Geschlechtes. Mannheim: Tobias Loeffler.',
        link: 'https://pubmed.ncbi.nlm.nih.gov/11609474/'
      },
      {
        name: 'ACOG Committee Opinion No. 700: Methods for Estimating the Due Date',
        methodType: 'Official Clinical Guideline',
        source: 'American College of Obstetricians and Gynecologists (ACOG). (2017). Committee Opinion No. 700: Methods for Estimating the Due Date. Obstetrics & Gynecology, 129(5), e150-e154.',
        link: 'https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2017/05/methods-for-estimating-the-due-date'
      },
      {
        name: "Parikh's Formula for Irregular Menstrual Cycles",
        methodType: 'Primary Peer-Reviewed Research',
        source: 'Parikh, R. M. (2007). Parikh\'s formula to minimize errors in calculating expected date of delivery. Medical Hypotheses, 68(4), 928.',
        link: 'https://doi.org/10.1016/j.mehy.2006.09.027'
      }
    ]
  }
];

const ScientificReferences = () => {
  return (
    <>
      <Seo
        title="Scientific & Mathematical References - CalcZoon"
        description="A comprehensive, transparent list of the peer-reviewed papers, clinical guidelines, and standard mathematical methods powering CalcZoon calculators."
        canonicalUrl="https://calczoon.com/scientific-references"
      />
      <motion.div
        initial={{ opacity: 1, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto py-12 px-4"
      >
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 mb-6 rounded-full bg-slate-800">
              <BookOpen className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-primary">Scientific & Mathematical References</h1>
            <p className="text-slate-300 text-lg mt-2">The Methodological Foundation of Our Calculators</p>
          </CardHeader>
          <CardContent className="space-y-8 text-slate-200 leading-relaxed px-4 md:px-8 py-6">
            <p>
              At CalcZoon, we prioritize mathematical accuracy and transparency. Our calculation models are built upon established, peer-reviewed scientific literature, consensus medical guidelines, and classical mathematical and metrology standards. Below is our directory of primary sources and foundational methodologies, clearly categorized by evidence type.
            </p>
            
            <div className="space-y-8">
              {references.map((ref, index) => (
                <div key={index} className="p-6 bg-slate-900/50 border border-slate-700 rounded-lg">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <h2 className="text-2xl font-semibold text-white">{ref.calculator}</h2>
                    <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                      {ref.category}
                    </span>
                  </div>
                  <div className="space-y-5">
                    {ref.formulas.map((formula, fIndex) => (
                      <div key={fIndex} className="border-l-4 border-primary pl-4 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-semibold text-primary">{formula.name}</h3>
                          <span className="text-[11px] uppercase tracking-wider px-2 py-0.5 rounded bg-slate-800/80 text-emerald-400 border border-emerald-500/20 font-medium">
                            {formula.methodType}
                          </span>
                        </div>
                        <p className="text-sm text-slate-300 italic">"{formula.source}"</p>
                        <a
                          href={formula.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-sky-400 hover:text-sky-300 hover:underline inline-flex items-center gap-1"
                        >
                          View Verified Reference &rarr;
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </>
  );
};

export default ScientificReferences;
