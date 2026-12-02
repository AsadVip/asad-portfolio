import {
  ArrowUpRight,
  Code2,
  Download,
  Globe,
  Layers,
  Megaphone,
  Palette,
  Stethoscope,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { siteData } from '../data/site';

const capabilityIcons = [Globe, Code2, Stethoscope, Layers, Megaphone, Palette];
const cardIcons = [Code2, Layers, Megaphone, Palette];

export function About() {
  const prefersReducedMotion = useReducedMotion();
  const aboutCenterRef = useRef<HTMLDivElement | null>(null);
  const solidTitleRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion || !aboutCenterRef.current || !solidTitleRef.current) return;

    let revertCtx: (() => void) | undefined;
    let cancelled = false;

    void Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        if (cancelled || !aboutCenterRef.current || !solidTitleRef.current) return;
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
          gsap.fromTo(
            solidTitleRef.current,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              ease: 'none',
              scrollTrigger: {
                trigger: aboutCenterRef.current,
                start: 'top 80%',
                end: 'top 35%',
                scrub: 0.35,
              },
            }
          );
        }, aboutCenterRef);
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
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-x-clip bg-black pt-2 pb-16 sm:pt-8 sm:pb-28 lg:pb-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Core Capabilities Strip — Clean 2x3 Grid on Mobile, 6-Col on Desktop */}
        <div className="mb-6 border-t border-white/10 pt-6 sm:mb-10 sm:pt-8">
          <ul
            aria-label="Core studio capabilities and services"
            className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6"
          >
            {siteData.capabilityStrip.map((item, idx) => {
              const IconComp = capabilityIcons[idx % capabilityIcons.length];
              return (
                <li
                  key={item.title}
                  className="flex min-w-0 items-center justify-start gap-2.5 rounded-2xl border border-white/[0.08] bg-[#0B0B0E] px-3 py-2.5 sm:px-3.5 sm:py-3"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] text-white">
                    <IconComp className="h-4 w-4 text-[#C084FC]" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 leading-snug">
                    <p className="font-display text-[11px] font-extrabold tracking-tight text-white sm:text-xs">
                      {item.title}
                    </p>
                    <p className="text-[10px] font-medium text-[#8E8E98]">
                      {item.subtitle}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* 4-Card Colorful Visual Strip — 2x2 Mosaic on Mobile, 4-Col Row on Desktop */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {siteData.about.cards.map((card, idx) => {
            const IconComponent = cardIcons[idx % cardIcons.length];
            return (
              <motion.div
                key={card.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/12 bg-[#111114] sm:aspect-[4/3] sm:rounded-[1.75rem]"
              >
                {card.image ? (
                  <>
                    <img
                      src={card.image}
                      alt={card.title}
                      width={800}
                      height={600}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/90 via-black/45 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 z-10 p-3 sm:p-4">
                      <p className="font-display text-xs leading-tight font-extrabold text-white sm:text-sm">
                        {card.title}
                      </p>
                      <p className="mt-0.5 text-[10px] text-white/75 sm:text-xs">{card.subtitle}</p>
                    </div>
                  </>
                ) : (
                  <div
                    className={`relative flex h-full w-full flex-col justify-between bg-gradient-to-br ${card.accentGradient} p-4 sm:p-6`}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-8 -bottom-8 h-28 w-28 rounded-full bg-white/12 blur-2xl transition-transform duration-500 group-hover:scale-125 sm:h-36 sm:w-36"
                    />

                    <div className="relative z-10 flex items-center justify-between">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/20 bg-black/35 text-white backdrop-blur-sm sm:h-10 sm:w-10 sm:rounded-2xl">
                        <IconComponent className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-white/20 bg-black/35 px-2 py-0.5 text-[10px] font-semibold tracking-[0.14em] text-white/90 uppercase sm:px-2.5">
                        {card.index}
                      </span>
                    </div>

                    <div className="relative z-10">
                      <h3 className="font-display text-sm leading-snug font-extrabold text-white sm:text-lg">
                        {card.title}
                      </h3>
                      <p className="mt-1 text-[11px] leading-snug text-white/80 sm:text-xs">
                        {card.subtitle}
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Centered ABOUT ME Showcase + Floating 3D Decorative Shapes */}
        <div
          ref={aboutCenterRef}
          className="relative mt-14 py-8 text-center sm:mt-28 sm:py-12 lg:mt-36"
        >
          {/* Top-Corner 3D Accents Visible Gently on Mobile & Full-Scale on Desktop */}
          <img
            src="/images/decorative/chrome-splash.svg"
            alt=""
            aria-hidden="true"
            width={132}
            height={132}
            loading="lazy"
            className="animate-float-slow pointer-events-none absolute -top-5 -left-1 h-12 w-12 opacity-85 select-none sm:-top-8 sm:left-0 sm:h-20 sm:w-20 md:h-24 md:w-24 lg:left-2 lg:h-32 lg:w-32"
          />
          <img
            src="/images/decorative/cube-violet.svg"
            alt=""
            aria-hidden="true"
            width={128}
            height={128}
            loading="lazy"
            className="animate-float-reverse pointer-events-none absolute -top-4 -right-1 h-12 w-12 opacity-85 select-none sm:-top-7 sm:right-0 sm:h-20 sm:w-20 md:h-24 md:w-24 lg:right-2 lg:h-32 lg:w-32"
          />
          <img
            src="/images/decorative/heart-crimson.svg"
            alt=""
            aria-hidden="true"
            width={116}
            height={116}
            loading="lazy"
            className="animate-float-reverse pointer-events-none absolute bottom-2 left-2 hidden h-20 w-20 select-none md:block lg:left-8 lg:h-28 lg:w-28"
          />
          <img
            src="/images/decorative/flower-violet.svg"
            alt=""
            aria-hidden="true"
            width={124}
            height={124}
            loading="lazy"
            className="animate-float-slow pointer-events-none absolute right-2 bottom-0 hidden h-22 w-22 select-none md:block lg:right-8 lg:h-28 lg:w-28"
          />

          <div className="relative inline-block">
            <h2
              id="about-heading"
              className="relative font-display text-[clamp(2.5rem,10vw,7.75rem)] leading-[0.92] font-black tracking-[-0.035em] uppercase"
            >
              <span
                aria-hidden="true"
                className={prefersReducedMotion ? 'text-white' : 'editorial-outline-white block'}
              >
                {siteData.about.heading}
              </span>
              {!prefersReducedMotion && (
                <span
                  ref={solidTitleRef}
                  className="pointer-events-none absolute inset-0 block text-white"
                >
                  {siteData.about.heading}
                </span>
              )}
            </h2>
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 max-w-2xl space-y-3.5 px-1 sm:mt-10 sm:space-y-4 sm:px-2"
          >
            {siteData.about.leadLines.map((line) => (
              <p
                key={line}
                className="text-[15px] leading-relaxed font-semibold text-white/90 sm:text-xl sm:leading-relaxed"
              >
                {line}
              </p>
            ))}
            <p className="pt-1 font-display text-base font-extrabold text-white sm:pt-2 sm:text-xl">
              {siteData.about.closingLine}
            </p>
          </motion.div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-9">
            <a
              href="#contact"
              className="hero-contact-pill inline-flex min-h-12 w-full max-w-[16rem] items-center justify-center gap-2 rounded-full px-8 py-3.5 font-display text-xs font-extrabold tracking-[0.14em] text-white uppercase transition-transform duration-200 hover:-translate-y-0.5 sm:w-auto sm:text-sm"
            >
              <span>{siteData.about.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={siteData.resume.pdfUrl}
              download={siteData.resume.downloadFileName}
              className="inline-flex min-h-12 w-full max-w-[16rem] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.04] px-7 py-3.5 font-display text-xs font-extrabold tracking-[0.14em] text-white uppercase transition-colors duration-200 hover:border-[#A855F7] hover:bg-white/[0.09] sm:w-auto sm:text-sm"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
