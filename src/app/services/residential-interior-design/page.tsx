'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';

const features = [
  { title: 'Space Planning & Layouts', desc: 'Custom layouts to maximize functionality and aesthetics for your home.' },
  { title: 'Interior Decorating', desc: 'Selection of furniture, fabrics, colours, and accessories to create cohesive and stylish interiors.' },
  { title: 'Kitchen & Bathroom Design', desc: 'Specialised design focusing on efficiency, aesthetics, and functionality.' },
  { title: 'Lighting Design', desc: 'Creative lighting solutions to enhance ambiance and mood in various spaces.' },
  { title: 'Custom Furniture Design', desc: 'Unique, custom-built furniture tailored to your personal style and needs.' },
  { title: 'Color Consultation', desc: 'Expert advice on colour schemes to achieve the desired look and feel of your space.' },
];

export default function ResidentialPage() {
  return (
    <div className="page-transition">
      <PageHero subtitle="Our Services" title="Residential Interior Design" highlight="Residential" description="Crafting personalized living spaces with style, functionality, and elegance tailored to your unique lifestyle and vision." />
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">
            <Reveal direction="left">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src="/images/services/DSC07979-1-scaled-qpl5qe51svo4qpe0zeeqyg42b7v4gvv64bin6testg.webp" alt="Residential Interior Design" fill className="object-cover" sizes="50vw" />
              </div>
            </Reveal>
            <Reveal direction="right">
              <div>
                <span className="text-accent text-xs uppercase tracking-[0.3em] mb-3 block">Your Dream Home</span>
                <h2 className="text-3xl font-heading font-bold mb-4">Creating Spaces That Feel Like Home</h2>
                <div className="w-12 h-0.5 bg-accent mb-6" />
                <p className="text-white/60 leading-relaxed mb-6">We create residential interiors that reflect your personality and suit your lifestyle. From spacious villas to cozy apartments, our team brings elegance, functionality, and warmth to every project.</p>
                <p className="text-white/60 leading-relaxed">Every detail is thoughtfully curated — from the spatial layout to the finishing touches — ensuring your home is truly a reflection of you.</p>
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
          <div className="mt-16 relative aspect-[16/6] overflow-hidden">
            <Image src="/images/services/DSC07774-scaled-qpl5kc2hrbdlx66scs5avz54htpyv3tfyc5zume4x0.webp" alt="Residential Design" fill className="object-cover" sizes="100vw" />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-transparent flex items-center">
              <div className="px-12">
                <h3 className="text-3xl md:text-4xl font-heading font-bold mb-4">Ready to Transform Your Home?</h3>
                <Link href="/contact-us" className="inline-flex items-center gap-2 px-7 py-3.5 bg-accent text-primary font-semibold text-xs uppercase tracking-[0.2em] hover:bg-accent-light transition-all duration-300 group">
                  Get in Touch <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
