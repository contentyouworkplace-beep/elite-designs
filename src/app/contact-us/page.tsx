'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';

const contactInfo = [
  {
    icon: Phone,
    label: 'Phone',
    value: '+971 50 324 2380',
    href: 'tel:+971503242380',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'info@theelitedesigns.com',
    href: 'mailto:info@theelitedesigns.com',
  },
  {
    icon: MapPin,
    label: 'Address',
    value: 'SRTIP, Sharjah, UAE',
    href: 'https://maps.app.goo.gl/CurabmLf97usjv3p7',
  },
  {
    icon: Clock,
    label: 'Working Hours',
    value: 'Mon – Sat: 9:00 AM – 6:00 PM',
    href: null,
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Hello, I'm ${form.name}.\n\nEmail: ${form.email}\nPhone: ${form.phone}\n\nMessage:\n${form.message}`
    );
    window.open(`https://api.whatsapp.com/send?phone=971503242380&text=${text}`, '_blank', 'noopener,noreferrer');
    setSent(true);
    setForm({ name: '', email: '', phone: '', message: '' });
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <div className="page-transition">
      <PageHero
        subtitle="Get In Touch"
        title="Contact Us"
        highlight="Contact"
        description="We'd love to hear about your project. Reach out and let's start a conversation about transforming your space."
      />

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16">

            {/* Left — info */}
            <Reveal direction="left">
              <div>
                <span className="text-accent text-xs uppercase tracking-[0.3em] mb-3 block">Reach Us</span>
                <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Let's Create Something Beautiful Together</h2>
                <div className="w-12 h-0.5 bg-accent mb-8" />
                <p className="text-white/60 leading-relaxed mb-10">
                  Whether you have a fully formed vision or just the beginning of an idea, our team is here to guide you through the design journey from concept to completion.
                </p>

                <div className="space-y-6 mb-10">
                  {contactInfo.map((item) => (
                    <div key={item.label} className="flex items-start gap-4 group">
                      <div className="w-11 h-11 bg-accent/10 border border-accent/30 flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:border-accent transition-all duration-300">
                        <item.icon className="w-4 h-4 text-accent group-hover:text-primary transition-colors" />
                      </div>
                      <div>
                        <p className="text-white/40 text-xs uppercase tracking-[0.15em] mb-0.5">{item.label}</p>
                        {item.href ? (
                          <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="text-white hover:text-accent transition-colors font-medium">
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-white font-medium">{item.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3 flex-wrap">
                  <a
                    href="https://wa.link/b4gdqx"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white font-semibold text-xs uppercase tracking-[0.15em] hover:bg-[#1fbb58] transition-all duration-300"
                  >
                    <MessageCircle className="w-4 h-4" /> WhatsApp Us
                  </a>
                  <a
                    href="https://maps.app.goo.gl/CurabmLf97usjv3p7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 border border-accent/50 text-accent text-xs uppercase tracking-[0.15em] hover:border-accent transition-all duration-300"
                  >
                    <MapPin className="w-4 h-4" /> Get Directions
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Right — form */}
            <Reveal direction="right">
              <div className="bg-secondary/50 border border-white/10 p-8 md:p-10">
                <h3 className="text-xl font-heading font-bold mb-2">Send Us a Message</h3>
                <p className="text-white/50 text-sm mb-8">Fill in your details and we'll get back to you via WhatsApp.</p>

                {sent && (
                  <div className="bg-accent/15 border border-accent/30 text-accent px-4 py-3 text-sm mb-6">
                    Message sent via WhatsApp. We'll reply shortly!
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-white/50 text-xs uppercase tracking-[0.15em] mb-2">Your Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/15 text-white px-4 py-3 text-sm focus:outline-none focus:border-accent transition-colors placeholder-white/25"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-white/50 text-xs uppercase tracking-[0.15em] mb-2">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/15 text-white px-4 py-3 text-sm focus:outline-none focus:border-accent transition-colors placeholder-white/25"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-white/50 text-xs uppercase tracking-[0.15em] mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/15 text-white px-4 py-3 text-sm focus:outline-none focus:border-accent transition-colors placeholder-white/25"
                      placeholder="+971 50 000 0000"
                    />
                  </div>
                  <div>
                    <label className="block text-white/50 text-xs uppercase tracking-[0.15em] mb-2">Your Message *</label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/15 text-white px-4 py-3 text-sm focus:outline-none focus:border-accent transition-colors placeholder-white/25 resize-none"
                      placeholder="Tell us about your project…"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent text-primary font-semibold text-xs uppercase tracking-[0.2em] hover:bg-accent-light transition-all duration-300 group"
                  >
                    Send via WhatsApp <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Map embed */}
      <section className="h-[400px] relative">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3605.8!2d55.479!3d25.325!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDE5JzMwLjAiTiA1NcKwMjgnNDQuNCJF!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae"
          className="w-full h-full border-0 grayscale"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="The Elite Designs Location"
        />
        <div className="absolute inset-0 pointer-events-none border-t-2 border-accent/30" />
      </section>
    </div>
  );
}
