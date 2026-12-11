import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  Brain,
  Briefcase,
  Calendar,
  Check,
  Cloud,
  Code,
  Copy,
  Cpu,
  Database,
  GraduationCap,
  Layers,
  Layout,
  Mail,
  MapPin,
  Maximize2,
  Phone,
  Server,
  ShieldCheck,
  Sparkles,
  Star,
  Terminal,
  X,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/Icons';
import { TechMarquee } from '../components/TechMarquee';
import { ProjectCard } from '../components/ProjectCard';
import {
  CERTIFICATIONS,
  EDUCATION_ITEMS,
  ENGINEERING_PILLARS,
  EXPERIENCE_ITEMS,
  FEATURED_HIGHLIGHTS,
  PROFILE,
  SKILL_CATEGORIES,
} from '../data/profile';
import { PROJECTS } from '../data/projects';

const SKILL_ICONS = {
  cloud: Cloud,
  brain: Brain,
  server: Server,
  layout: Layout,
  database: Database,
  terminal: Terminal,
} as const;

const PILLAR_ICONS = {
  shield: ShieldCheck,
  cpu: Cpu,
  layers: Layers,
} as const;

const CERT_ICONS = {
  cloud: Cloud,
  sparkles: Sparkles,
  code: Code,
  award: Award,
} as const;

export function HomePage() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [activeCertPreview, setActiveCertPreview] = useState<{
    title: string;
    src: string;
  } | null>(null);

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const topHighlights = FEATURED_HIGHLIGHTS.slice(0, 2);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <main>
      {/* 1. HERO SECTION */}
      <section
        id="home"
        className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden pt-24 pb-20 px-4"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-900/25 via-black to-black"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#ffffff15_1px,transparent_1px),linear-gradient(to_bottom,#ffffff15_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="container mx-auto max-w-4xl flex flex-col items-center text-center"
        >
          <a
            href="#certifications"
            className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/[0.06] hover:border-white/40 hover:bg-white/[0.1] px-4 py-1.5 font-mono text-[0.7rem] tracking-[0.16em] text-white mb-7 transition-all shadow-[0_0_24px_rgba(255,255,255,0.08)]"
          >
            <img
              src="/aws-saa-badge.png"
              alt="AWS Certified Solutions Architect Badge"
              className="w-5 h-5 object-contain"
            />
            <span>{PROFILE.eyebrow}</span>
          </a>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white">
            {PROFILE.name}
            <span className="text-zinc-600">.</span>
          </h1>

          <p className="mt-3 font-mono text-xs sm:text-sm tracking-[0.16em] text-zinc-500">
            @{PROFILE.handle} • SRM University-AP • {PROFILE.location}
          </p>

          <h2 className="mt-6 text-lg md:text-2xl font-medium text-zinc-300 max-w-3xl">
            {PROFILE.tagline}
          </h2>

          <p className="mt-4 max-w-2xl text-sm md:text-base leading-relaxed text-zinc-400">
            {PROFILE.bio}
          </p>

          {/* Primary CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8 w-full sm:w-auto">
            <a
              href="#projects"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white text-black hover:bg-zinc-200 px-7 py-3 text-sm font-semibold transition-colors"
            >
              <span>Explore Work</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <Link
              to="/featured"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.08] px-7 py-3 text-sm font-medium text-white transition-all"
            >
              <span>Featured Highlights</span>
            </Link>

            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-zinc-400 hover:text-white transition-colors"
            >
              <span>Contact Me</span>
            </a>
          </div>

          {/* Direct GitHub & LinkedIn Links */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-6">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.08] px-4 py-2 text-xs font-mono text-zinc-300 hover:text-white transition-all"
            >
              <GitHubIcon className="w-3.5 h-3.5" />
              <span>github.com/{PROFILE.githubUsername}</span>
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.08] px-4 py-2 text-xs font-mono text-zinc-300 hover:text-white transition-all"
            >
              <LinkedInIcon className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>

        <a
          href="#experience"
          aria-label="Scroll down to experience"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 p-2.5 rounded-full border border-white/10 text-zinc-500 hover:text-white hover:border-white/25 transition-colors animate-bounce"
        >
          <ArrowDown className="w-4 h-4" />
        </a>
      </section>

      {/* 2. TECH MARQUEE */}
      <TechMarquee />

      {/* 3. EXPERIENCE & JOURNEY TIMELINE */}
      <section id="experience" className="py-28 md:py-32 relative px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
              INTERNSHIPS &amp; ENGINEERING
            </span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight text-white">
              Experience
            </h2>
            <p className="mt-3 text-sm md:text-base text-zinc-400 max-w-xl mx-auto">
              Virtual internships, international mobility exchange, and hands-on engineering across cloud, AI, and systems.
            </p>
          </motion.div>

          <div className="relative max-w-3xl mx-auto">
            <div
              aria-hidden="true"
              className="hidden md:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent"
            />

            <div className="space-y-10">
              {EXPERIENCE_ITEMS.map((item, index) => {
                const isEven = index % 2 === 0;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    className={`relative flex flex-col md:flex-row ${
                      isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                    } items-center gap-6`}
                  >
                    <div className="w-full md:w-[calc(50%-1.5rem)]">
                      <div className="p-6 rounded-2xl bg-zinc-900/30 border border-white/5 hover:border-white/15 transition-colors">
                        <div className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400 mb-3">
                          <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                          <span>{item.period}</span>
                        </div>
                        <h3 className="text-lg md:text-xl font-bold text-white leading-snug">
                          {item.title}
                        </h3>
                        <div className="mt-2 flex items-center gap-2 text-xs font-medium text-zinc-300">
                          <Briefcase className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                          <span>{item.organization}</span>
                        </div>
                        <div className="mt-1 flex items-center gap-2 text-xs font-mono text-zinc-500">
                          <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                          <span>{item.subline}</span>
                        </div>
                        <div className="mt-4 p-3.5 rounded-xl bg-black/50 border border-white/5 text-sm leading-relaxed text-zinc-400">
                          {item.summary}
                        </div>
                      </div>
                    </div>

                    <div
                      aria-hidden="true"
                      className="hidden md:flex items-center justify-center w-4 h-4 rounded-full bg-black border-2 border-white z-10 shrink-0"
                    />

                    <div className="hidden md:block md:w-[calc(50%-1.5rem)]" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. SELECTED PROJECTS */}
      <section id="projects" className="relative py-28 md:py-36 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mb-14"
          >
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
              SELECTED WORK
            </span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight text-white">
              Projects built to matter.
            </h2>
            <p className="mt-4 text-base md:text-lg text-zinc-400">
              Cloud infrastructure automation, self-healing Kubernetes agents, deep learning tools, and full-stack software — with full source code and architecture breakdowns.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 xl:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} variant="overlay" />
            ))}
          </div>

          <div className="mt-14 flex justify-center">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.08] px-7 py-3 text-sm font-medium text-white transition-all"
            >
              <span>See all {PROJECTS.length} projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. FEATURED WORK BAND */}
      <section className="py-24 bg-zinc-900/30 border-y border-white/5 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                <Star className="w-3.5 h-3.5 text-zinc-400" />
                <span>HIGHLIGHTS</span>
              </div>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-white">
                Featured Work
              </h2>
              <p className="mt-2 text-sm md:text-base text-zinc-400 max-w-xl">
                Deep-dive architecture spotlights from my cloud FinOps and Kubernetes AIOps systems.
              </p>
            </div>

            <Link
              to="/featured"
              className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-white/15 bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.08] px-5 py-2.5 text-sm font-medium text-white transition-all"
            >
              <span>View All Featured</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {topHighlights.map((item) => (
              <article
                key={item.slug}
                className="group rounded-3xl border border-white/10 bg-zinc-950 overflow-hidden hover:border-white/25 transition-all"
              >
                <Link
                  to={`/projects/${item.projectSlug}`}
                  className="relative aspect-[16/9] block overflow-hidden bg-black"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent"
                  />
                </Link>

                <div className="p-6 sm:p-7">
                  <span className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                    {item.eyebrow}
                  </span>
                  <h3 className="mt-2 text-xl sm:text-2xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-zinc-400">
                    {item.excerpt}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    <Link
                      to={`/projects/${item.projectSlug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-zinc-300 transition-colors"
                    >
                      <span>Read Case Study</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>

                    {item.githubUrl && (
                      <a
                        href={item.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
                      >
                        <GitHubIcon className="w-3.5 h-3.5" />
                        <span>Repository</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TECHNICAL SKILLS */}
      <section id="skills" className="py-28 md:py-32 bg-zinc-950/50 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="max-w-2xl mb-14">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
              CAPABILITIES
            </span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight text-white">
              Technical Skills
            </h2>
            <p className="mt-3 text-base text-zinc-400">
              Technologies across my AWS Solutions Architect Associate certification, Meta Full Stack Specialization, Google Cloud GenAI internship, and GitHub repositories.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {SKILL_CATEGORIES.map((category, idx) => {
              const Icon = SKILL_ICONS[category.iconName];
              const colSpan =
                idx < 3
                  ? 'lg:col-span-2'
                  : idx === 3
                    ? 'lg:col-span-3'
                    : 'md:col-span-2 lg:col-span-3';
              return (
                <div
                  key={category.id}
                  className={`${colSpan} p-6 rounded-3xl bg-zinc-900/20 border border-white/5 hover:border-white/10 hover:bg-zinc-900/40 transition-all`}
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div className="p-2.5 rounded-xl bg-white/5 text-white">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">{category.title}</h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 text-sm rounded-lg bg-white/5 text-zinc-300 border border-white/5 hover:bg-white/10 hover:text-white transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. EDUCATION & ENGINEERING FOCUS */}
      <section id="education" className="py-24 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight gradient-text">
              Education &amp; Engineering Focus
            </h2>
            <p className="mt-3 text-sm md:text-base text-zinc-400">
              Academic foundation across SRM University, AP and INTI International University, paired with core architecture standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {EDUCATION_ITEMS.map((edu) => (
              <div
                key={edu.institution}
                className="bg-card border border-zinc-800 rounded-xl p-6 hover:border-zinc-700 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400">
                    <GraduationCap className="w-4 h-4 text-zinc-300 shrink-0" />
                    <span>{edu.institution}</span>
                  </span>
                  <span className="font-mono text-xs text-zinc-500 shrink-0">{edu.period}</span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-white">{edu.degree}</h3>
                  <span className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-0.5 font-mono text-xs font-semibold text-white">
                    {edu.cgpa}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {edu.details}
                </p>
              </div>
            ))}
          </div>

          <div className="mb-10 flex flex-wrap items-center justify-center gap-2.5">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500 mr-1">
              Languages:
            </span>
            {PROFILE.languages.map((lang) => (
              <span
                key={lang}
                className="rounded-full border border-zinc-800 bg-card px-3.5 py-1 font-mono text-xs text-zinc-300"
              >
                {lang}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ENGINEERING_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.iconName];
              return (
                <div
                  key={pillar.title}
                  className="bg-card border border-zinc-800 rounded-xl p-6 flex flex-col justify-between text-center hover:border-zinc-700 transition-colors"
                >
                  <div>
                    <div className="w-14 h-14 mx-auto rounded-2xl border border-zinc-700 bg-zinc-950 flex items-center justify-center text-white mb-5">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="block font-mono text-[0.65rem] uppercase tracking-[0.2em] text-zinc-500">
                      {pillar.eyebrow}
                    </span>
                    <h3 className="mt-2 font-mono text-lg font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-zinc-800/80 font-mono text-xs text-zinc-500">
                    {pillar.year}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. CERTIFICATIONS */}
      <section id="certifications" className="py-24 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight gradient-text">
              Certifications
            </h2>
            <p className="mt-3 text-sm md:text-base text-zinc-400">
              Verified credentials across AWS Cloud Architecture, Meta Full Stack Engineering, SmartBridge Google Cloud GenAI, and INTI Semester Abroad.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CERTIFICATIONS.map((cert) => {
              const Icon = CERT_ICONS[cert.iconName];
              const isHighlighted = Boolean(cert.featured);
              return (
                <article
                  key={cert.title}
                  className={`group relative rounded-2xl overflow-hidden flex flex-col justify-between transition-all ${
                    isHighlighted
                      ? 'bg-gradient-to-b from-zinc-900/90 to-zinc-950 border border-white/30 shadow-[0_0_32px_rgba(255,255,255,0.06)] hover:border-white/50'
                      : 'bg-card border border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  <div>
                    {/* Visible Certificate Picture Block */}
                    <button
                      type="button"
                      onClick={() =>
                        setActiveCertPreview({
                          title: cert.title,
                          src: cert.certificateImage,
                        })
                      }
                      aria-label={`View full ${cert.title} certificate`}
                      className="relative w-full aspect-[16/11] overflow-hidden bg-zinc-950 p-3 border-b border-white/10 block text-left"
                    >
                      <img
                        src={cert.certificateImage}
                        alt={`${cert.title} official certificate`}
                        className="w-full h-full object-contain rounded-lg group-hover:scale-[1.02] transition-transform duration-500"
                      />

                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/80 backdrop-blur-md px-3 py-1 font-mono text-[0.65rem] text-white shadow-lg">
                        <Maximize2 className="w-3 h-3" />
                        <span>Expand</span>
                      </span>
                    </button>

                    {/* Matching Credential Info */}
                    <div className="p-6">
                      {(isHighlighted || cert.badgeImage) && (
                        <div className="mb-4 flex items-center justify-between gap-3">
                          {isHighlighted && (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-white text-black px-3 py-1 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.14em]">
                              <Star className="w-3 h-3 fill-black" />
                              <span>Featured Credential</span>
                            </span>
                          )}
                          {cert.badgeImage && (
                            <img
                              src={cert.badgeImage}
                              alt="AWS Certified Solutions Architect Credly Badge"
                              className="w-12 h-12 object-contain drop-shadow-[0_0_14px_rgba(59,130,246,0.35)]"
                            />
                          )}
                        </div>
                      )}

                      <div className="flex items-center gap-2.5 mb-2">
                        <span
                          className={`p-1.5 rounded-lg border ${
                            isHighlighted
                              ? 'border-white/25 bg-white/10 text-white'
                              : 'border-zinc-700 bg-zinc-950 text-zinc-300'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-zinc-500">
                          {cert.eyebrow}
                        </span>
                      </div>

                      <h3 className="mt-2 font-mono text-lg font-semibold text-white">
                        {cert.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                        {cert.description}
                      </p>
                      {cert.credentialId && (
                        <p className="mt-3 font-mono text-[0.7rem] text-zinc-500">
                          ID: {cert.credentialId}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-zinc-800/80 flex items-center justify-between gap-2 font-mono text-xs text-zinc-500">
                    <span>{cert.year}</span>
                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-zinc-300 hover:text-white transition-colors"
                      >
                        <span>Verify</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Certificate Zoom */}
      {activeCertPreview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeCertPreview.title}
          onClick={() => setActiveCertPreview(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-2xl border border-white/15 bg-zinc-950 p-3 sm:p-4 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 pb-3 px-1">
              <p className="font-mono text-xs sm:text-sm text-zinc-200 truncate">
                {activeCertPreview.title}
              </p>
              <button
                type="button"
                onClick={() => setActiveCertPreview(null)}
                aria-label="Close certificate preview"
                className="p-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/15 text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={activeCertPreview.src}
              alt={activeCertPreview.title}
              className="w-full max-h-[80vh] object-contain rounded-xl bg-white"
            />
          </div>
        </div>
      )}

      {/* 9. CONTACT SECTION (GLASSMORPHIC SPOTLIGHT) */}
      <section id="contact" className="relative overflow-hidden py-28 md:py-36 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-950/80 p-7 sm:p-10 md:p-14 text-center backdrop-blur-xl shadow-2xl">
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-px w-full bg-gradient-to-r from-transparent via-white/25 to-transparent"
            />
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-white/5 blur-3xl pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-white/5 blur-3xl pointer-events-none"
            />

            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
              CONTACT
            </span>

            <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              Let&apos;s work together.
            </h2>

            <p className="mt-4 text-sm sm:text-base text-zinc-400 max-w-xl mx-auto">
              Open to cloud, DevOps, AI engineering, and full-stack software opportunities. Feel free to reach out directly or explore my repositories.
            </p>

            <div className="mt-4 inline-flex items-center justify-center gap-2 font-mono text-xs text-zinc-500">
              <MapPin className="w-3.5 h-3.5 text-zinc-400" />
              <span>{PROFILE.location}</span>
            </div>

            {/* Primary Email & Phone Row */}
            <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
              <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-black/60 px-5 py-3">
                <Mail className="w-4 h-4 text-zinc-400 shrink-0" />
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-mono text-xs sm:text-sm text-zinc-200 hover:text-white transition-colors"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  aria-label="Copy email address"
                  className="ml-1 p-1.5 rounded-full bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-colors"
                  title="Copy email address"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-black/60 px-5 py-3">
                <Phone className="w-4 h-4 text-zinc-400 shrink-0" />
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="font-mono text-xs sm:text-sm text-zinc-200 hover:text-white transition-colors"
                >
                  {PROFILE.phone}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="ml-1 p-1.5 rounded-full bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-colors"
                  title="Copy phone number"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            {/* Social Links Row */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.08] px-5 py-3 text-sm font-medium text-white transition-all"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>GitHub (@{PROFILE.githubUsername})</span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.08] px-5 py-3 text-sm font-medium text-white transition-all"
              >
                <LinkedInIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>

            <p className="mt-8 font-mono text-[0.7rem] text-zinc-600">
              © {new Date().getFullYear()} {PROFILE.name} (@{PROFILE.handle})
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
