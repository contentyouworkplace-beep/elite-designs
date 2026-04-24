'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';

const features = [
  { title: 'Consultation Services', desc: 'Providing expert advice and guidance on any interior design project, whether big or small.' },
  { title: 'Virtual Design Services', desc: 'Offering remote design consultations and services for clients who prefer or require online collaboration.' },
  { title: 'Styling Services', desc: 'Final touches and styling to ensure every detail of the interior is perfect and cohesive.' },
];

export default function EnhancedPage() {
  return (
    <div className="page-transition">
      <PageHero subtitle="Our Services" title="Enhanced Design Solutions" highlight="Enhanced" description="Expert guidance, virtual consultations, and impeccable styling services to bring your vision to life." />
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">
            <Reveal direction="left">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src="/images/services/8-scaled-qpjtmii9k0ux7l1fxsavuhbjvc2o5efe0bdwv5a9iw.webp" alt="Enhanced Design Solutions" fill className="object-cover" sizes="50vw" />
              </div>
            </Reveal>
            <Reveal direction="right">
              <div>
                <span className="text-accent text-xs uppercase tracking-[0.3em] mb-3 block">Expert Guidance</span>
                <h2 className="text-3xl font-heading font-bold mb-4">Design Support at Every Stage</h2>
                <div className="w-12 h-0.5 bg-accent mb-6" />
                <p className="text-white/60 leading-relaxed mb-6">Whether you need professional advice on a specific design challenge or a complete virtual design service, our enhanced solutions ensure you receive the expertise you need.</p>
                <p className="text-white/60 leading-relaxed">Our styling services add the perfect finishing touches, transforming good design into something truly extraordinary.</p>
              </div>
            </Reveal>
          </div>
          <Reveal>
            <div className="grid md:grid-cols-3 gap-6">
              {features.map((f, i) => (
                <div key={f.title} className="p-8 border border-white/10 hover:border-accent/40 transition-all duration-300 group bg-white/2 hover:bg-white/5 text-center">
                  <div className="w-12 h-12 bg-accent/10 border border-accent/30 flex items-center justify-center mx-auto mb-5 group-hover:bg-accent group-hover:border-accent transition-all">
                    <span className="text-accent font-bold group-hover:text-primary transition-colors">0{i + 1}</span>
                  </div>
                  <h3 className="font-heading font-semibold text-lg mb-3 group-hover:text-accent transition-colors">{f.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <div className="mt-16 relative aspect-[16/5] overflow-hidden">
            <Image src="/images/services/28-3-scaled-qpl4fnlxzfovgp9zw74jz8oyzi83qobn0zri5ipigo.webp" alt="Enhanced Design" fill className="object-cover" sizes="100vw" />
            <div className="absolute inset-0 bg-primary/70 flex items-center justify-center">
              <div className="text-center">
                <h3 className="text-2xl md:text-4xl font-heading font-bold mb-6">Get a Free Consultation Today</h3>
                <Link href="/contact-us" className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-primary font-semibold text-xs uppercase tracking-[0.2em] hover:bg-accent-light transition-all duration-300 group">
                  Book Now <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
