'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';

const features = [
  { title: 'Full Fit-Out Planning', desc: 'Comprehensive planning ensuring every detail is meticulously mapped before work begins.' },
  { title: 'Material Sourcing', desc: 'Sourcing the finest materials, fixtures, and finishes to match your vision and budget.' },
  { title: 'Site Supervision', desc: 'Our team oversees all work on-site to ensure quality and adherence to the design plan.' },
  { title: 'Quality Control', desc: 'Rigorous quality checks at every stage to deliver flawless results.' },
  { title: 'Handover & Aftercare', desc: 'Seamless project handover with ongoing aftercare support for complete peace of mind.' },
];

export default function FitOutPage() {
  return (
    <div className="page-transition">
      <PageHero subtitle="Our Services" title="Tailored Fit-Out Solutions" highlight="Fit-Out" description="Comprehensive fit-out services ensuring every detail is meticulously planned and executed to transform your space." />
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">
            <Reveal direction="left">
              <div className="space-y-4">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src="/images/services/13-3-scaled-qpl2vfvf94qj48xl5ecscxdk0xauec5jmr73ws24l4.webp" alt="Fit-Out Solutions" fill className="object-cover" sizes="50vw" />
                </div>
                <div className="relative aspect-[4/2] overflow-hidden">
                  <Image src="/images/services/19-scaled-qqntxd3zs6rhwysce3nerll8lru0p1phu72qa3ign6.webp" alt="Fit-Out Solutions" fill className="object-cover" sizes="50vw" />
                </div>
              </div>
            </Reveal>
            <Reveal direction="right">
              <div>
                <span className="text-accent text-xs uppercase tracking-[0.3em] mb-3 block">Complete Solutions</span>
                <h2 className="text-3xl font-heading font-bold mb-4">From Concept to Completion</h2>
                <div className="w-12 h-0.5 bg-accent mb-6" />
                <p className="text-white/60 leading-relaxed mb-6">Elite Designs offers comprehensive fit-out services, ensuring every detail is meticulously planned and executed to transform your space into a functional and aesthetically pleasing environment tailored to your specific needs.</p>
                <p className="text-white/60 leading-relaxed mb-8">We handle every aspect of the fit-out process, from initial planning and material sourcing to on-site supervision and final handover.</p>
                <div className="space-y-3">
                  {features.map((f) => (
                    <div key={f.title} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 shrink-0" />
                      <div>
                        <span className="text-white font-medium text-sm">{f.title}: </span>
                        <span className="text-white/55 text-sm">{f.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8">
                  <Link href="/contact-us" className="inline-flex items-center gap-2 px-7 py-3.5 bg-accent text-primary font-semibold text-xs uppercase tracking-[0.2em] hover:bg-accent-light transition-all duration-300 group">
                    Get a Quote <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
