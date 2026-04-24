'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';

const services = [
  {
    id: 'residential-interior-design',
    title: 'Residential Interior Design',
    subtitle: 'Your dream home awaits',
    description: 'Crafting personalized living spaces with style, functionality, and elegance. Custom layouts, furniture, lighting, and colour schemes tailored to your lifestyle.',
    features: ['Space Planning & Layouts', 'Interior Decorating', 'Kitchen & Bathroom Design', 'Lighting Design', 'Custom Furniture Design', 'Color Consultation'],
    image: '/images/services/DSC07979-1-scaled-qpl5qe51svo4qpe0zeeqyg42b7v4gvv64bin6testg.webp',
    href: '/services/residential-interior-design',
  },
  {
    id: 'commercial-interior-design',
    title: 'Commercial Interior Design',
    subtitle: 'Spaces that drive productivity',
    description: 'Enhancing productivity, aesthetics, and functionality in commercial spaces. We create inspiring offices, retail stores, and hospitality environments.',
    features: ['Office Design', 'Retail Design', 'Hospitality Design', 'Space Planning'],
    image: '/images/projects/project-2/32-1.webp',
    href: '/services/commercial-interior-design',
  },
  {
    id: 'specialized-interior-design',
    title: 'Specialized Interior Design',
    subtitle: 'Comprehensive project success',
    description: '3D rendering, project management, renovations, custom cabinetry, and art sourcing for comprehensive interior design project success.',
    features: ['3D Rendering & Visualization', 'Project Management', 'Renovations & Remodeling', 'Custom Cabinetry', 'Art & Accessory Sourcing'],
    image: '/images/services/DSC07979-2-scaled-qqd8dlsh0jjmuqqrkqsa9rqqmtn2ujp40i2vwpnqec.webp',
    href: '/services/specialized-interior-design',
  },
  {
    id: 'enhanced-design-solutions',
    title: 'Enhanced Design Solutions',
    subtitle: 'Expert guidance at every step',
    description: 'Expert consultation, virtual design services, and impeccable styling to perfect every detail of your interior.',
    features: ['Consultation Services', 'Virtual Design Services', 'Styling Services'],
    image: '/images/services/8-scaled-qpjtmii9k0ux7l1fxsavuhbjvc2o5efe0bdwv5a9iw.webp',
    href: '/services/enhanced-design-solutions',
  },
  {
    id: 'tailored-fit-out-solutions',
    title: 'Tailored Fit-Out Solutions',
    subtitle: 'From concept to completion',
    description: 'Comprehensive fit-out services ensuring every detail is meticulously planned and executed to transform your space into a functional and aesthetically pleasing environment.',
    features: ['Full Fit-Out Planning', 'Material Sourcing', 'Site Supervision', 'Quality Control', 'Handover & Aftercare'],
    image: '/images/services/13-3-scaled-qpl2vfvf94qj48xl5ecscxdk0xauec5jmr73ws24l4.webp',
    href: '/services/tailored-fit-out-solutions',
  },
];

export default function ServicesPage() {
  return (
    <div className="page-transition">
      <PageHero
        subtitle="What We Do"
        title="Our Services"
        highlight="Services"
        description="From residential spaces to commercial environments, we deliver exceptional interior design solutions tailored to your vision."
      />

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="space-y-24">
            {services.map((svc, i) => (
              <Reveal key={svc.id} delay={0.1}>
                <div className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}>
                  <div className={`relative aspect-[4/3] overflow-hidden group ${i % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                    <Image
                      src={svc.image}
                      alt={svc.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width:1024px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
                    <div className="absolute top-4 left-4 bg-accent px-4 py-2">
                      <span className="text-primary text-xs uppercase tracking-[0.2em] font-semibold">0{i + 1}</span>
                    </div>
                  </div>
                  <div className={i % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                    <span className="text-accent text-xs uppercase tracking-[0.3em] mb-3 block">{svc.subtitle}</span>
                    <h2 className="text-3xl md:text-4xl font-heading font-bold mb-2">{svc.title}</h2>
                    <div className="w-12 h-0.5 bg-accent mb-6" />
                    <p className="text-white/60 leading-relaxed mb-8">{svc.description}</p>
                    <ul className="space-y-2.5 mb-8">
                      {svc.features.map((f) => (
                        <li key={f} className="flex items-center gap-3 text-sm text-white/70">
                          <span className="w-1.5 h-1.5 bg-accent rounded-full shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Link href={svc.href} className="inline-flex items-center gap-2 px-7 py-3.5 bg-accent text-primary font-semibold text-xs uppercase tracking-[0.2em] hover:bg-accent-light transition-all duration-300 group">
                      Read More
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Reveal>
            <p className="text-accent text-xs uppercase tracking-[0.3em] mb-4">Ready to Transform?</p>
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">Let&apos;s Start Your <span className="gradient-text">Project</span></h2>
            <p className="text-white/50 mb-8 leading-relaxed">Contact us today to discuss your interior design vision and get a free consultation.</p>
            <div className="flex justify-center gap-4 flex-wrap">
              <Link href="/contact-us" className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-primary font-semibold text-xs uppercase tracking-[0.2em] hover:bg-accent-light transition-all duration-300 group">
                Contact Us <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
              <a href="https://wa.link/b4gdqx" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-4 border border-accent/50 text-accent text-xs uppercase tracking-[0.2em] hover:border-accent transition-all duration-300">
                WhatsApp Us
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
