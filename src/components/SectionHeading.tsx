'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

interface SectionHeadingProps {
  subtitle: string;
  title: string;
  highlight?: string;
  description?: string;
  centered?: boolean;
  ctaText?: string;
  ctaHref?: string;
}

export default function SectionHeading({
  subtitle,
  title,
  highlight,
  description,
  centered = true,
  ctaText,
  ctaHref,
}: SectionHeadingProps) {
  const titleParts = highlight ? title.split(highlight) : [title];

  return (
    <div className={`mb-16 ${centered ? 'text-center' : ''}`}>
      <span className="inline-block text-accent text-xs uppercase tracking-[0.3em] font-semibold mb-4 border border-accent/30 px-4 py-1.5">
        {subtitle}
      </span>
      <h2 className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight">
        {highlight ? (
          <>
            {titleParts[0]}
            <span className="gradient-text">{highlight}</span>
            {titleParts[1]}
          </>
        ) : (
          title
        )}
      </h2>
      {description && (
        <p className={`text-white/50 text-lg leading-relaxed ${centered ? 'max-w-2xl mx-auto' : 'max-w-2xl'}`}>
          {description}
        </p>
      )}
      {ctaText && ctaHref && (
        <Link
          href={ctaHref}
          className="inline-flex items-center gap-2 mt-8 px-8 py-3 bg-accent text-primary font-semibold uppercase tracking-[0.15em] text-sm hover:bg-accent-light transition-all duration-300 group"
        >
          {ctaText}
          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </Link>
      )}
    </div>
  );
}
