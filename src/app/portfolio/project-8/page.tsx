'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ArrowLeft } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';

const images = [
  '/images/projects/project-8/13-3-scaled.webp',
  '/images/projects/project-8/1-4-scaled.webp',
  '/images/projects/project-8/2-4-scaled.webp',
  '/images/projects/project-8/4-2-scaled.webp',
  '/images/projects/project-8/5-2-scaled.webp',
  '/images/projects/project-8/8-2-scaled.webp',
  '/images/projects/project-8/15-5-scaled.webp',
  '/images/projects/project-8/22-3-scaled.webp',
];

export default function Project8Page() {
  return (
    <div className="page-transition">
      <PageHero subtitle="Portfolio" title="Project 8" highlight="Project" description="Sophisticated interiors crafted with precision, celebrating fine materials and thoughtful spatial planning." />
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="mb-8">
            <Link href="/projects" className="inline-flex items-center gap-2 text-accent text-xs uppercase tracking-[0.2em] hover:gap-4 transition-all duration-300">
              <ArrowLeft className="w-4 h-4" /> Back to Projects
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {images.map((src, i) => (
              <Reveal key={i} delay={i * 0.07}>
                <div className={`relative overflow-hidden ${i === 0 ? 'md:col-span-2 aspect-[16/9]' : 'aspect-square'}`}>
                  <Image src={src} alt={`Project 8 - Image ${i + 1}`} fill className="object-cover hover:scale-105 transition-transform duration-700" sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw" />
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 flex justify-between items-center">
            <Link href="/portfolio/project-7" className="inline-flex items-center gap-2 text-white/50 hover:text-accent text-xs uppercase tracking-[0.2em] transition-colors">
              <ArrowLeft className="w-4 h-4" /> Previous
            </Link>
            <Link href="/portfolio/project-9" className="inline-flex items-center gap-2 text-accent text-xs uppercase tracking-[0.2em] hover:gap-4 transition-all duration-300">
              Next Project <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
