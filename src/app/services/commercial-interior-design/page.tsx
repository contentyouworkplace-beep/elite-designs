'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';

const features = [
  { title: 'Office Design', desc: 'Creating productive, inspiring, and ergonomic work environments.' },
  { title: 'Retail Design', desc: 'Designing visually appealing and customer-friendly retail spaces to enhance shopping experiences.' },
  { title: 'Hospitality Design', desc: 'Crafting inviting and functional interiors for hotels, restaurants, and cafes.' },
  { title: 'Space Planning', desc: 'Efficient space utilisation for commercial settings to optimise workflow and employee satisfaction.' },
];

export default function CommercialPage() {
  return (
    <div className="page-transition">
      <PageHero subtitle="Our Services" title="Commercial Interior Design" highlight="Commercial" description="Enhancing productivity, aesthetics, and functionality in commercial spaces that inspire and impress." />
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">
            <Reveal direction="left">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src="/images/projects/project-2/32-1.webp" alt="Commercial Interior Design" fill className="object-cover" sizes="50vw" />
              </div>
            </Reveal>
            <Reveal direction="right">
              <div>
                <span className="text-accent text-xs uppercase tracking-[0.3em] mb-3 block">Business Spaces</span>
                <h2 className="text-3xl font-heading font-bold mb-4">Spaces That Drive Business Forward</h2>
                <div className="w-12 h-0.5 bg-accent mb-6" />
                <p className="text-white/60 leading-relaxed mb-6">We understand that a great commercial interior is more than aesthetics — it drives productivity, reflects brand identity, and creates memorable customer experiences.</p>
                <p className="text-white/60 leading-relaxed">From boardrooms to reception areas, our commercial designs balance form and function to support your business objectives.</p>
              </div>
            </Reveal>
          </div>
          <Reveal>
            <div className="grid md:grid-cols-2 gap-6">
              {features.map((f, i) => (
                <div key={f.title} className="p-8 border border-white/10 hover:border-accent/40 transition-all duration-300 group bg-white/2 hover:bg-white/5 flex gap-5">
                  <div className="w-10 h-10 bg-accent/10 border border-accent/30 flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:border-accent transition-all">
                    <span className="text-accent text-xs font-bold group-hover:text-primary transition-colors">0{i + 1}</span>
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold mb-2 group-hover:text-accent transition-colors">{f.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <div className="mt-16 text-center">
            <Link href="/contact-us" className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-primary font-semibold text-xs uppercase tracking-[0.2em] hover:bg-accent-light transition-all duration-300 group">
              Start a Project <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
