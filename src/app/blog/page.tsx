'use client';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';

export default function BlogPage() {
  return (
    <div className="page-transition">
      <PageHero subtitle="Insights" title="Design Journal" highlight="Journal" description="Stories, inspiration, and expert insights from the world of interior design." />
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Reveal>
            <div className="border border-white/10 p-16 bg-white/2">
              <div className="w-16 h-16 bg-accent/10 border border-accent/30 flex items-center justify-center mx-auto mb-6">
                <span className="text-accent text-2xl font-heading font-bold">✦</span>
              </div>
              <h2 className="text-2xl font-heading font-bold mb-4">Coming Soon</h2>
              <p className="text-white/50 mb-8 max-w-md mx-auto">Our design journal is being curated with expert insights, project stories, and interior design inspiration. Check back soon.</p>
              <div className="flex justify-center gap-4 flex-wrap">
                <Link href="/projects" className="inline-flex items-center gap-2 px-7 py-3.5 bg-accent text-primary font-semibold text-xs uppercase tracking-[0.2em] hover:bg-accent-light transition-all duration-300 group">
                  View Our Projects <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
                <Link href="/contact-us" className="inline-flex items-center gap-2 px-7 py-3.5 border border-accent/50 text-accent text-xs uppercase tracking-[0.2em] hover:border-accent transition-all duration-300">
                  Get in Touch
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
