import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, FolderCode } from 'lucide-react';
import { GitHubIcon } from './Icons';
import type { ProjectItem } from '../data/projects';

interface ProjectCardProps {
  project: ProjectItem;
  variant?: 'overlay' | 'archive';
}

export function ProjectCard({ project, variant = 'overlay' }: ProjectCardProps) {
  if (variant === 'archive') {
    return (
      <article className="group flex flex-col rounded-[1.75rem] border border-white/10 bg-zinc-950 overflow-hidden hover:border-white/25 transition-all duration-300">
        <Link
          to={`/projects/${project.slug}`}
          className="relative aspect-[16/9] w-full overflow-hidden bg-black block border-b border-white/5"
        >
          <img
            src={project.previewImage}
            alt={`${project.title} architecture preview`}
            className="w-full h-full object-cover opacity-85 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-black/75 border border-white/15 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-colors"
          >
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </Link>

        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                {project.eyebrow}
              </span>
              <span className="font-mono text-[0.68rem] text-zinc-600">{project.year}</span>
            </div>

            <Link to={`/projects/${project.slug}`} className="block">
              <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-zinc-200 transition-colors">
                {project.title}
              </h3>
            </Link>

            <p className="mt-2.5 text-sm leading-6 text-zinc-400 line-clamp-3">
              {project.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.badges.slice(0, 4).map((badge) => (
                <span
                  key={badge}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-zinc-200"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/5 flex flex-wrap items-center gap-2.5">
            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-white text-black hover:bg-zinc-200 px-4 py-2 text-xs font-semibold transition-colors"
            >
              <span>View details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.08] px-4 py-2 text-xs font-medium text-zinc-200 transition-all"
              >
                <GitHubIcon className="w-3.5 h-3.5" />
                <span>Source</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-2 text-xs font-mono text-zinc-400">
                <FolderCode className="w-3.5 h-3.5" />
                <span>{project.sourceLabel ?? 'Local Build'}</span>
              </span>
            )}

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-mono text-zinc-300 hover:text-white px-2 py-1 transition-colors"
              >
                <span>Demo</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group relative flex flex-col justify-end overflow-hidden rounded-[1.75rem] border border-white/10 bg-zinc-950 min-h-[24.5rem] hover:border-white/25 transition-all duration-300">
      <img
        src={project.previewImage}
        alt={`${project.title} preview`}
        className="absolute inset-x-0 top-0 h-[62%] w-full object-cover object-top opacity-70 group-hover:scale-105 group-hover:opacity-85 transition-all duration-700 [mask-image:linear-gradient(to_bottom,black_35%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-t from-black from-40% via-black/90 via-65% to-black/15"
      />

      <div className="relative z-20 flex flex-col justify-end p-6 sm:p-7">
        <span className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-zinc-400">
          {project.eyebrow}
        </span>

        <h3 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-white">
          {project.title}
        </h3>

        <p className="mt-2.5 text-sm leading-6 text-zinc-300 line-clamp-3">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.badges.slice(0, 4).map((badge) => (
            <span
              key={badge}
              className="rounded-md border border-white/10 bg-black/45 px-2.5 py-1 text-xs font-semibold text-zinc-100 backdrop-blur-sm"
            >
              {badge}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-white text-black hover:bg-zinc-200 px-4 py-2 text-xs font-semibold transition-colors"
          >
            <span>View details</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>

          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 backdrop-blur-sm hover:border-white/30 hover:bg-white/[0.08] px-4 py-2 text-xs font-medium text-zinc-100 transition-all"
            >
              <GitHubIcon className="w-3.5 h-3.5" />
              <span>Source</span>
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/40 backdrop-blur-sm px-3.5 py-2 text-xs font-mono text-zinc-300">
              <FolderCode className="w-3.5 h-3.5" />
              <span>{project.sourceLabel ?? 'Local Build'}</span>
            </span>
          )}

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-mono text-zinc-200 hover:text-white px-2 py-1 transition-colors"
            >
              <span>Demo</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
