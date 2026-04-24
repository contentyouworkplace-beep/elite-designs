'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  category: string;
  image: string;
  href: string;
  index?: number;
}

export default function ProjectCard({
  title,
  category,
  image,
  href,
  index = 0,
}: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
    >
      <Link href={href} className="group block relative overflow-hidden">
        <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-accent text-xs uppercase tracking-[0.2em] mb-1">
                  {category}
                </p>
                <h3 className="text-xl font-heading font-bold">{title}</h3>
              </div>
              <div className="w-10 h-10 rounded-full border border-accent flex items-center justify-center group-hover:bg-accent group-hover:text-primary transition-all duration-300">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
        {/* Non-hover label */}
        <div className="mt-4 group-hover:opacity-0 transition-opacity duration-300">
          <p className="text-accent/60 text-xs uppercase tracking-[0.2em] mb-1">
            {category}
          </p>
          <h3 className="text-lg font-heading font-semibold">{title}</h3>
        </div>
      </Link>
    </motion.div>
  );
}
