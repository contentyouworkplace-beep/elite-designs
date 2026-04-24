'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import ProjectCard from '@/components/ProjectCard';

const categories = ['All', 'Branding', 'Web Design', 'UI/UX', 'Development', 'Marketing'];

const projects = [
  {
    title: 'Luxe Interiors',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80',
    href: '/portfolio/luxe-interiors',
  },
  {
    title: 'Horizon App',
    category: 'UI/UX',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80',
    href: '/portfolio/horizon-app',
  },
  {
    title: 'Verde Restaurant',
    category: 'Web Design',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
    href: '/portfolio/verde-restaurant',
  },
  {
    title: 'Atlas Finance',
    category: 'Development',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    href: '/portfolio/atlas-finance',
  },
  {
    title: 'Bloom Cosmetics',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80',
    href: '/portfolio/bloom-cosmetics',
  },
  {
    title: 'Zenith Fitness',
    category: 'Web Design',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
    href: '/portfolio/zenith-fitness',
  },
  {
    title: 'Prism Analytics',
    category: 'UI/UX',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    href: '/portfolio/prism-analytics',
  },
  {
    title: 'Nova E-Commerce',
    category: 'Development',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
    href: '/portfolio/nova-ecommerce',
  },
  {
    title: 'Solaris Energy',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=800&q=80',
    href: '/portfolio/solaris-energy',
  },
  {
    title: 'Pulse Health',
    category: 'Marketing',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80',
    href: '/portfolio/pulse-health',
  },
  {
    title: 'Ember Agency',
    category: 'Web Design',
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80',
    href: '/portfolio/ember-agency',
  },
  {
    title: 'Catalyst SaaS',
    category: 'Development',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    href: '/portfolio/catalyst-saas',
  },
];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="page-transition">
      <PageHero
        subtitle="Our Portfolio"
        title="Projects That Speak for Themselves"
        highlight="Speak"
        description="Browse our collection of work across branding, design, and development. Each project represents our commitment to excellence."
      />

      {/* ===== FILTER & GRID ===== */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {/* Category Filter */}
          <Reveal>
            <div className="flex flex-wrap justify-center gap-4 mb-16">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 ${
                    activeCategory === cat
                      ? 'bg-accent text-primary'
                      : 'border border-white/10 text-white/50 hover:border-accent hover:text-accent'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Reveal>

          {/* Projects Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProjects.map((project, i) => (
                <ProjectCard key={project.title} {...project} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-white/40 text-lg">
                No projects found in this category yet.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ===== CLIENTS SECTION ===== */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <Reveal>
            <div className="text-center mb-16">
              <span className="inline-block text-accent text-xs uppercase tracking-[0.3em] font-semibold mb-4 border border-accent/30 px-4 py-1.5">
                Trusted By
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold">
                Brands We&apos;ve Worked <span className="gradient-text">With</span>
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 items-center opacity-40">
              {['Luxe', 'Horizon', 'Verde', 'Atlas', 'Bloom', 'Zenith'].map(
                (brand) => (
                  <div key={brand} className="text-center">
                    <span className="text-2xl font-heading font-bold tracking-wider text-white/60">
                      {brand}
                    </span>
                  </div>
                )
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Want Your Brand <span className="gradient-text">Here</span>?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-white/50 text-lg max-w-xl mx-auto mb-10">
              Let&apos;s create a project that showcases your brand at its finest.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-10 py-4 bg-accent text-primary font-semibold uppercase tracking-[0.15em] text-sm hover:bg-accent-light transition-all duration-300 group"
            >
              Start Your Project
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
