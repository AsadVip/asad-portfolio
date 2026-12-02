import { ArrowUpRight, ImageIcon, Layers, Lock, Sparkles } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const stickyTopPx = 76 + index * 58;
  const isContain = project.mediaFit === 'contain';

  return (
    <article
      style={{ top: `${stickyTopPx}px` }}
      className="group relative mb-6 rounded-[1.5rem] border border-white/25 bg-[#0A0A0D] p-4 shadow-[0_-18px_48px_rgba(0,0,0,0.82)] transition-colors hover:border-white/40 sm:mb-8 sm:rounded-[2.5rem] sm:p-7 lg:sticky lg:mb-12 lg:p-8"
    >
      {/* Top Header Strip Inside Card */}
      <div className="flex flex-col gap-3.5 pb-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4 sm:pb-6">
        <div className="flex items-start gap-3 sm:items-center sm:gap-5">
          <span className="font-display text-2xl leading-none font-black tracking-[-0.04em] text-white sm:text-5xl">
            {project.number}
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-extrabold tracking-[0.18em] text-[#A855F7] uppercase sm:text-xs">
              {project.labelTop}
            </p>
            <h3 className="mt-0.5 font-display text-base leading-snug font-extrabold text-white sm:text-2xl">
              {project.title}
            </h3>
          </div>
        </div>

        {/* Action / Status Pill */}
        <div className="shrink-0">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/45 bg-white/[0.04] px-4 py-2 font-display text-[11px] font-extrabold tracking-[0.14em] text-white uppercase transition-all hover:border-[#EC4899] hover:bg-white hover:text-[#080808] sm:px-5 sm:text-xs"
            >
              <span>{project.statusLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : project.caseStudyUrl ? (
            <a
              href={project.caseStudyUrl}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/35 px-4 py-2 font-display text-[11px] font-extrabold tracking-[0.14em] text-white uppercase transition-colors hover:border-[#A855F7] sm:px-5 sm:text-xs"
            >
              <span>View Case Study</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span
              role="status"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-display text-[10px] font-bold tracking-[0.12em] text-[#D4D4DC] uppercase sm:min-h-10 sm:px-4 sm:text-[11px]"
            >
              {project.status === 'showcase' ? (
                <Sparkles className="h-3 w-3 text-[#EC4899] sm:h-3.5 sm:w-3.5" aria-hidden="true" />
              ) : (
                <Lock className="h-3 w-3 text-[#A855F7] sm:h-3.5 sm:w-3.5" aria-hidden="true" />
              )}
              <span>{project.statusLabel}</span>
            </span>
          )}
        </div>
      </div>

      {/* 3-Panel Bento Media Layout */}
      <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-12">
        {/* Left Wide Primary Preview Frame (8 cols) */}
        <div
          className={`relative overflow-hidden rounded-2xl border border-white/12 bg-[#0E0E12] sm:rounded-3xl lg:col-span-8 ${
            project.image
              ? isContain
                ? 'aspect-square sm:aspect-[16/10]'
                : 'aspect-[3/2] sm:aspect-[16/10]'
              : 'md:aspect-[16/10]'
          }`}
        >
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} preview`}
              width={1600}
              height={1066}
              loading="lazy"
              decoding="async"
              className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                isContain ? 'object-contain p-2 sm:p-3' : 'object-cover'
              }`}
            />
          ) : (
            <div
              className={`studio-grid-bg relative flex h-full w-full flex-col justify-between gap-4 bg-gradient-to-br ${project.accentTone} p-4 sm:p-7`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] text-white/90 uppercase sm:px-3 sm:text-[11px]">
                  <ImageIcon className="h-3 w-3 shrink-0 text-[#C084FC] sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                  <span>{project.category}</span>
                </span>

                {project.isEditablePlaceholder && (
                  <span className="rounded-full border border-[#A855F7]/40 bg-[#A855F7]/15 px-2.5 py-1 text-[10px] font-bold tracking-[0.1em] text-[#E9D5FF] uppercase sm:px-3">
                    Screenshot Slot
                  </span>
                )}
              </div>

              <div className="my-auto">
                <p className="max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
                  {project.description}
                </p>
                <p className="mt-2.5 break-all text-xs text-[#A5A5A5]">
                  Drop screenshot at{' '}
                  <code className="rounded bg-black/50 px-1.5 py-0.5 font-mono text-[11px] text-[#E9D5FF]">
                    {project.placeholderPath}
                  </code>
                </p>
              </div>

              <ul
                aria-label={`${project.title} stack`}
                className="flex flex-wrap gap-1.5 border-t border-white/10 pt-3 sm:gap-2 sm:pt-3.5"
              >
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-white/15 bg-black/45 px-2.5 py-1 text-[11px] font-medium text-white/90 sm:px-3 sm:text-xs"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Right Stacked Detail Panels (4 cols) */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-4 lg:grid-cols-1 lg:grid-rows-2">
          {[0, 1].map((slotIdx) => {
            const detailImg = project.detailImages?.[slotIdx];
            const detailLabel = project.detailNotes[slotIdx];
            return (
              <div
                key={detailLabel}
                className={`relative overflow-hidden rounded-2xl border border-white/12 bg-[#141419] sm:rounded-3xl ${
                  detailImg ? 'aspect-square lg:aspect-auto' : 'min-h-[7rem] sm:min-h-[8.5rem]'
                }`}
              >
                {detailImg ? (
                  <img
                    src={detailImg}
                    alt={`${project.title} campaign ${slotIdx + 2}`}
                    width={1200}
                    height={1200}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain bg-[#0E0E12] p-1.5 transition-transform duration-500 group-hover:scale-105 sm:p-2"
                  />
                ) : (
                  <div className="flex h-full flex-col justify-between bg-gradient-to-br from-white/[0.05] to-transparent p-3.5 sm:p-5">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-white/12 bg-black/40 text-[#C084FC] sm:h-8 sm:w-8 sm:rounded-xl">
                        <Layers className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[10px] text-white/45 sm:text-[11px]">
                        {project.number}.{slotIdx + 1}
                      </span>
                    </div>
                    <div className="mt-3 sm:mt-4">
                      <p className="font-display text-xs leading-snug font-bold text-white sm:text-sm">
                        {detailLabel}
                      </p>
                      <p className="mt-0.5 text-[10px] text-[#A5A5A5] sm:text-[11px]">
                        {project.category}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Clean Description + Stack Footer Strip for Projects With Real Visuals */}
      {project.image && (
        <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-4 sm:mt-5 sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:pt-5">
          <p className="max-w-2xl text-xs leading-relaxed text-[#B5B5BD] sm:text-sm">
            {project.description}
          </p>
          <ul
            aria-label={`${project.title} technologies`}
            className="flex shrink-0 flex-wrap gap-1.5 sm:justify-end sm:gap-2"
          >
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-white/90 sm:px-3 sm:text-xs"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}
