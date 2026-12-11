import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, FolderCode, Maximize2, X } from 'lucide-react';
import { GitHubIcon } from '../components/Icons';
import { PROJECTS, type ProjectScreenshot } from '../data/projects';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug);
  const [activeShot, setActiveShot] = useState<ProjectScreenshot | null>(null);

  if (!project) {
    return (
      <main className="min-h-screen pt-32 pb-24 px-4 flex flex-col items-center justify-center text-center">
        <h1 className="text-3xl font-bold text-white">Project not found</h1>
        <p className="mt-3 text-zinc-400">
          That case study does not exist in the archive.
        </p>
        <Link
          to="/projects"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-white text-black px-6 py-2.5 text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all projects</span>
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-28 pb-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All projects</span>
        </Link>

        {/* Asymmetric 2-Column Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.35fr)_minmax(20rem,0.65fr)] gap-8 lg:gap-12 items-center">
          <div className="rounded-[2rem] overflow-hidden border border-white/10 bg-zinc-950 aspect-[16/10]">
            <img
              src={project.previewImage}
              alt={`${project.title} dashboard preview`}
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
              {project.eyebrow}
            </span>
            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              {project.title}
            </h1>
            <p className="mt-4 text-sm sm:text-base leading-7 text-zinc-400">
              {project.summary}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.badges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-zinc-200"
                >
                  {badge}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white text-black hover:bg-zinc-200 px-6 py-3 text-sm font-semibold transition-colors"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>View source</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-mono text-zinc-200">
                  <FolderCode className="w-4 h-4" />
                  <span>{project.sourceLabel ?? 'Local Workspace Build'}</span>
                </span>
              )}

              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] hover:border-white/35 hover:bg-white/[0.09] px-6 py-3 text-sm font-semibold text-white transition-all"
                >
                  <span>Live Dashboard</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Section Anchor Bar */}
        <nav
          aria-label="Case study sections"
          className="mt-14 border-y border-white/10 py-4 flex flex-wrap items-center gap-6 font-mono text-xs uppercase tracking-[0.16em] text-zinc-400"
        >
          <a href="#overview" className="hover:text-white transition-colors">
            Overview
          </a>
          {project.dashboardGallery && project.dashboardGallery.length > 0 && (
            <a href="#dashboards" className="hover:text-white transition-colors">
              Dashboards
            </a>
          )}
          <a href="#tech-stack" className="hover:text-white transition-colors">
            Tech stack
          </a>
          <a href="#architecture" className="hover:text-white transition-colors">
            Architecture
          </a>
          <a href="#workflow" className="hover:text-white transition-colors">
            Workflow
          </a>
        </nav>

        {/* What It Does (01, 02, 03) */}
        <section id="overview" className="py-16">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-8">
            What it does
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.highlights.map((item) => (
              <div
                key={item.number}
                className="p-6 rounded-2xl border border-white/10 bg-white/[0.025]"
              >
                <span className="font-mono text-xs font-semibold text-zinc-600">
                  {item.number}
                </span>
                <h3 className="mt-3 text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-6 text-zinc-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Problem Statement & Solution Idea */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-7 rounded-3xl border border-white/10 bg-zinc-950">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
                PROBLEM STATEMENT
              </span>
              <p className="mt-3 text-sm sm:text-base leading-7 text-zinc-300">
                {project.problemStatement}
              </p>
            </div>

            <div className="p-7 rounded-3xl border border-white/10 bg-zinc-950">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
                THE IDEA
              </span>
              <p className="mt-3 text-sm sm:text-base leading-7 text-zinc-300">
                {project.solutionIdea}
              </p>
            </div>
          </div>
        </section>

        {/* Dashboard Screenshots Gallery */}
        {project.dashboardGallery && project.dashboardGallery.length > 0 && (
          <section id="dashboards" className="py-14 border-t border-white/10">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
              UI &amp; TELEMETRY
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-white mb-8">
              Dashboard Views
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.dashboardGallery.map((shot) => (
                <article
                  key={shot.image}
                  className="group rounded-3xl border border-white/10 bg-zinc-950 overflow-hidden hover:border-white/25 transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setActiveShot(shot)}
                    aria-label={`Expand ${shot.title}`}
                    className="relative w-full aspect-[16/10] bg-black overflow-hidden border-b border-white/10 block text-left"
                  >
                    <img
                      src={shot.image}
                      alt={shot.title}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/80 backdrop-blur-md px-3 py-1 font-mono text-[0.65rem] text-white">
                      <Maximize2 className="w-3 h-3" />
                      <span>Expand</span>
                    </span>
                  </button>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-white">{shot.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-zinc-400">
                      {shot.caption}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Tech Stack */}
        <section id="tech-stack" className="py-14 border-t border-white/10">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-8">
            Tech stack
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.techGroups.map((group) => (
              <div
                key={group.category}
                className="p-6 rounded-2xl border border-white/10 bg-white/[0.025]"
              >
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400 mb-4">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-black/50 px-3 py-1.5 text-sm text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Architecture */}
        <section id="architecture" className="py-14 border-t border-white/10">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-6">
            System architecture
          </h2>
          <div className="space-y-3">
            {project.architecture.map((line, i) => (
              <div
                key={line}
                className="flex items-start gap-4 p-5 rounded-2xl border border-white/10 bg-zinc-950"
              >
                <span className="font-mono text-xs font-semibold text-zinc-500 mt-1">
                  ↳ 0{i + 1}
                </span>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">{line}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Core Workflow */}
        <section id="workflow" className="py-14 border-t border-white/10">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-6">
            Core workflow
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {project.workflow.map((step, index) => (
              <div
                key={step}
                className="p-5 rounded-2xl border border-white/10 bg-white/[0.025] flex items-start gap-4"
              >
                <span className="font-mono text-sm font-semibold text-zinc-500">
                  0{index + 1}
                </span>
                <p className="text-sm leading-6 text-zinc-300">{step}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {activeShot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeShot.title}
          onClick={() => setActiveShot(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full rounded-2xl border border-white/15 bg-zinc-950 p-3 sm:p-4 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 pb-3 px-1">
              <p className="font-mono text-xs sm:text-sm text-zinc-200 truncate">
                {activeShot.title}
              </p>
              <button
                type="button"
                onClick={() => setActiveShot(null)}
                aria-label="Close dashboard preview"
                className="p-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/15 text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={activeShot.image}
              alt={activeShot.title}
              className="w-full max-h-[80vh] object-contain rounded-xl bg-black"
            />
          </div>
        </div>
      )}
    </main>
  );
}
