'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ArrowLeft } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';

const images = [
  '/images/projects/project-6/18-1-scaled.webp',
  '/images/projects/project-6/3-2-scaled.webp',
  '/images/projects/project-6/22-2-scaled.webp',
  '/images/projects/project-6/19-scaled-e1718604090183.webp',
  '/images/projects/project-6/12-2-scaled.webp',
  '/images/projects/project-6/13jpg-scaled.webp',
  '/images/projects/project-6/14-jpg-scaled.webp',
];

export default function Project6Page() {
  return (
    <div className="page-transition">
      <PageHero subtitle="Portfolio" title="Project 6" highlight="Project" description="A curated residential interior that celebrates space, light, and the art of thoughtful design." />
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
                  <Image src={src} alt={`Project 6 - Image ${i + 1}`} fill className="object-cover hover:scale-105 transition-transform duration-700" sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw" />
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 flex justify-between items-center">
            <Link href="/portfolio/project-5" className="inline-flex items-center gap-2 text-white/50 hover:text-accent text-xs uppercase tracking-[0.2em] transition-colors">
              <ArrowLeft className="w-4 h-4" /> Previous
            </Link>
            <Link href="/portfolio/project-7" className="inline-flex items-center gap-2 text-accent text-xs uppercase tracking-[0.2em] hover:gap-4 transition-all duration-300">
              Next Project <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
