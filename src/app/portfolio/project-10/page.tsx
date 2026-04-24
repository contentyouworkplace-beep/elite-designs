'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';

const images = [
  '/images/projects/project-10/DSC07690-4-scaled.webp',
  '/images/projects/project-10/DSC07979-2-scaled.webp',
  '/images/projects/project-10/20220513_1755504878-1-scaled.webp',
  '/images/projects/project-10/DSC07910-1.jpg',
  '/images/projects/project-10/DSC07689-1-scaled.webp',
  '/images/projects/project-10/DSC07916-1.jpg',
  '/images/projects/project-10/DSC07913-1.jpg',
  '/images/projects/project-10/DSC07724-1-scaled.webp',
];

export default function Project10Page() {
  return (
    <div className="page-transition">
      <PageHero subtitle="Portfolio" title="Project 10" highlight="Project" description="Our most recent completed project — a pinnacle of design excellence demonstrating every facet of our craft." />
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
                  <Image src={src} alt={`Project 10 - Image ${i + 1}`} fill className="object-cover hover:scale-105 transition-transform duration-700" sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw" />
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 flex justify-start">
            <Link href="/portfolio/project-9" className="inline-flex items-center gap-2 text-white/50 hover:text-accent text-xs uppercase tracking-[0.2em] transition-colors">
              <ArrowLeft className="w-4 h-4" /> Previous
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
