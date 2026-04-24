'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Clock,
  ArrowUpRight,
} from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';

const contactInfo = [
  {
    icon: Mail,
    title: 'Email Us',
    detail: 'hello@theelitedesign.com',
    subtitle: 'We reply within 24 hours',
  },
  {
    icon: Phone,
    title: 'Call Us',
    detail: '+1 (555) 123-4567',
    subtitle: 'Mon - Fri, 9am - 6pm',
  },
  {
    icon: MapPin,
    title: 'Visit Us',
    detail: '123 Design Street',
    subtitle: 'Creative City, CA 90210',
  },
  {
    icon: Clock,
    title: 'Working Hours',
    detail: 'Monday - Friday',
    subtitle: '9:00 AM - 6:00 PM EST',
  },
];

const serviceOptions = [
  'Brand Identity',
  'Web Design',
  'UI/UX Design',
  'Web Development',
  'Digital Marketing',
  'Photography & Video',
  'Other',
];

const budgetOptions = [
  'Under $2,500',
  '$2,500 - $5,000',
  '$5,000 - $10,000',
  '$10,000 - $25,000',
  '$25,000+',
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    budget: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="page-transition">
      <PageHero
        subtitle="Contact Us"
        title="Let's Start a Conversation"
        highlight="Conversation"
        description="Have a project in mind? We'd love to hear about it. Get in touch and let's create something extraordinary together."
      />

      {/* ===== CONTACT INFO CARDS ===== */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, i) => (
              <Reveal key={info.title} delay={i * 0.1}>
                <div className="bg-secondary border border-white/5 p-6 hover:border-accent/20 transition-all duration-500 card-hover text-center">
                  <div className="w-12 h-12 rounded-full border border-accent/30 flex items-center justify-center mx-auto mb-4">
                    <info.icon className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="font-heading font-bold text-sm uppercase tracking-wider mb-2">
                    {info.title}
                  </h3>
                  <p className="text-white/80 text-sm font-medium">{info.detail}</p>
                  <p className="text-white/30 text-xs mt-1">{info.subtitle}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FORM SECTION ===== */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-5 gap-16">
            {/* Left: Info */}
            <div className="lg:col-span-2">
              <Reveal direction="left">
                <span className="inline-block text-accent text-xs uppercase tracking-[0.3em] font-semibold mb-4 border border-accent/30 px-4 py-1.5">
                  Get in Touch
                </span>
                <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                  Tell Us About Your <span className="gradient-text">Project</span>
                </h2>
                <p className="text-white/50 leading-relaxed mb-8">
                  Fill out the form and our team will get back to you within 24 hours.
                  We&apos;re excited to learn about your vision and discuss how we can
                  bring it to life.
                </p>
              </Reveal>

              <Reveal direction="left" delay={0.2}>
                <div className="space-y-6">
                  <div className="bg-secondary border border-white/5 p-6">
                    <h4 className="font-heading font-bold mb-2 text-accent">
                      Quick Response
                    </h4>
                    <p className="text-white/40 text-sm">
                      We aim to respond to all inquiries within 24 hours during
                      business days.
                    </p>
                  </div>
                  <div className="bg-secondary border border-white/5 p-6">
                    <h4 className="font-heading font-bold mb-2 text-accent">
                      Free Consultation
                    </h4>
                    <p className="text-white/40 text-sm">
                      Every project starts with a free consultation to understand
                      your needs and goals.
                    </p>
                  </div>
                  <div className="bg-secondary border border-white/5 p-6">
                    <h4 className="font-heading font-bold mb-2 text-accent">
                      NDA Available
                    </h4>
                    <p className="text-white/40 text-sm">
                      We respect your privacy. NDAs are available upon request
                      before any discussion.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-3">
              <Reveal direction="right">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-secondary border border-accent/30 p-12 text-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-6">
                      <Send className="w-7 h-7 text-accent" />
                    </div>
                    <h3 className="text-2xl font-heading font-bold mb-4">
                      Message Sent Successfully!
                    </h3>
                    <p className="text-white/50 mb-8">
                      Thank you for reaching out. Our team will review your message
                      and get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: '',
                          email: '',
                          phone: '',
                          company: '',
                          service: '',
                          budget: '',
                          message: '',
                        });
                      }}
                      className="inline-flex items-center gap-2 px-8 py-3 border border-accent text-accent font-semibold uppercase tracking-[0.15em] text-sm hover:bg-accent hover:text-primary transition-all duration-300"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="bg-secondary border border-white/5 p-8 md:p-10"
                  >
                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      {/* Name */}
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-xs uppercase tracking-[0.2em] text-white/40 font-semibold mb-2"
                        >
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full bg-primary/50 border border-white/10 px-4 py-3 text-white text-sm focus:border-accent focus:outline-none transition-colors placeholder:text-white/20"
                          placeholder="John Doe"
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs uppercase tracking-[0.2em] text-white/40 font-semibold mb-2"
                        >
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full bg-primary/50 border border-white/10 px-4 py-3 text-white text-sm focus:border-accent focus:outline-none transition-colors placeholder:text-white/20"
                          placeholder="john@example.com"
                        />
                      </div>

                      {/* Phone */}
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-xs uppercase tracking-[0.2em] text-white/40 font-semibold mb-2"
                        >
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full bg-primary/50 border border-white/10 px-4 py-3 text-white text-sm focus:border-accent focus:outline-none transition-colors placeholder:text-white/20"
                          placeholder="+1 (555) 000-0000"
                        />
                      </div>

                      {/* Company */}
                      <div>
                        <label
                          htmlFor="company"
                          className="block text-xs uppercase tracking-[0.2em] text-white/40 font-semibold mb-2"
                        >
                          Company
                        </label>
                        <input
                          type="text"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className="w-full bg-primary/50 border border-white/10 px-4 py-3 text-white text-sm focus:border-accent focus:outline-none transition-colors placeholder:text-white/20"
                          placeholder="Your Company"
                        />
                      </div>

                      {/* Service */}
                      <div>
                        <label
                          htmlFor="service"
                          className="block text-xs uppercase tracking-[0.2em] text-white/40 font-semibold mb-2"
                        >
                          Service Interested In *
                        </label>
                        <select
                          id="service"
                          name="service"
                          required
                          value={formData.service}
                          onChange={handleChange}
                          className="w-full bg-primary/50 border border-white/10 px-4 py-3 text-white text-sm focus:border-accent focus:outline-none transition-colors appearance-none"
                        >
                          <option value="" disabled>
                            Select a service
                          </option>
                          {serviceOptions.map((opt) => (
                            <option key={opt} value={opt} className="bg-primary">
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Budget */}
                      <div>
                        <label
                          htmlFor="budget"
                          className="block text-xs uppercase tracking-[0.2em] text-white/40 font-semibold mb-2"
                        >
                          Budget Range
                        </label>
                        <select
                          id="budget"
                          name="budget"
                          value={formData.budget}
                          onChange={handleChange}
                          className="w-full bg-primary/50 border border-white/10 px-4 py-3 text-white text-sm focus:border-accent focus:outline-none transition-colors appearance-none"
                        >
                          <option value="" disabled>
                            Select budget range
                          </option>
                          {budgetOptions.map((opt) => (
                            <option key={opt} value={opt} className="bg-primary">
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Message */}
                    <div className="mb-8">
                      <label
                        htmlFor="message"
                        className="block text-xs uppercase tracking-[0.2em] text-white/40 font-semibold mb-2"
                      >
                        Project Details *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full bg-primary/50 border border-white/10 px-4 py-3 text-white text-sm focus:border-accent focus:outline-none transition-colors resize-none placeholder:text-white/20"
                        placeholder="Tell us about your project, goals, and timeline..."
                      />
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-2 px-10 py-4 bg-accent text-primary font-semibold uppercase tracking-[0.15em] text-sm hover:bg-accent-light transition-all duration-300 group disabled:opacity-50 disabled:cursor-not-allowed w-full md:w-auto justify-center"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ===== MAP PLACEHOLDER ===== */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <Reveal>
            <div className="text-center mb-12">
              <span className="inline-block text-accent text-xs uppercase tracking-[0.3em] font-semibold mb-4 border border-accent/30 px-4 py-1.5">
                Our Location
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold">
                Find <span className="gradient-text">Us</span>
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="relative aspect-[16/6] bg-primary/50 border border-white/5 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(201,168,76,0.1)_0%,_transparent_80%)]" />
                {/* Grid pattern */}
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                  }}
                />
              </div>
              <div className="relative text-center">
                <MapPin className="w-12 h-12 text-accent mx-auto mb-4" />
                <p className="text-white/60 font-heading font-bold text-lg">
                  123 Design Street, Creative City, CA 90210
                </p>
                <p className="text-white/30 text-sm mt-2">
                  Replace this with a Google Maps embed for your actual location
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <Reveal>
            <div className="text-center mb-16">
              <span className="inline-block text-accent text-xs uppercase tracking-[0.3em] font-semibold mb-4 border border-accent/30 px-4 py-1.5">
                FAQ
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold">
                Common <span className="gradient-text">Questions</span>
              </h2>
            </div>
          </Reveal>

          <div className="space-y-6">
            {[
              {
                q: 'What is your typical project timeline?',
                a: 'Most projects take 4-12 weeks depending on scope. A simple branding project may take 4-6 weeks, while a full website design and development project typically takes 8-12 weeks.',
              },
              {
                q: 'Do you work with clients internationally?',
                a: 'Absolutely! We work with clients worldwide. Our team is set up for remote collaboration with seamless communication tools and regular check-ins.',
              },
              {
                q: 'What is your design process?',
                a: 'Our process includes Discovery, Strategy, Design, Development, and Launch phases. We keep you involved at every step with regular reviews and feedback sessions.',
              },
              {
                q: 'Do you offer ongoing support after launch?',
                a: 'Yes, we offer various maintenance and support packages to keep your digital assets running smoothly and up to date after launch.',
              },
              {
                q: 'How do we get started?',
                a: "Simply fill out the contact form above or email us directly. We'll schedule a free consultation to discuss your project needs and goals.",
              },
            ].map((faq, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="bg-secondary border border-white/5 p-6 hover:border-accent/10 transition-colors">
                  <h4 className="font-heading font-bold text-lg mb-3">
                    {faq.q}
                  </h4>
                  <p className="text-white/40 text-sm leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
