'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Phone, Mail, MapPin } from 'lucide-react';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';

const heroSlides = [
  {
    title: 'Modern Minimalist',
    subtitle: 'Living Room Decor',
    image: '/images/projects/project-1/9.webp',
  },
  {
    title: 'Minimal Bathroom With',
    subtitle: 'Effortless Elegance',
    image: '/images/projects/project-10/DSC07979-2-scaled.webp',
  },
  {
    title: 'Mid-Century Modern',
    subtitle: 'Furniture And Decor',
    image: '/images/projects/project-4/15-3-scaled.webp',
  },
];

const stats = [
  { value: '15', label: 'Years of Experience' },
  { value: '150', label: 'Projects Done' },
  { value: '254', label: 'Happy Clients' },
];

const services = [
  {
    number: '01',
    title: 'Residential Interior Design',
    description: 'Crafting personalized living spaces with style, functionality, and elegance tailored to your unique lifestyle.',
    href: '/services/residential-interior-design',
    image: '/images/services/DSC07979-1-scaled-qpl5qe51svo4qpe0zeeqyg42b7v4gvv64bin6testg.webp',
  },
  {
    number: '02',
    title: 'Commercial Interior Design',
    description: 'Enhancing productivity, aesthetics, and functionality in commercial spaces that leave a lasting impression.',
    href: '/services/commercial-interior-design',
    image: '/images/projects/project-2/32-1.webp',
  },
  {
    number: '03',
    title: 'Specialized Interior Design',
    description: 'Specialized interior design services for comprehensive project success from concept to completion.',
    href: '/services/specialized-interior-design',
    image: '/images/services/DSC07979-2-scaled-qqd8dlsh0jjmuqqrkqsa9rqqmtn2ujp40i2vwpnqec.webp',
  },
  {
    number: '04',
    title: 'Tailored Fit-Out Solutions',
    description: 'Tailored fit-out solutions for functional, stylish spaces, meticulously planned and executed.',
    href: '/services/tailored-fit-out-solutions',
    image: '/images/services/13-3-scaled-qpl2vfvf94qj48xl5ecscxdk0xauec5jmr73ws24l4.webp',
  },
];

const portfolioProjects = [
  { title: 'Project 1', image: '/images/projects/project-1/9.webp', href: '/portfolio/project-1' },
  { title: 'Project 2', image: '/images/projects/project-2/32-1.webp', href: '/portfolio/project-2' },
  { title: 'Project 3', image: '/images/projects/project-3/3-e1718602840530.jpg', href: '/portfolio/project-3' },
  { title: 'Project 4', image: '/images/projects/project-4/15-3-scaled.webp', href: '/portfolio/project-4' },
  { title: 'Project 5', image: '/images/projects/project-5/IMG-5-scaled-e1718603641121.webp', href: '/portfolio/project-5' },
];

const workingProcess = [
  { step: '01', title: 'Initial Consultation', desc: 'Understanding your needs, preferences, lifestyle, and budget.' },
  { step: '02', title: 'Concept Development', desc: 'Creating a preliminary layout considering functionality and flow.' },
  { step: '03', title: 'Implementation', desc: 'Overseeing construction work to execute the design plan perfectly.' },
  { step: '04', title: 'Project Handover', desc: 'Handing over completed project and ensuring client satisfaction.' },
];

export default function HomePage() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const t = setInterval(() => {
      setDirection(1);
      setCurrent((p) => (p + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(t);
  }, []);

  const goTo = (idx: number) => {
    setDirection(idx > current ? 1 : -1);
    setCurrent(idx);
  };
  const prev = () => { setDirection(-1); setCurrent((p) => (p - 1 + heroSlides.length) % heroSlides.length); };
  const next = () => { setDirection(1); setCurrent((p) => (p + 1) % heroSlides.length); };

  return (
    <div>
      {/* ===== HERO ===== */}
      <section className="relative h-screen min-h-[700px] overflow-hidden">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={current}
            custom={direction}
            variants={{
              enter: (d: number) => ({ x: d > 0 ? '100%' : '-100%', opacity: 0 }),
              center: { x: 0, opacity: 1 },
              exit: (d: number) => ({ x: d > 0 ? '-100%' : '100%', opacity: 0 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.9, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <Image
              src={heroSlides[current].image}
              alt={heroSlides[current].title}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Hero Content */}
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.7 }}
                className="max-w-2xl"
              >
                <span className="inline-block text-accent text-xs uppercase tracking-[0.4em] mb-5 border border-accent/40 px-4 py-1.5">
                  Interior Design Studio
                </span>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold leading-[1.05] mb-3">
                  {heroSlides[current].title}
                </h1>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold leading-[1.05] gradient-text mb-8">
                  {heroSlides[current].subtitle}
                </h1>
                <div className="flex gap-4 flex-wrap">
                  <Link href="/projects" className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-primary font-semibold text-xs uppercase tracking-[0.2em] hover:bg-accent-light transition-all duration-300 group">
                    View Projects
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                  <Link href="/contact-us" className="inline-flex items-center gap-2 px-8 py-4 border border-white/40 text-white font-semibold text-xs uppercase tracking-[0.2em] hover:border-accent hover:text-accent transition-all duration-300">
                    Start My Project
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Slider Controls */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex items-center gap-4">
          {heroSlides.map((_, i) => (
            <button key={i} onClick={() => goTo(i)}
              className={`transition-all duration-300 ${i === current ? 'w-10 h-1 bg-accent' : 'w-2 h-1 bg-white/40 hover:bg-white/70'}`} />
          ))}
        </div>
        <button onClick={prev} className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 border border-white/20 flex items-center justify-center hover:border-accent hover:text-accent text-white/70 transition-all duration-300 backdrop-blur-sm">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button onClick={next} className="absolute right-20 top-1/2 -translate-y-1/2 z-20 w-12 h-12 border border-white/20 flex items-center justify-center hover:border-accent hover:text-accent text-white/70 transition-all duration-300 backdrop-blur-sm">
          <ChevronRight className="w-5 h-5" />
        </button>
      </section>

      {/* ===== ABOUT / INTRO ===== */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <Reveal direction="left">
              <div>
                <span className="text-accent text-xs uppercase tracking-[0.35em] mb-4 block">Welcome to</span>
                <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 leading-tight">
                  The Elite <span className="gradient-text">Designs</span>
                </h2>
                <div className="w-16 h-0.5 bg-accent mb-8" />
                <p className="text-white/60 leading-relaxed mb-6">
                  We are delighted to have you with us and excited to embark on a journey of creativity, innovation, and excellence together. At Elite Designs, we pride ourselves on transforming visionary ideas into stunning realities.
                </p>
                <p className="text-white/60 leading-relaxed mb-10">
                  Whether you are here to collaborate, seek inspiration, or utilize our design expertise, we are committed to providing you with an exceptional experience that exceeds your expectations.
                </p>
                <Link href="/about-us" className="inline-flex items-center gap-2 text-accent text-xs uppercase tracking-[0.25em] font-semibold hover:gap-4 transition-all duration-300 group">
                  About Us
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
            </Reveal>
            <Reveal direction="right">
              <div className="grid grid-cols-3 gap-4">
                {stats.map((s, i) => (
                  <div key={i} className={`p-6 text-center border ${i === 1 ? 'border-accent bg-accent/5' : 'border-white/10 bg-white/3'}`}>
                    <div className="text-4xl md:text-5xl font-heading font-bold gradient-text mb-2">{s.value}</div>
                    <div className="text-white/50 text-xs uppercase tracking-[0.15em] leading-snug">{s.label}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section className="py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <Reveal>
            <SectionHeading
              subtitle="What Can We Offer"
              title="Our Services"
              highlight="Services"
              centered={true}
            />
          </Reveal>
          <div className="mt-16 grid md:grid-cols-2 gap-6">
            {services.map((svc, i) => (
              <Reveal key={svc.number} delay={i * 0.1}>
                <Link href={svc.href} className="group relative overflow-hidden block h-72">
                  <Image src={svc.image} alt={svc.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width:768px) 100vw,50vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-primary/10" />
                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <span className="text-accent text-xs uppercase tracking-[0.25em] mb-2">{svc.number}</span>
                    <h3 className="text-xl md:text-2xl font-heading font-bold mb-3 group-hover:text-accent transition-colors duration-300">{svc.title}</h3>
                    <p className="text-white/60 text-sm leading-relaxed mb-4 max-w-xs">{svc.description}</p>
                    <span className="inline-flex items-center gap-2 text-accent text-xs uppercase tracking-[0.2em] font-semibold">
                      Read More <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/services" className="inline-flex items-center gap-2 px-8 py-3.5 border border-accent/50 text-accent text-xs uppercase tracking-[0.2em] hover:bg-accent hover:text-primary transition-all duration-300">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* ===== CTA BAND ===== */}
      <section className="py-20 bg-accent relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(0,0,0,0.3) 35px, rgba(0,0,0,0.3) 36px)' }} />
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 text-center">
          <Reveal>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-primary mb-6">
              Get Incredible Interior Design Right Now!
            </h2>
            <p className="text-primary/70 mb-8 text-lg">Let&apos;s create something extraordinary!</p>
            <Link href="/contact-us" className="inline-flex items-center gap-2 px-10 py-4 bg-primary text-white font-semibold text-xs uppercase tracking-[0.25em] hover:bg-secondary transition-all duration-300 group">
              Start My Project
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ===== PORTFOLIO PREVIEW ===== */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <Reveal>
            <SectionHeading subtitle="Projects" title="Our Portfolio" highlight="Portfolio" centered={true} />
          </Reveal>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {portfolioProjects.map((p, i) => (
              <Reveal key={p.href} delay={i * 0.08}>
                <Link href={p.href} className="group block relative overflow-hidden aspect-square">
                  <Image src={p.image} alt={p.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" sizes="20vw" />
                  <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center">
                    <ArrowUpRight className="w-6 h-6 text-accent" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/projects" className="inline-flex items-center gap-2 px-8 py-3.5 bg-accent text-primary font-semibold text-xs uppercase tracking-[0.2em] hover:bg-accent-light transition-all duration-300 group">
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
                <div className="relative p-8 border border-white/10 hover:border-accent/40 transition-all duration-300 group bg-white/2 hover:bg-white/5">
                  <div className="text-6xl font-heading font-bold text-white/5 absolute top-4 right-6 group-hover:text-accent/10 transition-colors">{w.step}</div>
                  <div className="w-10 h-10 bg-accent/10 border border-accent/30 flex items-center justify-center mb-5">
                    <span className="text-accent font-bold text-sm">{w.step}</span>
                  </div>
                  <h3 className="font-heading font-semibold text-lg mb-3 group-hover:text-accent transition-colors">{w.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{w.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONTACT STRIP ===== */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-3 gap-px bg-white/10">
            {[
              { icon: Phone, label: 'Call Us', value: '+971 50 324 2380', href: 'tel:+971503242380' },
              { icon: Mail, label: 'Mail Us', value: 'info@theelitedesigns.com', href: 'mailto:info@theelitedesigns.com' },
              { icon: MapPin, label: 'Location', value: 'SRTIP Sharjah, UAE', href: 'https://maps.app.goo.gl/en3mshc7MKyPLuRz6' },
            ].map((c) => (
              <a key={c.label} href={c.href} target={c.label === 'Location' ? '_blank' : undefined} rel={c.label === 'Location' ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-5 p-8 bg-secondary hover:bg-secondary/80 transition-all duration-300 group">
                <div className="w-12 h-12 bg-accent/10 border border-accent/30 flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:border-accent transition-all duration-300">
                  <c.icon className="w-5 h-5 text-accent group-hover:text-primary transition-colors duration-300" />
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-[0.2em] mb-1">{c.label}</p>
                  <p className="text-white font-medium text-sm">{c.value}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
