import { motion, useReducedMotion } from 'motion/react';

interface SectionHeadingProps {
  headingId: string;
  eyebrow: string;
  outlineTitle: string;
  title: string;
  description?: string;
  theme?: 'dark' | 'light';
}

export function SectionHeading({
  headingId,
  eyebrow,
  outlineTitle,
  title,
  description,
  theme = 'dark',
}: SectionHeadingProps) {
  const prefersReducedMotion = useReducedMotion();
  const isLight = theme === 'light';

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative mb-12 sm:mb-16 lg:mb-20"
    >
      {/* Monumental Outlined Display Title — Fluidly scaled to never clip at 360px */}
      <div aria-hidden="true" className="overflow-hidden">
        <span
          className={`block font-display text-[clamp(2.35rem,10.5vw,8.5rem)] leading-[0.9] font-bold tracking-[-0.04em] uppercase ${
            isLight ? 'editorial-outline-light' : 'editorial-outline-dark'
          }`}
        >
          {outlineTitle}
        </span>
      </div>

      {/* Foreground Structured Header Row */}
      <div
        className={`mt-4 flex flex-col gap-4 border-t pt-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12 ${
          isLight ? 'border-[#111111]/15' : 'border-white/10'
        }`}
      >
        <div className="max-w-2xl">
          <p
            className={`mb-2.5 text-xs font-semibold tracking-[0.22em] uppercase ${
              isLight ? 'text-[#6D28D9]' : 'text-[#A78BFA]'
            }`}
          >
            {eyebrow}
          </p>
          <h2
            id={headingId}
            className={`font-display text-[clamp(1.65rem,3.8vw,3rem)] leading-[1.08] font-bold tracking-[-0.025em] ${
              isLight ? 'text-[#111111]' : 'text-white'
            }`}
          >
            {title}
          </h2>
        </div>

        {description && (
          <p
            className={`max-w-md text-sm leading-relaxed sm:text-base ${
              isLight ? 'text-[#3F3F3B]' : 'text-[#A5A5A5]'
            }`}
          >
            {description}
          </p>
        )}
      </div>
    </motion.div>
  );
}
