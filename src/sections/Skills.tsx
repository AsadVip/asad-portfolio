import { Download, Eye } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { ResumeModal } from '../components/ResumeModal';
import { siteData } from '../data/site';

export function Skills() {
  const prefersReducedMotion = useReducedMotion();
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-white/10 bg-[#050505] py-14 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:mb-12 sm:flex-row sm:items-end sm:gap-4">
          <div>
            <p className="text-[11px] font-bold tracking-[0.2em] text-[#A855F7] uppercase sm:text-xs">
              TECHNICAL &amp; CREATIVE STACK
            </p>
            <h2
              id="skills-heading"
              className="mt-1.5 font-display text-2xl font-black tracking-[-0.03em] text-white uppercase sm:mt-2 sm:text-4xl"
            >
              Capabilities &amp; Tooling
            </h2>
          </div>
          <p className="max-w-md text-xs text-[#A5A5A5] sm:text-sm">
            Grouped by practical discipline — zero arbitrary percentage bars.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
          {siteData.skills.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.42,
                delay: prefersReducedMotion ? 0 : idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col justify-between rounded-2xl border border-white/15 bg-[#0D0D10] p-5 sm:rounded-3xl sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                  <h3 className="font-display text-lg font-extrabold tracking-tight text-white uppercase sm:text-xl">
                    {group.category}
                  </h3>
                  <span className="font-display text-xs font-extrabold tracking-[0.2em] text-[#A855F7]">
                    {group.index}
                  </span>
                </div>
                <p className="mt-3.5 text-sm leading-relaxed text-[#A5A5A5]">{group.summary}</p>
              </div>

              <ul
                aria-label={`${group.category} capabilities`}
                className="mt-5 flex flex-wrap gap-2"
              >
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-white/12 bg-[#16161B] px-3.5 py-1.5 text-xs font-medium text-white/90"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Resume Showcase & Download Card */}
        <motion.div
          id="resume"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 rounded-2xl border border-white/15 bg-[#0D0D10] p-6 sm:mt-8 sm:rounded-3xl sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold tracking-[0.2em] text-[#A855F7] uppercase">
                CURRICULUM VITAE &middot; PDF
              </p>
              <h3 className="mt-1.5 font-display text-xl font-black tracking-tight text-white uppercase sm:text-2xl">
                {siteData.resume.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A5A5A5]">
                {siteData.resume.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={siteData.resume.pdfUrl}
                download={siteData.resume.downloadFileName}
                className="pill-cta-vivid inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-3 font-display text-xs font-extrabold tracking-[0.14em] text-white uppercase transition-transform duration-200 hover:-translate-y-0.5"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>

              <button
                type="button"
                onClick={() => setResumeModalOpen(true)}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.04] px-6 py-3 font-display text-xs font-extrabold tracking-[0.14em] text-white uppercase transition-colors hover:border-[#A855F7] hover:bg-white/[0.09]"
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                <span>Preview Resume</span>
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 border-t border-white/10 pt-6 sm:grid-cols-2">
            {siteData.resume.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-[#141419] px-4 py-3.5"
              >
                <p className="text-[11px] font-bold tracking-[0.16em] text-[#C084FC] uppercase">
                  {item.label}
                </p>
                <p className="mt-1 text-sm font-medium text-white/90">{item.value}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <ResumeModal open={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
    </section>
  );
}
