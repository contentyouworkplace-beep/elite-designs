'use client';

import { motion } from 'framer-motion';
import Reveal from './Reveal';

interface PageHeroProps {
  subtitle: string;
  title: string;
  highlight?: string;
  description: string;
}

export default function PageHero({
  subtitle,
  title,
  highlight,
  description,
}: PageHeroProps) {
  const titleParts = highlight ? title.split(highlight) : [title];

  return (
    <section className="relative min-h-[60vh] flex items-center justify-center pt-32 pb-20 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent/3 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center relative z-10">
        <Reveal>
          <span className="inline-block text-accent text-xs uppercase tracking-[0.3em] font-semibold mb-6 border border-accent/30 px-4 py-1.5">
            {subtitle}
          </span>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold mb-6 leading-tight">
            {highlight ? (
              <>
                {titleParts[0]}
                <span className="gradient-text">{highlight}</span>
                {titleParts[1]}
              </>
            ) : (
              title
            )}
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="text-white/50 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            {description}
          </p>
        </Reveal>

        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="w-24 h-[2px] bg-accent mx-auto mt-12"
        />
      </div>
    </section>
  );
}
