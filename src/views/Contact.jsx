'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { MessageSquare, Mail, MapPin, Clock, CheckCircle2, ShieldCheck, HelpCircle, BookOpen } from 'lucide-react';
import Seo from '@/components/Seo';

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: '',
  });

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    const mailSubject = encodeURIComponent(`[CalcZoon ${formData.subject}] from ${formData.name}`);
    const mailBody = encodeURIComponent(
      `Name: ${formData.name}\nReply-To Email: ${formData.email}\nCategory: ${formData.subject}\n\nMessage:\n${formData.message}`
    );
    const mailtoUrl = `mailto:calczy2025@gmail.com?subject=${mailSubject}&body=${mailBody}`;

    if (typeof window !== 'undefined') {
      window.location.href = mailtoUrl;
    }

    setIsSubmitting(false);
    setSubmitted(true);
    toast({
      title: 'Email Client Opened',
      description: 'Your pre-addressed message to calczy2025@gmail.com is ready to send in your email client.',
    });
  };

  return (
    <>
      <Seo
        title="Contact CalcZoon Support & Editorial Research Team"
        description="Get in touch with CalcZoon. Reach our support and editorial team with inquiries, formula questions, calculator suggestions, or feedback. We respond within 24-48 hours."
        canonicalUrl="https://calczoon.com/contact"
      />
      <motion.div
        initial={{ opacity: 1, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-5xl mx-auto py-12 px-4 sm:px-6 lg:px-8 space-y-12"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-4">
            We Are Here To Help
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">Contact CalcZoon</h1>
          <p className="text-lg text-slate-300 mt-4 max-w-2xl mx-auto">
            Have a question about a calculation formula, spotted a bug, or want to request a new US/UK financial, health, or math calculator? Reach out directly to our editorial and engineering team.
          </p>
        </div>

        <div className="grid md:grid-cols-12 gap-8">
          {/* Contact Form -> Pre-populated mailto:calczy2025@gmail.com */}
          <div className="md:col-span-7">
            <Card className="bg-slate-800/50 border-slate-700/80 shadow-xl">
              <CardHeader>
                <CardTitle as="h2" className="flex items-center text-white text-2xl font-bold">
                  <MessageSquare className="mr-3 h-6 w-6 text-primary" /> Send Us a Message
                </CardTitle>
                <CardDescription className="text-slate-300">
                  Fill out the form below to open a pre-formatted email to our editorial &amp; technical support desk. We typically respond within 24 to 48 business hours.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {submitted ? (
                  <div className="p-8 text-center bg-slate-900/60 border border-emerald-500/30 rounded-xl space-y-4">
                    <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">Ready to Send in Your Email Client</h3>
                    <p className="text-slate-300 text-sm leading-relaxed max-w-md mx-auto">
                      We have opened your default email client with your message pre-addressed to{' '}
                      <a href="mailto:calczy2025@gmail.com" className="text-emerald-400 underline font-semibold">
                        calczy2025@gmail.com
                      </a>
                      . If your browser blocked the mail window, please email <strong>calczy2025@gmail.com</strong> directly and we will reply to <strong>{formData.email}</strong> within 24–48 business hours.
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
                      }}
                      className="mt-4 border-slate-700 text-slate-200 hover:text-white"
                    >
                      Compose Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-5">
                    <div>
                      <Label htmlFor="name" className="text-slate-200">Full Name</Label>
                      <Input
                        id="name"
                        placeholder="e.g. Alex Morgan"
                        className="bg-slate-900 border-slate-700 text-white mt-1.5 focus:border-primary"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                      />
                    </div>

                    <div>
                      <Label htmlFor="email" className="text-slate-200">Email Address (for our reply)</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="alex.morgan@example.com"
                        className="bg-slate-900 border-slate-700 text-white mt-1.5 focus:border-primary"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                      />
                    </div>

                    <div>
                      <Label htmlFor="subject" className="text-slate-200">Inquiry Category</Label>
                      <select
                        id="subject"
                        className="w-full h-10 px-3 rounded-md bg-slate-900 border border-slate-700 text-slate-200 mt-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                        value={formData.subject}
                        onChange={handleInputChange}
                      >
                        <option value="General Inquiry">General Question / Inquiry</option>
                        <option value="Calculator Feedback">Calculator Formula Question / Feedback</option>
                        <option value="Bug Report">Technical Bug Report / Error</option>
                        <option value="Tool Suggestion">Request a New Calculator</option>
                        <option value="Editorial & Advertising">Editorial / Academic / Business Matter</option>
                      </select>
                    </div>

                    <div>
                      <Label htmlFor="message" className="text-slate-200">Your Message</Label>
                      <Textarea
                        id="message"
                        placeholder="Please describe your question, formula observation, or bug report in detail..."
                        className="bg-slate-900 border-slate-700 text-white min-h-[140px] mt-1.5 focus:border-primary"
                        required
                        value={formData.message}
                        onChange={handleInputChange}
                      />
                    </div>

                    <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-slate-950 font-bold py-3" disabled={isSubmitting}>
                      {isSubmitting ? 'Opening Email Client...' : 'Compose Email to Support'}
                    </Button>
                    <p className="text-xs text-slate-400 text-center">
                      Submitting opens your email client pre-addressed to <a href="mailto:calczy2025@gmail.com" className="text-emerald-400 hover:underline">calczy2025@gmail.com</a>. We do not store form inputs on external servers.
                    </p>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Direct Contact Details */}
          <div className="md:col-span-5 space-y-6">
            <Card className="bg-slate-800/50 border-slate-700/80 shadow-xl">
              <CardHeader>
                <CardTitle as="h2" className="text-white text-xl font-bold">Official Contact Information</CardTitle>
                <CardDescription className="text-slate-300">
                  Direct channels to reach our UK/US editorial and engineering team.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400 shrink-0">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Direct Email Contact</h3>
                    <div className="mt-1 space-y-1 text-sm">
                      <p className="text-slate-300">
                        Official Contact &amp; Support:{' '}
                        <a href="mailto:calczy2025@gmail.com" className="text-primary hover:underline font-medium">calczy2025@gmail.com</a>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-sky-500/10 rounded-xl text-sky-400 shrink-0">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Response Turnaround</h3>
                    <p className="text-slate-300 text-sm mt-1">
                      Monday through Friday, 9:00 AM – 5:00 PM UTC.<br />
                      Average response time: <strong>Within 24 to 48 hours</strong>.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-purple-500/10 rounded-xl text-purple-400 shrink-0">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Platform &amp; Location</h3>
                    <div className="text-slate-300 text-sm mt-1 leading-relaxed space-y-0.5">
                      <p><strong>Platform:</strong> CalcZoon (Independent Web Utilities Portal)</p>
                      <p><strong>Location:</strong> United Kingdom</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-700/60">
                  <div className="flex items-center gap-2 text-slate-300 text-xs">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Your inquiries are handled with strict privacy in accordance with UK GDPR, EU GDPR, and US privacy standards.</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-xl">
              <h2 className="text-white font-semibold flex items-center gap-2 mb-2 text-base">
                <HelpCircle className="w-4 h-4 text-primary" /> Looking for Formula Explanations?
              </h2>
              <p className="text-slate-300 text-xs leading-relaxed">
                Before sending a formula inquiry, check the individual calculator page or our{' '}
                <Link to="/scientific-references" className="text-emerald-400 hover:underline">
                  Scientific References
                </Link>{' '}
                library. Each tool documents its exact mathematical equation, variable legend, and worked numerical examples.
              </p>
            </div>
          </div>
        </div>

        {/* Editorial & Technical Support Guidelines (Expands /contact to 600+ words) */}
        <section className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 md:p-10 space-y-8 text-slate-300">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-emerald-400" />
              Editorial Support, Formula Audits &amp; Error Reporting Guidelines
            </h2>
            <p className="text-sm md:text-base leading-relaxed">
              CalcZoon maintains a rigorous commitment to mathematical precision, clinical accuracy, and consumer transparency for our readers across the United States and the United Kingdom. Whether you are a homeowner auditing a 30-year mortgage amortization schedule, a university student checking a Bessel-corrected standard deviation calculation, or a fitness coach comparing Mifflin-St Jeor and Katch-McArdle resting energy outputs, we welcome detailed feedback from our community.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-slate-800/40 border border-slate-700/60 rounded-xl p-5 space-y-2">
              <h3 className="text-lg font-bold text-white">1. Reporting a Formula or Rounding Bug</h3>
              <p className="text-sm leading-relaxed">
                To help our engineering team reproduce an edge case quickly, please include the exact calculator URL (for example, <code className="text-emerald-300">/financial/mortgage-calculator</code>), every numerical input and unit toggle you selected, the result displayed on screen, and the textbook or banking figure you are comparing against. Confirmed bugs are patched with automated regression tests within 48 business hours.
              </p>
            </div>

            <div className="bg-slate-800/40 border border-slate-700/60 rounded-xl p-5 space-y-2">
              <h3 className="text-lg font-bold text-white">2. Requesting New US or UK Calculators</h3>
              <p className="text-sm leading-relaxed">
                We prioritize new calculator requests that address everyday financial, clinical, or STEM problems with transparent, peer-reviewed equations. When suggesting a new tool, tell us which region (US Customary, UK Imperial, or Metric), regulatory framework (such as IRS, HMRC, ACOG, or NIST), and specific output variables would make the calculator most useful in your workflow.
              </p>
            </div>

            <div className="bg-slate-800/40 border border-slate-700/60 rounded-xl p-5 space-y-2">
              <h3 className="text-lg font-bold text-white">3. Academic, Press &amp; Privacy Inquiries</h3>
              <p className="text-sm leading-relaxed">
                Educators, journalists, and institutional researchers may contact us for citation verification or educational resource integration. For data privacy questions or UK GDPR / US CCPA requests, please review our{' '}
                <Link to="/privacy" className="text-emerald-400 hover:underline font-medium">
                  Privacy Policy
                </Link>{' '}
                or{' '}
                <Link to="/about" className="text-emerald-400 hover:underline font-medium">
                  About &amp; Verification Process
                </Link>{' '}
                before writing.
              </p>
            </div>
          </div>
        </section>
      </motion.div>
    </>
  );
};

export default Contact;
