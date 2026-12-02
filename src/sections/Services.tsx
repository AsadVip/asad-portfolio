import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { siteData } from '../data/site';

interface ServicesProps {
  onSelectService?: (subject: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const darkTitleRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !darkTitleRef.current) return;

    let revertCtx: (() => void) | undefined;
    let cancelled = false;

    void Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        if (cancelled || !sectionRef.current || !darkTitleRef.current) return;
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
          /* Matches 00:07 -> 00:08 of video: SERVICES transitions from pale silver to crisp solid black */
          gsap.fromTo(
            darkTitleRef.current,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 78%',
                end: 'top 30%',
                scrub: 0.35,
              },
            }
          );
        }, sectionRef);
        revertCtx = () => ctx.revert();
      }
    );

    return () => {
      cancelled = true;
      revertCtx?.();
    };
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-heading"
      className="relative z-10 rounded-t-[2rem] bg-[#F4F4F1] pt-12 pb-20 text-[#111111] sm:rounded-t-[3.75rem] sm:pt-24 sm:pb-36"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
        {/* Centered Giant SERVICES Heading Matching 00:07–00:08 */}
        <div className="mb-8 text-center sm:mb-16">
          <h2
            id="services-heading"
            className="relative inline-block font-display text-[clamp(2.5rem,11vw,8rem)] leading-[0.9] font-black tracking-[-0.04em] uppercase"
          >
            <span className={prefersReducedMotion ? 'text-[#111111]' : 'block text-[#D4D4D8]'}>
              SERVICES
            </span>
            {!prefersReducedMotion && (
              <span
                ref={darkTitleRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 block text-[#111111]"
              >
                SERVICES
              </span>
            )}
          </h2>
        </div>

        {/* Numbered Editorial Rows Matching 00:08–00:09 */}
        <div className="divide-y divide-[#111111]/12 border-t border-b border-[#111111]/12">
          {siteData.services.map((service, idx) => (
            <motion.div
              key={service.number}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: prefersReducedMotion ? 0 : idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <a
                href="#contact"
                onClick={() => onSelectService?.(service.inquirySubject)}
                className="group flex flex-col gap-3 rounded-2xl px-1.5 py-6 transition-colors duration-200 hover:bg-black/[0.035] focus-visible:outline-2 focus-visible:outline-[#6D28D9] sm:flex-row sm:items-start sm:gap-8 sm:px-5 sm:py-10"
              >
                {/* Number + Mobile Tap Arrow Row */}
                <div className="flex items-center justify-between sm:w-20 sm:shrink-0 sm:block">
                  <span className="font-display text-3xl leading-none font-black tracking-[-0.04em] text-[#111111] transition-colors group-hover:text-[#6D28D9] sm:text-5xl">
                    {service.number}
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#111111]/20 bg-white text-[#111111] sm:hidden"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                {/* Service Title + Description + Deliverables */}
                <div className="flex-1">
                  <h3 className="font-display text-[17px] leading-snug font-black tracking-[-0.015em] text-[#111111] uppercase sm:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#444440] sm:mt-2 sm:text-base">
                    {service.summary}
                  </p>
                  <ul
                    aria-label={`${service.title} deliverables`}
                    className="mt-3 flex flex-wrap gap-1.5 sm:mt-3.5 sm:gap-2"
                  >
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-[#111111]/15 bg-white/85 px-2.5 py-1 text-[11px] font-medium text-[#222220] sm:px-3 sm:text-xs"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Desktop Action Arrow */}
                <div className="hidden self-center sm:flex">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#111111]/20 bg-white text-[#111111] transition-all duration-200 group-hover:border-[#111111] group-hover:bg-[#111111] group-hover:text-white"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
