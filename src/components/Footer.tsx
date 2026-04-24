'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';

const footerServices = [
  { label: 'Residential Interior Design', href: '/services/residential-interior-design' },
  { label: 'Commercial Interior Design', href: '/services/commercial-interior-design' },
  { label: 'Specialized Interior Design', href: '/services/specialized-interior-design' },
  { label: 'Enhanced Design Solutions', href: '/services/enhanced-design-solutions' },
  { label: 'Tailored Fit-Out Solutions', href: '/services/tailored-fit-out-solutions' },
];

const footerLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact Us', href: '/contact-us' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
];

export default function Footer() {
  return (
    <footer className="bg-[#0d0d0d] border-t border-white/5">
      {/* CTA Band */}
      <div className="bg-accent/10 border-b border-accent/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-14 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-accent text-xs uppercase tracking-[0.3em] mb-2">Ready to Transform Your Space?</p>
            <h2 className="text-3xl md:text-4xl font-heading font-bold">
              Let&apos;s Create Something <span className="gradient-text">Extraordinary</span>
            </h2>
          </div>
          <div className="flex gap-3 shrink-0">
            <a href="https://wa.link/b4gdqx" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-accent text-primary font-semibold text-xs uppercase tracking-[0.15em] hover:bg-accent-light transition-all duration-300 group">
              WhatsApp Us
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            <a href="/contact-us"
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-accent/40 text-accent font-semibold text-xs uppercase tracking-[0.15em] hover:border-accent transition-all duration-300">
              Get a Quote
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <Image
                src="/Elite_Logo1-1.svg"
                alt="The Elite Designs"
                width={160}
                height={52}
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-white/40 text-sm leading-relaxed mb-6">
              Transforming spaces through innovative, sustainable, and functional interior design. Excellence in every detail.
            </p>
            <div className="flex gap-3">
              <a href="https://www.facebook.com/people/Elitedesigns/61559602306373/" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 border border-white/15 flex items-center justify-center hover:border-accent hover:text-accent text-white/50 transition-all duration-300">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="https://www.instagram.com/the_elitedesigns/" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 border border-white/15 flex items-center justify-center hover:border-accent hover:text-accent text-white/50 transition-all duration-300">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="https://wa.link/b4gdqx" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 border border-white/15 flex items-center justify-center hover:border-accent hover:text-accent text-white/50 transition-all duration-300">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-white text-xs uppercase tracking-[0.25em] font-semibold mb-6 flex items-center gap-3">
              <span className="w-5 h-px bg-accent"></span>
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/45 hover:text-accent text-sm transition-colors duration-200 flex items-center gap-2 group">
                    <span className="w-0 group-hover:w-3 h-px bg-accent transition-all duration-300"></span>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="text-white text-xs uppercase tracking-[0.25em] font-semibold mb-6 flex items-center gap-3">
              <span className="w-5 h-px bg-accent"></span>
              Services
            </h4>
            <ul className="space-y-3">
              {footerServices.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="text-white/45 hover:text-accent text-sm transition-colors duration-200 flex items-center gap-2 group">
                    <span className="w-0 group-hover:w-3 h-px bg-accent transition-all duration-300"></span>
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-xs uppercase tracking-[0.25em] font-semibold mb-6 flex items-center gap-3">
              <span className="w-5 h-px bg-accent"></span>
              Contact
            </h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:+971503242380" className="flex items-start gap-3 text-white/45 hover:text-accent transition-colors group">
                  <Phone className="w-4 h-4 mt-0.5 text-accent shrink-0" />
                  <span className="text-sm">+971 50 324 2380</span>
                </a>
              </li>
              <li>
                <a href="mailto:info@theelitedesigns.com" className="flex items-start gap-3 text-white/45 hover:text-accent transition-colors group">
                  <Mail className="w-4 h-4 mt-0.5 text-accent shrink-0" />
                  <span className="text-sm">info@theelitedesigns.com</span>
                </a>
              </li>
              <li>
                <a href="https://maps.app.goo.gl/en3mshc7MKyPLuRz6" target="_blank" rel="noopener noreferrer"
                  className="flex items-start gap-3 text-white/45 hover:text-accent transition-colors group">
                  <MapPin className="w-4 h-4 mt-0.5 text-accent shrink-0" />
                  <span className="text-sm">SRTIP, Sharjah, UAE</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-6 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs tracking-wider">© 2024 The Elite Designs. All rights reserved.</p>
          <p className="text-white/20 text-xs">SRTIP Sharjah, UAE</p>
        </div>
      </div>
    </footer>
  );
}
