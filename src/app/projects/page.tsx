'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';

const projects = [
  { id: 1, title: 'Project 1', image: '/images/projects/project-1/9.webp', href: '/portfolio/project-1' },
  { id: 2, title: 'Project 2', image: '/images/projects/project-2/32-1.webp', href: '/portfolio/project-2' },
  { id: 3, title: 'Project 3', image: '/images/projects/project-3/3-e1718602840530.jpg', href: '/portfolio/project-3' },
  { id: 4, title: 'Project 4', image: '/images/projects/project-4/15-3-scaled.webp', href: '/portfolio/project-4' },
  { id: 5, title: 'Project 5', image: '/images/projects/project-5/IMG-5-scaled-e1718603641121.webp', href: '/portfolio/project-5' },
  { id: 6, title: 'Project 6', image: '/images/projects/project-6/18-1-scaled.webp', href: '/portfolio/project-6' },
  { id: 7, title: 'Project 7', image: '/images/projects/project-7/IMG-12-1-scaled.webp', href: '/portfolio/project-7' },
  { id: 8, title: 'Project 8', image: '/images/projects/project-8/13-3-scaled.webp', href: '/portfolio/project-8' },
  { id: 9, title: 'Project 9', image: '/images/projects/project-9/18-3-scaled.webp', href: '/portfolio/project-9' },
  { id: 10, title: 'Project 10', image: '/images/projects/project-10/DSC07690-4-scaled.webp', href: '/portfolio/project-10' },
];

export default function ProjectsPage() {
  return (
    <div className="page-transition">
      <PageHero
        subtitle="Our Works"
        title="Our Projects"
        highlight="Projects"
        description="Explore our portfolio of exceptional interior design projects — each one a unique story of transformation and elegance."
      />

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.07}>
                <Link href={p.href} className="group block relative overflow-hidden bg-secondary">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute inset-0 flex items-end p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                      <div className="flex items-end justify-between w-full">
                        <div>
                          <p className="text-accent text-xs uppercase tracking-[0.2em] mb-1">Interior Design</p>
                          <h3 className="text-xl font-heading font-bold">{p.title}</h3>
                        </div>
                        <div className="w-10 h-10 bg-accent flex items-center justify-center shrink-0">
                          <ArrowUpRight className="w-4 h-4 text-primary" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-5 flex items-center justify-between group-hover:opacity-0 transition-opacity duration-300">
                    <div>
                      <p className="text-accent/60 text-xs uppercase tracking-[0.15em] mb-0.5">Interior Design</p>
                      <h3 className="font-heading font-semibold">{p.title}</h3>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-white/30 group-hover:text-accent transition-colors" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-secondary/30">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Reveal>
            <p className="text-white/40 text-xs uppercase tracking-[0.3em] mb-4">Start Your Journey</p>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">Ready to Transform Your Space?</h2>
            <div className="flex justify-center gap-4 flex-wrap">
              <Link href="/contact-us" className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-primary font-semibold text-xs uppercase tracking-[0.2em] hover:bg-accent-light transition-all duration-300 group">
                Start a Project <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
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
