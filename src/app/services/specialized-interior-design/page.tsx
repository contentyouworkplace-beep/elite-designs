'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';

const features = [
  { title: '3D Rendering & Visualization', desc: 'Realistic 3D images and walkthroughs of proposed designs for better decision-making.' },
  { title: 'Project Management', desc: 'Comprehensive management of the entire design process from concept to completion.' },
  { title: 'Renovations & Remodeling', desc: 'Transforming existing spaces to meet new design goals and improve functionality.' },
  { title: 'Custom Cabinetry', desc: 'Designing and fabricating bespoke cabinetry to fit specific spaces and requirements.' },
  { title: 'Art & Accessory Sourcing', desc: 'Curating and sourcing art pieces and accessories to complement the overall design.' },
];

export default function SpecializedPage() {
  return (
    <div className="page-transition">
      <PageHero subtitle="Our Services" title="Specialized Interior Design" highlight="Specialized" description="Comprehensive specialized interior design services for end-to-end project success, from 3D visualization to final handover." />
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">
            <Reveal direction="left">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src="/images/services/DSC07979-2-scaled-qqd8dlsh0jjmuqqrkqsa9rqqmtn2ujp40i2vwpnqec.webp" alt="Specialized Interior Design" fill className="object-cover" sizes="50vw" />
              </div>
            </Reveal>
            <Reveal direction="right">
              <div>
                <span className="text-accent text-xs uppercase tracking-[0.3em] mb-3 block">Comprehensive Services</span>
                <h2 className="text-3xl font-heading font-bold mb-4">End-to-End Design Excellence</h2>
                <div className="w-12 h-0.5 bg-accent mb-6" />
                <p className="text-white/60 leading-relaxed mb-6">Our specialised services cover every aspect of the interior design journey — from initial 3D visualisation to project management, renovations, and bespoke furniture fabrication.</p>
                <p className="text-white/60 leading-relaxed">We ensure your project is delivered on time, within budget, and exceeds all expectations.</p>
              </div>
            </Reveal>
          </div>
          <Reveal>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((f, i) => (
                <div key={f.title} className="p-6 border border-white/10 hover:border-accent/40 transition-all duration-300 group bg-white/2 hover:bg-white/5">
                  <div className="w-8 h-8 bg-accent/10 border border-accent/30 flex items-center justify-center mb-4 group-hover:bg-accent group-hover:border-accent transition-all">
                    <span className="text-accent text-xs font-bold group-hover:text-primary transition-colors">0{i + 1}</span>
                  </div>
                  <h3 className="font-heading font-semibold mb-2 group-hover:text-accent transition-colors">{f.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <div className="mt-12 text-center">
            <Link href="/contact-us" className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-primary font-semibold text-xs uppercase tracking-[0.2em] hover:bg-accent-light transition-all duration-300 group">
              Discuss Your Project <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
