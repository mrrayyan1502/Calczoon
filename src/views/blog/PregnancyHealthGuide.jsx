'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Clock, User, Calendar, ArrowLeft, Baby, Heart, ShieldAlert, CheckCircle2, HelpCircle, ArrowRight, AlertTriangle, FileText, Activity, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import RelatedTools from '@/components/calculators/tdee/RelatedTools';

const PregnancyHealthGuide = () => {
    const faqItems = [
        {
            question: "How accurate is Naegele's Rule for estimating a due date?",
            answer: "Naegele's Rule provides a reliable baseline estimate for women with regular 28-day menstrual cycles, placing delivery within two weeks of the 40-week mark for roughly 80% of births. However, only about 4% to 5% of babies arrive on their exact estimated due date, and a first-trimester ultrasound remains the clinical gold standard."
        },
        {
            question: "What is the difference between gestational age and fetal (conception) age?",
            answer: "Gestational age is measured from the first day of your last menstrual period (LMP) and spans 40 weeks (280 days). Fetal or conception age is measured from the actual date of ovulation and fertilization, which typically occurs around day 14, making fetal age roughly two weeks shorter than gestational age."
        },
        {
            question: "How does cycle length affect my estimated due date?",
            answer: "Standard due date formulas assume a 28-day cycle with ovulation on day 14. If your cycle is consistently longer (e.g., 35 days), ovulation occurs around day 21, so you should add 7 days to the standard calculation. If your cycle is shorter (e.g., 24 days), subtract 4 days."
        },
        {
            question: "When does an ultrasound change an estimated due date?",
            answer: "According to ACOG and NICE guidelines, if a first-trimester ultrasound (performed before 14 weeks) differs from the LMP-based due date by more than 5 to 7 days, clinicians typically adjust the official due date to match the ultrasound crown-rump length measurement."
        },
        {
            question: "What are the three trimesters of pregnancy?",
            answer: "The first trimester spans weeks 1 through 12, the second trimester covers weeks 13 through 26, and the third trimester runs from week 27 through week 40 (and beyond until delivery). Full term is clinically defined as 39 weeks 0 days through 40 weeks 6 days."
        }
    ];

    const blogSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://calczoon.com/blog/pregnancy-health-guide"
    },
    "headline": "Pregnancy Due Date & Trimester Milestones: Week-by-Week Guide | CalcZoon",
    "description": "Understand Naegele's rule, cycle-length adjustments, gestational vs. conception age, trimester milestones, and clinical ultrasound dating standards.",
    "image": "https://calczoon.com/calczoon-logo-full.png",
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
    "datePublished": "2023-10-31",
    "dateModified": "2026-12-17"
  };

  return (
        <>
            <Seo
                title="Pregnancy Due Date & Trimester Milestones: Week-by-Week Guide | CalcZoon"
                description="Understand Naegele's rule, cycle-length adjustments, gestational vs. conception age, trimester milestones, and clinical ultrasound dating standards."
                canonicalUrl="/blog/pregnancy-health-guide"
                schema={blogSchema}
                faqSchema={faqItems}
            />
            <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <Link to="/blog" className="inline-flex items-center text-primary hover:text-primary/80 mb-8 transition-colors">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to all articles
                </Link>

                <article>
                    <header className="mb-10">
                        <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
                            Pregnancy Due Date, Trimester Milestones &amp; Fetal Development: The Clinical Guide
                        </h1>
                        
                        <div className="flex flex-wrap items-center gap-6 text-slate-400 text-sm mb-8">
                            <div className="flex items-center">
                                <User className="h-4 w-4 mr-2 text-primary" />
                                <span>Muhammad Qureshi</span>
                            </div>
                            <div className="flex items-center">
                                <Calendar className="h-4 w-4 mr-2 text-primary" />
                                <span>Updated Late 2026</span>
                            </div>
                            <div className="flex items-center">
                                <Clock className="h-4 w-4 mr-2 text-primary" />
                                <span>8 min read</span>
                            </div>
                        </div>

                        <div className="relative rounded-2xl overflow-hidden mb-12 shadow-2xl">
                            <img 
                                src="https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=1200&q=80" 
                                alt="Maternal health, prenatal care, and gestational milestone tracking" 
                                width={1200}
                                height={630}
                                className="w-full h-64 md:h-96 object-cover"
                            />
                        </div>
                    </header>

                    <div className="prose prose-invert prose-lg max-w-none prose-headings:text-white prose-a:text-primary hover:prose-a:text-primary/80">
                        <p className="text-xl text-slate-300 leading-relaxed mb-8 border-l-4 border-primary pl-6">
                            Determining an accurate Estimated Due Date (EDD) is one of the foundational steps of prenatal care. Accurate gestational dating coordinates the timing of critical genetic screenings, tracks fetal growth trajectories, guides scheduled clinical visits, and ensures medical interventions are applied safely.
                        </p>

                        <h2 className="text-2xl font-bold text-white mt-12 mb-6">1. How Due Dates Are Calculated: Naegele&rsquo;s Rule</h2>
                        <p className="text-slate-300 leading-relaxed mb-4">
                            Formulated in the 19th century by German obstetrician Franz Karl Naegele, standard obstetrical dating assumes that a human pregnancy lasts an average of <strong>280 days (40 completed gestational weeks)</strong>, counting from the first day of the last normal menstrual period (LMP).
                        </p>

                        <div className="bg-slate-900/60 p-6 rounded-xl border border-slate-800 my-6">
                            <h3 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Standard Naegele&rsquo;s Rule Formula</h3>
                            <div className="p-4 bg-slate-950/80 rounded-lg border border-slate-800 text-center font-mono text-base md:text-lg text-emerald-400">
                                Estimated Due Date (EDD) = First Day of LMP + 1 Year &minus; 3 Months + 7 Days
                            </div>
                            <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                                <strong>Biological Assumptions:</strong> Naegele&rsquo;s rule assumes a regular 28-day menstrual cycle where ovulation and fertilization occur precisely on Day 14. In this model, biological fetal life spans 266 days (38 post-conceptional weeks), preceded by 14 pre-ovulatory days.
                            </p>
                        </div>

                        <p className="text-slate-300 leading-relaxed mb-6">
                            <strong>Cycle-Length Adjustments (Parikh&rsquo;s Formula):</strong> In reality, menstrual cycle length varies widely. In women with regular cycles longer or shorter than 28 days, the luteal phase (post-ovulation) remains relatively fixed at approximately 14 days, while the pre-ovulatory follicular phase varies. If a woman has a 32-day cycle, ovulation occurs around Day 18 (4 days later than average). Applying an unadjusted 28-day formula would project an artificially early due date, risking inappropriate post-term induction.
                        </p>

                        <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 my-4 text-xs font-mono text-center">
                            <span className="text-slate-400 block mb-1">Adjusted LMP Due Date Formula</span>
                            <span className="text-cyan-400 font-bold text-sm md:text-base">EDD = LMP + 280 Days + (Cycle Length &minus; 28 Days)</span>
                        </div>

                        <h2 className="text-2xl font-bold text-white mt-12 mb-6">2. Gestational Age vs. Conception Age</h2>
                        <p className="text-slate-300 leading-relaxed mb-4">
                            A frequent source of confusion for expectant parents is the difference between <em>gestational age</em> and <em>conception (fetal) age</em>:
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
                            <div className="p-5 bg-slate-900/60 border border-slate-800 rounded-xl">
                                <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2">
                                    <Calendar className="h-5 w-5 text-emerald-400" /> Gestational Age (Clinical Standard)
                                </h3>
                                <p className="text-xs text-slate-300 leading-relaxed mb-3">
                                    Measured in completed weeks and days starting from the first day of the last menstrual period (LMP).
                                </p>
                                <p className="text-xs text-slate-400 leading-relaxed">
                                    Used universally by obstetricians, midwives, ultrasound technicians, and laboratory assays because the onset of menses is an observable physical event, whereas the exact hour of conception is rarely known.
                                </p>
                            </div>

                            <div className="p-5 bg-slate-900/60 border border-slate-800 rounded-xl">
                                <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2">
                                    <Baby className="h-5 w-5 text-sky-400" /> Conception / Embryonic Age
                                </h3>
                                <p className="text-xs text-slate-300 leading-relaxed mb-3">
                                    Measures the actual biological age of the embryo from the moment sperm fertilizes the ovum.
                                </p>
                                <p className="text-xs text-slate-400 leading-relaxed">
                                    Conception age is approximately <strong>two weeks younger</strong> than gestational age. At &ldquo;4 weeks pregnant&rdquo; by clinical gestational dating, the developing blastocyst has been growing for only approximately 14 days.
                                </p>
                            </div>
                        </div>

                        <h2 className="text-2xl font-bold text-white mt-12 mb-6">3. Conception Date &amp; IVF Embryo Transfer Dating</h2>
                        <p className="text-slate-300 leading-relaxed mb-4">
                            When conception timing is known with clinical certainty&mdash;such as through basal body temperature tracking, luteinizing hormone (LH) ovulation kits, or In Vitro Fertilization (IVF)&mdash;dating does not rely on menstrual period recall:
                        </p>
                        <ul className="list-disc list-inside text-slate-300 space-y-2 mb-4 text-sm leading-relaxed">
                            <li><strong>Known Conception / Ovulation Date:</strong> Add <strong>266 days (38 weeks)</strong> directly to the documented conception date.</li>
                            <li><strong>IVF Day-3 Embryo Transfer:</strong> Add <strong>263 days</strong> to the embryo transfer date (266 days minus 3 days of embryonic cultivation).</li>
                            <li><strong>IVF Day-5 Blastocyst Transfer:</strong> Add <strong>261 days</strong> to the blastocyst transfer date (266 days minus 5 days of blastocyst cultivation).</li>
                        </ul>

                        <h2 className="text-2xl font-bold text-white mt-12 mb-6">4. Transparent Worked Numerical Examples</h2>
                        <p className="text-slate-300 leading-relaxed mb-4">
                            The following real-world case studies illustrate the exact calculations performed by our <Link to="/health/pregnancy-due-date-calculator" className="text-primary underline hover:text-primary/80 font-medium">Pregnancy Due Date Calculator</Link>:
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
                            <div className="bg-slate-900/70 p-6 rounded-xl border border-slate-800 space-y-3 text-sm">
                                <h3 className="font-bold text-emerald-400 text-base">Example 1: Natural Conception with a 32-Day Cycle</h3>
                                <ul className="text-xs space-y-2 text-slate-300 font-mono">
                                    <li><strong>First Day of LMP:</strong> April 10, 2026</li>
                                    <li><strong>Cycle Duration:</strong> 32 days (+4 days vs. baseline 28)</li>
                                    <li><strong>Standard 280-Day Date:</strong> January 15, 2027</li>
                                    <li><strong>Cycle Adjustment:</strong> +4 days (ovulation on Day 18)</li>
                                    <li className="text-emerald-400 font-bold pt-1 border-t border-slate-800 text-sm">
                                        Calculated Due Date: January 19, 2027
                                    </li>
                                </ul>
                                <p className="text-xs text-slate-400 leading-relaxed">
                                    Accounting for the 4-day later ovulation accurately sets the timeline, preventing unnecessary post-date interventions.
                                </p>
                            </div>

                            <div className="bg-slate-900/70 p-6 rounded-xl border border-slate-800 space-y-3 text-sm">
                                <h3 className="font-bold text-sky-400 text-base">Example 2: IVF Day-5 Blastocyst Transfer</h3>
                                <ul className="text-xs space-y-2 text-slate-300 font-mono">
                                    <li><strong>Transfer Date:</strong> June 1, 2026</li>
                                    <li><strong>Embryo Stage:</strong> Day-5 Blastocyst</li>
                                    <li><strong>Calculation:</strong> Transfer Date + 261 days</li>
                                    <li><strong>Theoretical LMP Equivalent:</strong> May 13, 2026</li>
                                    <li className="text-sky-400 font-bold pt-1 border-t border-slate-800 text-sm">
                                        Calculated Due Date: February 17, 2027
                                    </li>
                                </ul>
                                <p className="text-xs text-slate-400 leading-relaxed">
                                    IVF transfer dating provides biological precision that supersedes any menstrual calendar estimation.
                                </p>
                            </div>
                        </div>

                        <h2 className="text-2xl font-bold text-white mt-12 mb-6">5. Trimester Milestones &amp; Routine Clinical Screenings</h2>
                        <p className="text-slate-300 leading-relaxed mb-4">
                            Human gestation is divided into three trimesters. In CalcZoon&rsquo;s clinical engine and consensus obstetrical practice, the trimester boundaries and key developmental markers are organized as follows:
                        </p>

                        <div className="overflow-x-auto border border-slate-800 rounded-xl my-6 shadow-xl">
                            <table className="w-full text-left text-xs sm:text-sm border-collapse bg-slate-950">
                                <thead>
                                    <tr className="bg-slate-900 border-b border-slate-800 text-slate-300">
                                        <th className="p-3 font-semibold">Gestational Week</th>
                                        <th className="p-3 font-semibold">Trimester</th>
                                        <th className="p-3 font-semibold text-emerald-400">Key Anatomical Milestone</th>
                                        <th className="p-3 font-semibold text-sky-400">Routine Clinical Screening</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-800/60 text-slate-300 font-mono">
                                    <tr className="hover:bg-slate-900/50">
                                        <td className="p-3 font-bold text-white">Week 4</td>
                                        <td className="p-3 text-sky-400">1st Trimester</td>
                                        <td className="p-3">Blastocyst implantation; primitive chorionic sac develops</td>
                                        <td className="p-3">Home urine hCG pregnancy test confirmation</td>
                                    </tr>
                                    <tr className="hover:bg-slate-900/50">
                                        <td className="p-3 font-bold text-white">Week 8</td>
                                        <td className="p-3 text-sky-400">1st Trimester</td>
                                        <td className="p-3">Cardiac activity detectable; neural tube fully closed</td>
                                        <td className="p-3">Initial prenatal intake &amp; viability ultrasound</td>
                                    </tr>
                                    <tr className="hover:bg-slate-900/50">
                                        <td className="p-3 font-bold text-white">Week 11&ndash;13</td>
                                        <td className="p-3 text-sky-400">1st Trimester</td>
                                        <td className="p-3">Placental hormone synthesis; limb buds and fingers form</td>
                                        <td className="p-3">Nuchal Translucency (NT) &amp; cell-free DNA (cfDNA) screen</td>
                                    </tr>
                                    <tr className="hover:bg-slate-900/50">
                                        <td className="p-3 font-bold text-white">Week 16&ndash;20</td>
                                        <td className="p-3 text-emerald-400">2nd Trimester</td>
                                        <td className="p-3">Maternal quickening felt; vernix caseosa coats delicate skin</td>
                                        <td className="p-3">Comprehensive Level-II anatomy ultrasound scan (18&ndash;20w)</td>
                                    </tr>
                                    <tr className="hover:bg-slate-900/50">
                                        <td className="p-3 font-bold text-white">Week 24</td>
                                        <td className="p-3 text-emerald-400">2nd Trimester</td>
                                        <td className="p-3">Threshold of extrauterine viability; primitive alveoli develop</td>
                                        <td className="p-3">Assessment of cervical length and preterm labor risk</td>
                                    </tr>
                                    <tr className="hover:bg-slate-900/50">
                                        <td className="p-3 font-bold text-white">Week 24&ndash;28</td>
                                        <td className="p-3 text-emerald-400">2nd Trimester</td>
                                        <td className="p-3">Rapid fetal sensory development; eye opening</td>
                                        <td className="p-3">Oral Glucose Tolerance Test (OGTT) for gestational diabetes</td>
                                    </tr>
                                    <tr className="hover:bg-slate-900/50">
                                        <td className="p-3 font-bold text-white">Week 28</td>
                                        <td className="p-3 text-amber-400">3rd Trimester</td>
                                        <td className="p-3">Rhythmic breathing movements; brain sulci formation</td>
                                        <td className="p-3">Anti-D immunoglobulin (RhoGAM) for Rh-negative mothers</td>
                                    </tr>
                                    <tr className="hover:bg-slate-900/50">
                                        <td className="p-3 font-bold text-white">Week 36</td>
                                        <td className="p-3 text-amber-400">3rd Trimester</td>
                                        <td className="p-3">Pulmonary surfactant adequate; vertex fetal positioning</td>
                                        <td className="p-3">Group B Streptococcus (GBS) rectovaginal screening swab</td>
                                    </tr>
                                    <tr className="hover:bg-slate-900/50">
                                        <td className="p-3 font-bold text-white">Week 39&ndash;40</td>
                                        <td className="p-3 text-emerald-400 font-bold">Full Term</td>
                                        <td className="p-3">Complete neurological, immunological, and organ maturity</td>
                                        <td className="p-3">Cervical evaluation; biophysical profile (BPP) if past due</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <p className="text-xs text-slate-400 mt-2 mb-6">
                            <em>Note:</em> Screening schedules and routine laboratory investigations vary according to national healthcare systems (such as NHS guidelines in the UK or ACOG guidelines in the United States) and individual clinical assessments.
                        </p>

                        <h2 className="text-2xl font-bold text-white mt-12 mb-6">6. Early Ultrasound Dating vs. Menstrual Calculations</h2>
                        <p className="text-slate-300 leading-relaxed mb-4">
                            While Naegele&rsquo;s rule provides an immediate calendar starting point, <strong>first-trimester ultrasound is the clinical gold standard for establishing gestational age</strong>.
                        </p>
                        <p className="text-slate-300 leading-relaxed mb-4">
                            Under the consensus guidelines of the American College of Obstetricians and Gynecologists (ACOG), the American Institute of Ultrasound in Medicine (AIUM), and the Society for Maternal-Fetal Medicine (SMFM) (<em>Committee Opinion No. 700</em>):
                        </p>
                        <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 my-4 space-y-2 text-sm text-slate-300">
                            <p><strong>First-Trimester Crown-Rump Length (CRL):</strong> An ultrasound scan performed up to 13 6/7 weeks measures the length of the embryo from crown to rump, which exhibits minimal biological variation at this stage (accuracy within &plusmn;3 to 5 days).</p>
                            <p><strong>Discrepancy Rule:</strong> If the ultrasound date differs from the LMP date by <strong>more than 5 days</strong> (up to 8 6/7 weeks) or <strong>more than 7 days</strong> (from 9 0/7 to 13 6/7 weeks), the clinical due date is officially changed to match the ultrasound finding.</p>
                            <p><strong>Third-Trimester Scans:</strong> Biometric measurements taken in the third trimester (biparietal diameter, femur length, abdominal circumference) reflect genetic growth potential and carry an error margin of &plusmn;2 to 3 weeks. Late scans are used to assess fetal growth rate and amniotic fluid volume, never to alter an already established due date.</p>
                        </div>

                        <h2 className="text-2xl font-bold text-white mt-12 mb-6">7. Clinical Definitions of Delivery Timing (ACOG Committee Opinion No. 579)</h2>
                        <p className="text-slate-300 leading-relaxed mb-4">
                            The historical concept that any birth between 37 and 42 weeks was equally &ldquo;term&rdquo; was officially revised to reflect significant neonatal outcomes:
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 my-4 text-xs font-mono">
                            <div className="bg-slate-900/80 p-3 rounded-lg border border-rose-800/40">
                                <span className="text-rose-400 font-bold block">Preterm</span>
                                <span className="text-white text-sm">Prior to 37w 0d</span>
                                <span className="text-slate-400 block mt-1">Elevated risk of respiratory and temperature instability.</span>
                            </div>
                            <div className="bg-slate-900/80 p-3 rounded-lg border border-amber-800/40">
                                <span className="text-amber-400 font-bold block">Early Term</span>
                                <span className="text-white text-sm">37w 0d to 38w 6d</span>
                                <span className="text-slate-400 block mt-1">Lower morbidity than preterm, but higher than full term.</span>
                            </div>
                            <div className="bg-slate-900/80 p-3 rounded-lg border border-emerald-800/40">
                                <span className="text-emerald-400 font-bold block">Full Term</span>
                                <span className="text-white text-sm">39w 0d to 40w 6d</span>
                                <span className="text-slate-400 block mt-1">Optimal physiological maturity and neonatal outcomes.</span>
                            </div>
                            <div className="bg-slate-900/80 p-3 rounded-lg border border-sky-800/40">
                                <span className="text-sky-400 font-bold block">Late Term</span>
                                <span className="text-white text-sm">41w 0d to 41w 6d</span>
                                <span className="text-slate-400 block mt-1">Increased surveillance of placental function.</span>
                            </div>
                            <div className="bg-slate-900/80 p-3 rounded-lg border border-purple-800/40">
                                <span className="text-purple-400 font-bold block">Post-Term</span>
                                <span className="text-white text-sm">42w 0d and Beyond</span>
                                <span className="text-slate-400 block mt-1">Induction recommended due to declining placental perfusion.</span>
                            </div>
                            <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800">
                                <span className="text-primary font-bold block">Spontaneous Delivery</span>
                                <span className="text-white text-sm">~4% to 5% on Exact EDD</span>
                                <span className="text-slate-400 block mt-1">90% deliver within &plusmn;2 weeks of projected date.</span>
                            </div>
                        </div>

                        <h2 className="text-2xl font-bold text-white mt-12 mb-6">8. Urgent Symptoms Requiring Immediate Medical Attention</h2>
                        <p className="text-slate-300 leading-relaxed mb-4">
                            While pregnancy brings numerous normal physiological changes (such as mild fatigue, mild nausea, and gentle ligament stretches), certain red-flag symptoms require prompt professional evaluation:
                        </p>

                        <div className="p-5 bg-rose-950/30 border border-rose-800/50 rounded-xl my-6">
                            <div className="flex items-start gap-3">
                                <AlertTriangle className="h-6 w-6 text-rose-400 shrink-0 mt-0.5" />
                                <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
                                    <h3 className="text-base font-bold text-white">Obstetrical Red-Flag Warning Signs</h3>
                                    <p>Contact your maternity assessment unit, midwife, obstetrician, or emergency services immediately if you experience:</p>
                                    <ul className="list-disc list-inside space-y-1 text-slate-300 pl-1">
                                        <li><strong>Vaginal Bleeding:</strong> Any bright red bleeding or significant spotting, with or without pain.</li>
                                        <li><strong>Severe Abdominal or Pelvic Pain:</strong> Sharp, persistent, or one-sided cramping (in early pregnancy, one-sided pain may signal an ectopic pregnancy requiring urgent care).</li>
                                        <li><strong>Preeclampsia Symptoms:</strong> Severe persistent headache that does not respond to fluids, sudden swelling of the face or hands, visual changes (flashes, spots, or blurred vision), or severe upper abdominal pain.</li>
                                        <li><strong>Fluid Leakage:</strong> Any sudden gush or continuous trickling of watery fluid before 37 weeks (possible premature rupture of membranes).</li>
                                        <li><strong>Reduced Fetal Movement:</strong> Any noticeable decrease, alteration, or cessation of fetal movement once regular patterns have been established (typically by 24 to 28 weeks). <em>Do not wait until the next day to report reduced movements.</em></li>
                                        <li><strong>High Fever or Persistent Chills:</strong> Oral temperature exceeding 38&deg;C (100.4&deg;F), painful urination, or foul-smelling discharge.</li>
                                    </ul>
                                    <p className="text-slate-400 italic pt-1">This list is educational and not exhaustive. If you feel unwell or sense that something is wrong, always seek clinical evaluation without hesitation.</p>
                                </div>
                            </div>
                        </div>

                        <h2 className="text-2xl font-bold text-white mt-12 mb-6">9. Evidence-Based Prenatal Nutrition Fundamentals</h2>
                        <p className="text-slate-300 leading-relaxed mb-4">
                            Proper prenatal nutrition supports rapid cellular division and organogenesis:
                        </p>
                        <ul className="list-disc list-inside text-slate-300 space-y-2 mb-6 text-sm leading-relaxed">
                            <li><strong>Folic Acid (400&ndash;800 mcg daily):</strong> The U.S. Centers for Disease Control and Prevention (CDC) and World Health Organization (WHO) recommend starting folic acid supplementation at least 1 month before conception through the first 12 weeks of pregnancy to reduce neural tube defect risk (spina bifida and anencephaly) by up to 70%.</li>
                            <li><strong>Elemental Iron (27 mg daily):</strong> Required to expand maternal red blood cell mass and support fetal and placental vascularization.</li>
                            <li><strong>Calcium (1,000 mg daily) &amp; Vitamin D (600 IU daily):</strong> Supports fetal skeletal ossification and preserves maternal bone density.</li>
                            <li><strong>Avoid High-Dose Vitamin A (Retinoids):</strong> Excess preformed vitamin A exceeding 10,000 IU/day is teratogenic and must be avoided; beta-carotene from vegetables is safe.</li>
                        </ul>

                        <h2 className="text-2xl font-bold text-white mt-12 mb-6">Frequently Asked Questions</h2>
                        <div className="space-y-4 my-6">
                            {faqItems.map((item, idx) => (
                                <div key={idx} className="p-5 bg-slate-900/60 rounded-xl border border-slate-800">
                                    <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2">
                                        <HelpCircle className="h-5 w-5 text-primary shrink-0" /> {item.question}
                                    </h3>
                                    <p className="text-sm text-slate-300 leading-relaxed">{item.answer}</p>
                                </div>
                            ))}
                        </div>

                        <div className="p-6 bg-slate-900/80 rounded-xl border border-primary/30 my-8">
                            <h3 className="text-lg font-bold text-white mb-2">Calculate Your Estimated Due Date &amp; Clinical Milestones</h3>
                            <p className="text-slate-300 text-sm mb-4">
                                Use our interactive calculator to input your LMP date, average cycle length, documented conception date, or IVF embryo transfer stage to generate your personalized timeline:
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Link 
                                    to="/health/pregnancy-due-date-calculator" 
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-slate-950 font-bold hover:bg-primary/90 transition-colors"
                                >
                                    <Baby className="h-4 w-4" /> Open Pregnancy Due Date Calculator
                                </Link>
                                <Link 
                                    to="/health-fitness-calculators" 
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-800 text-slate-200 border border-slate-700 font-medium hover:bg-slate-700 transition-colors"
                                >
                                    Explore Health &amp; Fitness Calculators
                                </Link>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-slate-800 text-xs text-slate-400 space-y-2">
                            <h4 className="font-bold text-white uppercase tracking-wider">Authoritative Clinical Sources:</h4>
                            <ul className="list-disc list-inside space-y-1">
                                <li>American College of Obstetricians and Gynecologists (ACOG). Committee Opinion No. 700: <em>Methods for Estimating the Due Date</em>. Obstetrics &amp; Gynecology, 129(5):e150-e154 (2017, Reaffirmed 2022).</li>
                                <li>American College of Obstetricians and Gynecologists (ACOG). Committee Opinion No. 579: <em>Definition of Term Pregnancy</em>. Obstetrics &amp; Gynecology, 122(5):1139-1140 (2013, Reaffirmed 2022).</li>
                                <li>National Institute for Health and Care Excellence (NICE). <em>Antenatal care for uncomplicated pregnancies</em>. NICE Guideline NG201 (2021, updated 2024).</li>
                                <li>World Health Organization (WHO). <em>WHO recommendations on antenatal care for a positive pregnancy experience</em>. World Health Organization, Geneva (2016).</li>
                                <li>Centers for Disease Control and Prevention (CDC). <em>Recommendations for the Use of Folic Acid to Reduce the Number of Cases of Spina Bifida and Other Neural Tube Defects</em>. MMWR, 41(RR-17):1-7 (1992).</li>
                            </ul>
                        </div>
                    </div>

                    <div className="mt-8 p-4 bg-slate-900/50 rounded-xl border border-slate-800 text-xs text-slate-400 leading-relaxed">
                        <strong>Clinical Medical Disclaimer:</strong> The due dates, gestational timelines, and trimester milestones generated by CalcZoon are intended strictly for educational and informational purposes. An estimated due date calculated via calendar dates does not replace formal clinical dating conducted by a licensed obstetrician or certified nurse-midwife utilizing first-trimester ultrasonography. Every pregnancy is medically unique; always consult your personal healthcare provider regarding clinical symptoms, diagnostic test interpretations, and individualized birth plans.
                    </div>

                    <div className="mt-16 pt-8 border-t border-slate-800">
                        <RelatedTools category="health" />
                    </div>
                
          <section aria-label="Official Reference Sources" className="mt-8 pt-6 border-t border-slate-800 text-xs text-slate-400">
            <p><strong className="text-slate-200">Official Reference Sources:</strong> <a href="https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2017/05/methods-for-estimating-the-due-date" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">ACOG: Methods for Estimating the Due Date</a> &bull; <a href="https://www.nhs.uk/pregnancy/finding-out/due-date-calculator/" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">NHS: Pregnancy Due Date Calculator</a></p>
          </section>

        </article>
            </div>
        </>
    );
};

export default PregnancyHealthGuide;
