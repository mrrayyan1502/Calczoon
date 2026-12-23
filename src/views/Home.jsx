'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import {
  Calculator,
  BarChart2,
  DollarSign,
  Dumbbell,
  Globe,
  Tag,
  HeartPulse,
  Percent,
  Scale,
  TrendingUp,
  Target,
  Search,
  X,
  ArrowRight
} from 'lucide-react';
import Seo from '@/components/Seo';
import NewsletterCTA from '@/components/NewsletterCTA';
import Faq from '@/components/Faq';
import AboutSection from '@/components/AboutSection';
import AccuracyStandardsSection from '@/components/AccuracyStandardsSection';

const searchableCalculators = [
  { name: 'Mortgage Calculator', category: 'Financial', path: '/financial/mortgage-calculator', description: 'Estimate monthly home payments, principal, interest, and taxes.', keywords: 'mortgage home loan payment property amortization' },
  { name: 'Loan EMI Calculator', category: 'Financial', path: '/financial/loan-calculator', description: 'Calculate monthly loan EMI payments and total borrowing costs.', keywords: 'loan emi personal car auto borrowing schedule interest' },
  { name: 'Compound Interest Calculator', category: 'Financial', path: '/financial/compound-interest-calculator', description: 'Project long-term compound growth on savings and investments.', keywords: 'compound interest savings wealth investment growth multiplier' },
  { name: 'Currency Converter', category: 'Financial', path: '/financial/currency-converter', description: 'Daily ECB reference exchange rates for USD, GBP, EUR, CAD, AUD, and major currencies.', keywords: 'currency forex exchange rate usd gbp eur cad aud money' },
  { name: 'Savings Goal Calculator', category: 'Financial', path: '/financial/savings-calculator', description: 'Plan monthly contributions needed to reach your savings target.', keywords: 'savings goal emergency fund target nest egg deposit' },
  { name: 'Retirement Savings Calculator', category: 'Financial', path: '/financial/retirement-calculator', description: 'Forecast retirement nest egg, 401(k)/ISA growth, and safe withdrawal rates.', keywords: 'retirement pension 401k roth ira isa sipp nest egg safe withdrawal' },
  { name: 'DCA & SIP Investment Calculator', category: 'Financial', path: '/financial/sip-calculator', description: 'Calculate index fund returns on systematic monthly Dollar-Cost or Pound-Cost Averaging plans.', keywords: 'dca dollar cost averaging pound cost averaging sip index fund monthly compounding return' },
  { name: 'BMI Calculator', category: 'Health & Fitness', path: '/health/bmi-calculator', description: 'Check Body Mass Index and WHO adult weight classifications.', keywords: 'bmi body mass index weight height health normal obese' },
  { name: 'TDEE & BMR Calculator', category: 'Health & Fitness', path: '/health/tdee-calculator', description: 'Calculate daily maintenance calories based on activity level.', keywords: 'tdee bmr maintenance calories daily energy expenditure' },
  { name: 'Macro Calculator', category: 'Health & Fitness', path: '/health/macro-calculator', description: 'Calculate daily protein, carbohydrate, and fat targets.', keywords: 'macro macronutrients protein carbs fat diet cutting bulking' },
  { name: 'Body Fat Calculator', category: 'Health & Fitness', path: '/health/body-fat-calculator', description: 'Estimate body fat percentage using U.S. Navy circumference method.', keywords: 'body fat percentage navy method lean mass circumference' },
  { name: 'Calories Burned Calculator', category: 'Health & Fitness', path: '/health/calories-burned-calculator', description: 'Estimate calories burned across running, cycling, and workouts.', keywords: 'calories burned exercise workout running gym walking' },
  { name: 'Water Intake Calculator', category: 'Health & Fitness', path: '/health/water-intake-calculator', description: 'Determine optimal daily fluid intake based on weight and activity.', keywords: 'water hydration daily intake fluid drink ounces liters' },
  { name: 'Pregnancy Due Date Calculator', category: 'Health & Fitness', path: '/health/pregnancy-due-date-calculator', description: 'Estimate baby due date by LMP, cycle length, conception date, or IVF transfer.', keywords: 'pregnancy due date calculator baby gestational age lmp ivf trimester' },
  { name: 'Percentage Calculator', category: 'Math & Science', path: '/math/percentage-calculator', description: 'Calculate percentage increase, decrease, discounts, and proportions.', keywords: 'percentage percent discount ratio increase change fraction' },
  { name: 'Fraction Calculator', category: 'Math & Science', path: '/math/fraction-calculator', description: 'Add, subtract, multiply, and divide fractions with step-by-step proofs.', keywords: 'fraction arithmetic denominator numerator mixed simplify' },
  { name: 'Scientific Calculator', category: 'Math & Science', path: '/math/scientific-calculator', description: 'Online scientific math with trig functions, logs, and powers.', keywords: 'scientific trig sin cos tan log sqrt math powers' },
  { name: 'Triangle Calculator', category: 'Math & Science', path: '/math/triangle-calculator', description: 'Solve sides, angles, area, and perimeter of any triangle.', keywords: 'triangle area heron pythagorean angles sides perimeter' },
  { name: 'Statistics Calculator', category: 'Math & Science', path: '/math/statistics-calculator', description: 'Compute mean, median, mode, variance, and standard deviation.', keywords: 'statistics mean median mode standard deviation variance' },
  { name: 'Age Calculator', category: 'Lifestyle', path: '/lifestyle/age-calculator', description: 'Find your exact age in years, months, days, and total hours.', keywords: 'age birthday exact birth date years months days' },
  { name: 'Discount Calculator', category: 'Lifestyle', path: '/lifestyle/discount-calculator', description: 'Calculate percentage-off savings, sales tax, and final prices.', keywords: 'discount sale savings coupon clearance price off' },
  { name: 'Tip & Bill Split Calculator', category: 'Lifestyle', path: '/lifestyle/tip-calculator', description: 'Calculate gratuity and split restaurant checks equally among friends.', keywords: 'tip bill split gratuity restaurant service dining' },
  { name: 'Date Duration Calculator', category: 'Lifestyle', path: '/lifestyle/date-calculator', description: 'Calculate calendar duration and business days between dates.', keywords: 'date days between duration calendar business days' },
  { name: 'Unit Converter', category: 'Lifestyle', path: '/lifestyle/unit-converter', description: 'Convert metric and imperial length, weight, volume, and temperature.', keywords: 'unit converter measurement metric imperial length weight' },
  { name: 'Fuel Cost Calculator', category: 'Lifestyle', path: '/lifestyle/fuel-cost-calculator', description: 'Estimate road trip gas costs, fuel mileage, and cost per person.', keywords: 'fuel cost gas petrol road trip mpg mileage distance' }
];

const tools = [
  {
    icon: <DollarSign className="w-8 h-8 text-emerald-400" />,
    name: 'Mortgage Calculator',
    description: 'Estimate your monthly home payments, principal, and interest.',
    path: '/financial/mortgage-calculator',
    category: "Financial"
  },
  {
    icon: <Globe className="w-8 h-8 text-blue-400" />,
    name: 'Currency Converter',
    description: 'Convert major currencies using daily ECB reference rates.',
    path: '/financial/currency-converter',
    category: "Financial"
  },
  {
    icon: <BarChart2 className="w-8 h-8 text-blue-400" />,
    name: 'Statistics Calculator',
    description: 'Calculate mean, median, mode, variance, and standard deviation instantly.',
    path: '/math/statistics-calculator',
    category: "Math & Science"
  },
  {
    icon: <Calculator className="w-8 h-8 text-indigo-400" />,
    name: 'Scientific Calculator',
    description: 'Perform advanced calculations with trigonometry, logs, and exponentials.',
    path: '/math/scientific-calculator',
    category: "Math & Science"
  },
  {
    icon: <TrendingUp className="w-8 h-8 text-emerald-400" />,
    name: 'DCA & SIP Calculator',
    description: 'Estimate your future wealth and index fund returns via monthly Dollar-Cost or Pound-Cost Averaging.',
    path: '/financial/sip-calculator',
    category: "Financial"
  },
  {
    icon: <Target className="w-8 h-8 text-amber-400" />,
    name: 'Macro Calculator',
    description: 'Calculate daily protein, carbohydrate, and fat targets tailored to your fitness goals.',
    path: '/health/macro-calculator',
    category: "Health & Fitness"
  },
  {
    icon: <Globe className="w-8 h-8 text-yellow-400" />,
    name: 'Date Calculator',
    description: 'Calculate the exact days between two dates.',
    path: '/lifestyle/date-calculator',
    category: "Lifestyle"
  },
  {
    icon: <DollarSign className="w-8 h-8 text-emerald-400" />,
    name: 'Tip Calculator',
    description: 'Quickly calculate tips and split restaurant bills.',
    path: '/lifestyle/tip-calculator',
    category: "Lifestyle"
  },
  {
    icon: <DollarSign className="w-8 h-8 text-green-400" />,
    name: 'Loan Calculator',
    description: 'Estimate monthly payments, interest rates, and total amortization details.',
    path: '/financial/loan-calculator',
    category: "Financial"
  },
  {
    icon: <Dumbbell className="w-8 h-8 text-yellow-400" />,
    name: 'TDEE Calculator',
    description: 'Determine your daily calorie needs based on your physical activity levels.',
    path: '/health/tdee-calculator',
    category: "Health & Fitness"
  },
  {
    icon: <HeartPulse className="w-8 h-8 text-rose-400" />,
    name: 'BMI Calculator',
    description: 'Check your Body Mass Index quickly to see if your weight is in a healthy range.',
    path: '/health/bmi-calculator',
    category: "Health & Fitness"
  },
  {
    icon: <HeartPulse className="w-8 h-8 text-pink-400" />,
    name: 'Pregnancy Due Date Calculator',
    description: 'Estimate your baby due date and gestational milestones by LMP, cycle length, or IVF transfer.',
    path: '/health/pregnancy-due-date-calculator',
    category: "Health & Fitness"
  },
  {
    icon: <Tag className="w-8 h-8 text-pink-400" />,
    name: 'Discount Calculator',
    description: 'Find final sales price, tax amounts, and stackable savings instantly.',
    path: '/lifestyle/discount-calculator',
    category: "Lifestyle & Everyday"
  },
  {
    icon: <Scale className="w-8 h-8 text-sky-400" />,
    name: 'Unit Converter',
    description: 'Convert length, weight, volume, and temperature between metric and imperial systems.',
    path: '/lifestyle/unit-converter',
    category: "Lifestyle & Everyday"
  },
  {
    icon: <TrendingUp className="w-8 h-8 text-emerald-400" />,
    name: 'Compound Interest Calculator',
    description: 'Project long-term compound growth and future value on investments and regular savings.',
    path: '/financial/compound-interest-calculator',
    category: "Financial"
  },
  {
    icon: <Percent className="w-8 h-8 text-indigo-400" />,
    name: 'Percentage Calculator',
    description: 'Solve any percentage problem: discounts, sales tax, percentage increase, and ratios.',
    path: '/math/percentage-calculator',
    category: "Math & Science"
  }
];

const categories = ["All", "Financial", "Health & Fitness", "Math & Science", "Lifestyle & Everyday"];

const faqs = [
  {
    question: "What is CalcZoon?",
    answer: "CalcZoon is a comprehensive online platform offering a wide variety of free, user-friendly calculators for health, finance, mathematics, and everyday life. Our goal is to provide accurate and instant calculations to help you make informed decisions."
  },
  {
    question: "Are the calculators free to use?",
    answer: "Yes, all calculators on CalcZoon are completely free to use. There are no hidden charges, subscription fees, or registrations required."
  },
  {
    question: "How accurate are the results?",
    answer: "Our calculators use standard, widely used formulas and show the method behind each result. However, they are intended for informational and educational purposes only and should not replace professional medical or financial advice."
  },
  {
    question: "Can I save my calculation results?",
    answer: "Yes! Your recent calculations are automatically saved to your browser's local storage for your convenience. You can access them on the 'History' page. This data is stored only on your device and is not sent to our servers."
  },
  {
    question: "Is CalcZoon mobile-friendly?",
    answer: "Absolutely. Our website is fully responsive and optimized for all devices, including smartphones, tablets, and desktop computers, ensuring a seamless experience wherever you are."
  }
];

const Home = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchContainerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const searchResults = searchQuery.trim() === ""
    ? []
    : searchableCalculators.filter((calc) => {
        const q = searchQuery.toLowerCase().trim();
        return (
          calc.name.toLowerCase().includes(q) ||
          calc.category.toLowerCase().includes(q) ||
          calc.keywords.toLowerCase().includes(q)
        );
      });

  const filteredTools = activeCategory === "All" 
    ? tools 
    : tools.filter(t => t.category === activeCategory);

  const containerVariants = {
    hidden: { opacity: 1 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { y: 0, opacity: 1 },
    show: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100, damping: 15 } }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(item => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };

  return (
    <>
      <Seo
        title="CalcZoon | Your Free Online Calculator Hub"
        description="A comprehensive suite of free, easy-to-use online calculators for finance, health, math, and everyday life. Get instant and accurate answers."
        canonicalUrl="https://calczoon.com/"
        schema={faqSchema}
      />

      <div className="space-y-20 sm:space-y-32 relative overflow-hidden">
        {/* Subtle Navy / Blue Background Glow */}
        <div className="absolute top-[-15%] left-1/2 -translate-x-1/2 w-[42rem] h-[22rem] rounded-full bg-blue-600/10 blur-[140px] pointer-events-none"></div>

        {/* Hero Section */}
        <section className="text-center pt-2 pb-8 sm:pb-12 relative max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-semibold tracking-wide mb-5"
          >
            <Calculator className="w-3.5 h-3.5 text-blue-400" /> Free &amp; Practical Online Calculators
          </motion.div>
          
          <motion.h1
            className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.15] mb-5"
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Smarter Calculations.<br className="hidden sm:inline" />{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-blue-200">
              Clearer Decisions.
            </span>
          </motion.h1>

          <motion.p
            className="max-w-2xl mx-auto text-base sm:text-lg text-slate-300 leading-relaxed font-normal"
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            CalcZoon provides fast, practical online calculators across finance, health, fitness, and everyday mathematics. Built using established mathematical formulas and published scientific references — free and accessible without signups.
          </motion.p>
          
          {/* Prominent Functional Search Bar */}
          <motion.div
            ref={searchContainerRef}
            className="mt-8 max-w-2xl mx-auto relative z-30"
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="relative flex items-center bg-slate-900/90 backdrop-blur-md border border-slate-700/80 rounded-2xl shadow-xl shadow-slate-950/40 hover:border-slate-600 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all">
              <Search className="w-5 h-5 text-slate-400 ml-4 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                placeholder="Search calculators (e.g. Mortgage, BMI, Compound Interest, Percentage)..."
                className="w-full bg-transparent px-3.5 py-3.5 sm:py-4 text-sm sm:text-base text-white placeholder-slate-400 focus:outline-none"
                aria-label="Search all calculators"
                role="combobox"
                aria-expanded={isSearchFocused && searchQuery.trim().length > 0}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="p-2 mr-2 text-slate-400 hover:text-white rounded-lg transition-colors"
                  aria-label="Clear search query"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Floating Search Results Dropdown */}
            {isSearchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-slate-900/95 backdrop-blur-xl border border-slate-700 rounded-2xl shadow-2xl overflow-hidden max-h-80 overflow-y-auto z-40 text-left">
                {searchResults.length > 0 ? (
                  <div className="p-2 space-y-1">
                    <div className="px-3 py-1.5 text-[11px] font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-800">
                      {searchResults.length} {searchResults.length === 1 ? 'Calculator' : 'Calculators'} Found
                    </div>
                    {searchResults.map((calc) => (
                      <Link
                        key={calc.path}
                        to={calc.path}
                        onClick={() => {
                          setIsSearchFocused(false);
                          setSearchQuery('');
                        }}
                        className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-800/90 transition-colors group"
                      >
                        <div className="pr-3">
                          <div className="flex items-center gap-2 mb-0.5">
                            <span className="font-semibold text-white group-hover:text-blue-400 transition-colors text-sm sm:text-base">
                              {calc.name}
                            </span>
                            <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300">
                              {calc.category}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 line-clamp-1">{calc.description}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-400 group-hover:translate-x-1 transition-all shrink-0" />
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="p-6 text-center text-slate-400 text-sm">
                    <p className="font-medium text-slate-300">No calculators found matching "{searchQuery}"</p>
                    <p className="text-xs text-slate-400 mt-1">
                      Try searching for Mortgage, BMI, Percentage, Loan, or Compound Interest.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Popular Quick-Access Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-xs">
              <span className="text-slate-400 font-medium">Popular:</span>
              <Link to="/financial/mortgage-calculator" className="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-blue-500/20 border border-slate-700/60 hover:border-blue-500/40 text-slate-300 hover:text-white transition-colors">Mortgage</Link>
              <Link to="/health/bmi-calculator" className="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-blue-500/20 border border-slate-700/60 hover:border-blue-500/40 text-slate-300 hover:text-white transition-colors">BMI</Link>
              <Link to="/financial/compound-interest-calculator" className="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-blue-500/20 border border-slate-700/60 hover:border-blue-500/40 text-slate-300 hover:text-white transition-colors">Compound Interest</Link>
              <Link to="/health/tdee-calculator" className="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-blue-500/20 border border-slate-700/60 hover:border-blue-500/40 text-slate-300 hover:text-white transition-colors">TDEE</Link>
              <Link to="/math/percentage-calculator" className="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-blue-500/20 border border-slate-700/60 hover:border-blue-500/40 text-slate-300 hover:text-white transition-colors">Percentage</Link>
            </div>

            {/* Direct Link to Master Directory */}
            <div className="mt-5">
              <Link
                to="/calculators"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-400 hover:text-blue-400 transition-colors"
              >
                Browse all 25 active calculators <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>
        </section>

        {/* Dynamic Interactive Filter & Tools Grid */}
        <section className="relative">
          <div className="flex flex-col items-center mb-12">
            <h2 className="text-3xl font-bold text-center text-white mb-6">Popular Calculators</h2>
            
            {/* Category Filter Tabs */}
            <div className="flex flex-wrap justify-center gap-2 p-1.5 bg-slate-900/60 border border-slate-800/80 rounded-2xl max-w-3xl">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                    activeCategory === cat
                      ? 'bg-gradient-to-r from-emerald-500 to-sky-500 text-white shadow-lg'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                  }`}
                  aria-label={`Show ${cat} calculators`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            key={activeCategory}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {filteredTools.map((tool) => (
              <motion.div
                key={tool.name}
                variants={cardVariants}
                className="h-full"
              >
                <Link to={tool.path} className="block h-full" aria-label={`Open ${tool.name}`}>
                  <Card className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 hover:bg-slate-900/60 hover:border-emerald-500/40 transition-all duration-300 h-full flex flex-col shadow-lg hover:shadow-[0_10px_30px_rgba(16,185,129,0.05)] rounded-2xl overflow-hidden group">
                    <CardHeader className="p-6">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800/80 group-hover:scale-110 transition-transform duration-300">
                          {tool.icon}
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-sky-400 uppercase tracking-widest">{tool.category}</p>
                          <CardTitle className="text-lg text-white font-bold group-hover:text-emerald-400 transition-colors duration-300">{tool.name}</CardTitle>
                        </div>
                      </div>
                      <CardContent className="p-0">
                        <p className="text-slate-300 text-sm leading-relaxed">{tool.description}</p>
                      </CardContent>
                    </CardHeader>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </section>
        
        {/* Simplified 3-Step Guide */}
        <section className="py-16 bg-slate-900/20 rounded-3xl border border-slate-800/80 backdrop-blur-md relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-sky-500"></div>
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-white">How It Works</h2>
              <p className="mt-4 text-slate-300 font-medium">Get accurate results instantly in 3 simple steps.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl mb-6 text-emerald-400 font-extrabold text-2xl">1</div>
                <h3 className="text-xl font-bold text-white mb-2">Select a Calculator</h3>
                <p className="text-slate-300 text-sm leading-relaxed max-w-xs">Choose from our wide range of custom tools matching your financial, health, or math needs.</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center w-16 h-16 bg-sky-500/10 border border-sky-500/30 rounded-2xl mb-6 text-sky-400 font-extrabold text-2xl">2</div>
                <h3 className="text-xl font-bold text-white mb-2">Enter Your Details</h3>
                <p className="text-slate-300 text-sm leading-relaxed max-w-xs">Input your variables into our clean, validated, and user-friendly entry fields.</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center w-16 h-16 bg-indigo-500/10 border border-indigo-500/30 rounded-2xl mb-6 text-indigo-400 font-extrabold text-2xl">3</div>
                <h3 className="text-xl font-bold text-white mb-2">Get Instant Answers</h3>
                <p className="text-slate-300 text-sm leading-relaxed max-w-xs">Receive clear results with summaries, worked steps, and graphs where relevant.</p>
              </div>
            </div>
          </div>
        </section>

        <AboutSection />
        <AccuracyStandardsSection />
        <NewsletterCTA />
        <Faq items={faqs} />
      </div>
    </>
  );
};

export default Home;
