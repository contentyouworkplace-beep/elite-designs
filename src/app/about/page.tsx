'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';

const values = [
  {
    title: 'Innovation',
    description: 'We push creative boundaries and embrace new technologies to deliver forward-thinking solutions.',
  },
  {
    title: 'Excellence',
    description: 'Every pixel, every line of code, every strategy is crafted with meticulous attention to detail.',
  },
  {
    title: 'Collaboration',
    description: 'We believe great work comes from close partnerships with our clients and transparent communication.',
  },
  {
    title: 'Impact',
    description: 'Design should drive results. We measure success by the tangible impact we create for your business.',
  },
];

const team = [
  {
    name: 'Alex Rivera',
    role: 'Creative Director',
    image: '/images/about/team-1.jpg',
  },
  {
    name: 'Maya Johnson',
    role: 'Lead Designer',
    image: '/images/about/team-2.jpg',
  },
  {
    name: 'Daniel Kim',
    role: 'Senior Developer',
    image: '/images/about/team-3.jpg',
  },
  {
    name: 'Sofia Patel',
    role: 'Brand Strategist',
    image: '/images/about/team-4.jpg',
  },
];

const milestones = [
  { year: '2014', title: 'Founded', description: 'Started as a two-person studio with a passion for design.' },
  { year: '2016', title: 'First Major Client', description: 'Landed our first enterprise client, scaling our operations.' },
  { year: '2018', title: 'Team of 15', description: 'Grew the team and moved into our own creative studio space.' },
  { year: '2020', title: 'Global Reach', description: 'Expanded to serve international clients across 3 continents.' },
  { year: '2023', title: 'Award-Winning', description: 'Recognized with multiple industry awards for creative excellence.' },
  { year: '2025', title: 'Innovation Lab', description: 'Launched our R&D lab exploring AI-driven design tools.' },
];

export default function AboutPage() {
  return (
    <div className="page-transition">
      <PageHero
        subtitle="About Us"
        title="The Story Behind The Elite Design"
        highlight="Elite"
        description="We are a collective of creative minds dedicated to transforming brands through extraordinary design and digital innovation."
      />

      {/* ===== OUR STORY ===== */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <Reveal direction="left">
              <div className="relative">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src="/images/about/studio.jpg"
                    alt="Our creative studio"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-48 h-48 border-2 border-accent/20" />
                <motion.div
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -top-6 -left-6 glass p-6"
                >
                  <span className="text-3xl font-heading font-bold gradient-text">10+</span>
                  <p className="text-white/50 text-xs uppercase tracking-wider mt-1">Years of Craft</p>
                </motion.div>
              </div>
            </Reveal>

            <div>
              <Reveal direction="right">
                <SectionHeading
                  subtitle="Our Story"
                  title="Built on Passion, Driven by Purpose"
                  highlight="Passion"
                  centered={false}
                />
              </Reveal>
              <Reveal direction="right" delay={0.1}>
                <p className="text-white/50 leading-relaxed mb-6">
                  Founded in 2014, The Elite Design began with a simple belief: that great design 
                  has the power to transform businesses. What started as a small studio has grown 
                  into a full-service creative agency trusted by brands worldwide.
                </p>
              </Reveal>
              <Reveal direction="right" delay={0.2}>
                <p className="text-white/40 leading-relaxed mb-8">
                  Our team combines strategic thinking with creative excellence, ensuring every 
                  project we take on delivers measurable impact. We don&apos;t just design — we 
                  craft digital experiences that elevate brands and captivate audiences.
                </p>
              </Reveal>
              <Reveal direction="right" delay={0.3}>
                <div className="space-y-3">
                  {['Strategy-first approach', 'Award-winning designs', 'End-to-end solutions', 'Long-term partnerships'].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span className="text-white/60 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ===== VALUES ===== */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <Reveal>
            <SectionHeading
              subtitle="Our Values"
              title="What Drives Us Forward"
              highlight="Drives"
              description="These core principles guide every decision we make and every project we deliver."
            />
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.1}>
                <div className="bg-primary/50 border border-white/5 p-8 hover:border-accent/20 transition-all duration-500 card-hover h-full">
                  <div className="w-12 h-12 rounded-full border border-accent/30 flex items-center justify-center mb-6">
                    <span className="text-accent font-heading font-bold text-lg">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="text-lg font-heading font-bold mb-3">{value.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">{value.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TEAM ===== */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <Reveal>
            <SectionHeading
              subtitle="Our Team"
              title="Meet the Creative Minds"
              highlight="Creative"
              description="A passionate team of designers, developers, and strategists working together to deliver exceptional results."
            />
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <Reveal key={member.name} delay={i * 0.1}>
                <div className="group relative overflow-hidden">
                  <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  <div className="mt-4">
                    <h3 className="font-heading font-bold text-lg group-hover:text-accent transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-accent/60 text-sm uppercase tracking-wider">
                      {member.role}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TIMELINE ===== */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <Reveal>
            <SectionHeading
              subtitle="Our Journey"
              title="Key Milestones"
              highlight="Milestones"
              description="A look at the pivotal moments that shaped who we are today."
            />
          </Reveal>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-accent/20" />

            <div className="space-y-12">
              {milestones.map((milestone, i) => (
                <Reveal
                  key={milestone.year}
                  delay={i * 0.1}
                  direction={i % 2 === 0 ? 'left' : 'right'}
                >
                  <div
                    className={`relative grid md:grid-cols-2 gap-8 ${
                      i % 2 === 0 ? '' : 'md:direction-rtl'
                    }`}
                  >
                    <div
                      className={`${
                        i % 2 === 0
                          ? 'md:text-right md:pr-12'
                          : 'md:col-start-2 md:pl-12'
                      } pl-12 md:pl-0`}
                    >
                      <span className="text-accent font-heading font-bold text-2xl">
                        {milestone.year}
                      </span>
                      <h3 className="font-heading font-bold text-lg mt-1 mb-2">
                        {milestone.title}
                      </h3>
                      <p className="text-white/40 text-sm">{milestone.description}</p>
                    </div>

                    {/* Dot */}
                    <div className="absolute left-4 md:left-1/2 top-2 w-3 h-3 -translate-x-1/2 rounded-full bg-accent border-2 border-primary" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Ready to Work With <span className="gradient-text">Us</span>?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-white/50 text-lg max-w-xl mx-auto mb-10">
              Let&apos;s collaborate and create something that makes a lasting impression.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-10 py-4 bg-accent text-primary font-semibold uppercase tracking-[0.15em] text-sm hover:bg-accent-light transition-all duration-300 group"
            >
              Start a Conversation
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
