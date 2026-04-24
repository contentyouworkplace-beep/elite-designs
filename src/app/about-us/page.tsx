'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';

const values = [
  { title: 'Our Mission', description: 'At Elite Designs, our mission is to transform spaces through innovative, sustainable, and functional design. We are dedicated to creating environments that reflect our clients\' unique tastes and lifestyles, ensuring every project is a true masterpiece.' },
  { title: 'Our Vision', description: 'Our vision is to transform spaces with timeless style and functionality. Through innovative design and deep client understanding, we create inspiring environments, committed to excellence and passionate about aesthetics, shaping spaces globally.' },
];

const workingProcess = [
  { step: '01', title: 'Initial Consultation', description: 'The designer meets with the client to understand their needs, preferences, lifestyle, and budget.' },
  { step: '02', title: 'Concept Development', description: 'Creating a preliminary layout, considering the functionality and flow of the space.' },
  { step: '03', title: 'Implementation', description: 'Overseeing the construction work, ensuring everything is executed according to the design plan.' },
  { step: '04', title: 'Project Handover', description: 'Handing over the completed project to the client. Gathering feedback and ensuring client satisfaction.' },
];

const stats = [
  { value: '15+', label: 'Years of Experience' },
  { value: '150+', label: 'Projects Done' },
  { value: '254+', label: 'Happy Clients' },
];

export default function AboutPage() {
  return (
    <div className="page-transition">
      <PageHero
        subtitle="About Us"
        title="The Elite Designs"
        highlight="Elite"
        description="We are a collective of passionate designers dedicated to transforming spaces through extraordinary design and innovation."
      />

      {/* ===== ABOUT INTRO ===== */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <Reveal direction="left">
              <div className="relative">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src="/images/projects/project-10/DSC07690-4-scaled.webp"
                    alt="The Elite Designs Studio"
                    fill
                    className="object-cover"
                    sizes="(max-width:1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
                </div>
                {/* Stats overlay */}
                <div className="absolute -right-6 bottom-12 bg-accent p-6 shadow-2xl">
                  <div className="text-5xl font-heading font-bold text-primary mb-1">15</div>
                  <div className="text-primary/80 text-xs uppercase tracking-[0.2em]">Years of<br/>Experience</div>
                </div>
              </div>
            </Reveal>
            <Reveal direction="right">
              <div>
                <span className="text-accent text-xs uppercase tracking-[0.35em] mb-4 block">The Elite Designs</span>
                <h2 className="text-4xl md:text-5xl font-heading font-bold mb-2">About <span className="gradient-text">Us</span></h2>
                <div className="w-14 h-0.5 bg-accent mb-8" />
                <p className="text-white/60 leading-relaxed mb-5">
                  Our team of passionate designers and creative professionals is dedicated to delivering unique and high-quality solutions tailored to your specific needs. We believe in the power of design to not only enhance aesthetics but also to create functional, sustainable, and impactful spaces and products.
                </p>
                <p className="text-white/60 leading-relaxed mb-5">
                  As you explore our offerings, we invite you to immerse yourself in the world of Elite Designs, where every detail matters, and innovation is at the heart of everything we do.
                </p>
                <p className="text-white/60 leading-relaxed mb-8">
                  Your satisfaction is our top priority, and we look forward to building lasting relationships and achieving remarkable milestones together.
                </p>
                <div className="grid grid-cols-3 gap-4 mb-10">
                  {stats.map((s) => (
                    <div key={s.label} className="text-center p-4 border border-white/10 hover:border-accent/40 transition-colors">
                      <div className="text-3xl font-heading font-bold gradient-text mb-1">{s.value}</div>
                      <div className="text-white/40 text-xs uppercase tracking-[0.12em]">{s.label}</div>
                    </div>
                  ))}
                </div>
                <Link href="/contact-us" className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-primary font-semibold text-xs uppercase tracking-[0.2em] hover:bg-accent-light transition-all duration-300 group">
                  Start a Project
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== MISSION & VISION ===== */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 gap-8">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.15}>
                <div className="p-10 border border-white/10 hover:border-accent/30 transition-all duration-300 bg-white/2 hover:bg-white/4 group">
                  <div className="w-12 h-0.5 bg-accent mb-6" />
                  <h3 className="text-2xl font-heading font-bold mb-4 group-hover:text-accent transition-colors duration-300">{v.title}</h3>
                  <p className="text-white/55 leading-relaxed">{v.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PROJECT GALLERY ===== */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <Reveal>
            <SectionHeading subtitle="Our Work" title="Featured Projects" highlight="Projects" centered={true} />
          </Reveal>
          <div className="mt-14 grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              '/images/projects/project-10/DSC07979-2-scaled.webp',
              '/images/projects/project-4/15-3-scaled.webp',
              '/images/projects/project-2/32-1.webp',
              '/images/projects/project-7/IMG-12-1-scaled.webp',
              '/images/projects/project-9/18-3-scaled.webp',
              '/images/projects/project-6/18-1-scaled.webp',
            ].map((src, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="relative aspect-square overflow-hidden group">
                  <Image src={src} alt={`Project ${i + 1}`} fill className="object-cover transition-transform duration-700 group-hover:scale-110" sizes="33vw" />
                  <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                </div>
              </Reveal>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/projects" className="inline-flex items-center gap-2 px-8 py-3.5 border border-accent/50 text-accent text-xs uppercase tracking-[0.2em] hover:bg-accent hover:text-primary transition-all duration-300 group">
              View All Projects
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== WORKING PROCESS ===== */}
      <section className="py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <Reveal>
            <SectionHeading subtitle="Steps" title="Working Process" highlight="Process" centered={true} />
          </Reveal>
          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {workingProcess.map((w, i) => (
              <Reveal key={w.step} delay={i * 0.12}>
                <div className="relative p-8 border border-white/10 hover:border-accent/40 transition-all duration-300 group bg-white/2 hover:bg-white/5 text-center">
                  <div className="text-7xl font-heading font-bold text-white/4 absolute top-3 right-5 group-hover:text-accent/8 transition-colors">{w.step}</div>
                  <div className="w-14 h-14 bg-accent/10 border border-accent/30 flex items-center justify-center mx-auto mb-5 group-hover:bg-accent group-hover:border-accent transition-all duration-300">
                    <span className="text-accent font-bold group-hover:text-primary transition-colors">{w.step}</span>
                  </div>
                  <h3 className="font-heading font-bold text-lg mb-3 group-hover:text-accent transition-colors">{w.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{w.description}</p>
                  {i < workingProcess.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-accent/40" />
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== INSTAGRAM CTA ===== */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <Reveal>
            <p className="text-white/40 text-xs uppercase tracking-[0.3em] mb-3">Follow our journey</p>
            <h3 className="text-2xl font-heading font-bold mb-6">Follow us on <span className="gradient-text">Instagram</span></h3>
            <a
              href="https://www.instagram.com/the_elitedesigns/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 border border-accent text-accent text-xs uppercase tracking-[0.2em] hover:bg-accent hover:text-primary transition-all duration-300 group"
            >
              @the_elitedesigns
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
