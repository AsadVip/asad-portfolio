import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { siteData } from '../data/site';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);
  const portraitWrapRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion || !heroRef.current) return;

    let revertCtx: (() => void) | undefined;
    let cancelled = false;

    void Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        if (cancelled || !heroRef.current) return;
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
          if (headlineRef.current) {
            gsap.to(headlineRef.current, {
              y: -30,
              opacity: 0.35,
              ease: 'none',
              scrollTrigger: {
                trigger: heroRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.4,
              },
            });
          }
          if (portraitWrapRef.current) {
            gsap.to(portraitWrapRef.current, {
              y: 22,
              ease: 'none',
              scrollTrigger: {
                trigger: heroRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.4,
              },
            });
          }
        }, heroRef);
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
      ref={heroRef}
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-x-clip bg-black pt-20 pb-10 sm:pt-24 lg:justify-start lg:pt-16"
    >
      <div className="mx-auto w-full max-w-[92rem] px-4 sm:px-6 lg:px-12">
        {/* Giant Edge-to-Edge Blocky Headline Behind 3D Bust */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 text-center"
        >
          <h1
            ref={headlineRef}
            className="hero-mega-title text-[clamp(2.05rem,10.8vw,11.4rem)] leading-[0.88] tracking-[-0.025em] whitespace-nowrap text-[#D6D6DC] uppercase select-none"
          >
            {siteData.hero.fullHeadline}
          </h1>
        </motion.div>

        {/* 3-Zone Stage Overlapping the Headline: Left Intro | Giant Center 3D Bust | Right Tilted Pill CTA */}
        <div className="relative z-20 -mt-3 grid grid-cols-1 items-center gap-5 sm:-mt-[7%] sm:gap-7 lg:-mt-[8.5%] lg:grid-cols-12 lg:gap-4">
          {/* Center Close-Up 3D Bust Portrait */}
          <motion.div
            ref={portraitWrapRef}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: prefersReducedMotion ? 0 : 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative order-1 mx-auto flex w-[80vw] max-w-[19.5rem] justify-center sm:max-w-[26rem] lg:order-2 lg:col-span-6 lg:w-full lg:max-w-[35rem] xl:max-w-[38rem]"
          >
            {/* Subtle Studio Rim Glow on Mobile for Depth */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-6 bottom-10 -z-10 rounded-full bg-gradient-to-b from-[#8B5CF6]/20 via-[#EC4899]/10 to-transparent blur-3xl lg:hidden"
            />
            <img
              src={siteData.hero.portraitImage}
              alt={siteData.hero.portraitAlt}
              width={860}
              height={830}
              fetchPriority="high"
              decoding="async"
              className="h-auto w-full object-contain select-none"
            />
          </motion.div>

          {/* Left Wing — Clean 3-Line Uppercase Intro */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.55,
              delay: prefersReducedMotion ? 0 : 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="order-2 px-2 text-center lg:order-1 lg:col-span-3 lg:-mt-20 lg:px-0 lg:pl-2 lg:text-left xl:pl-4"
          >
            <p className="font-sans text-[12px] leading-[1.6] font-semibold tracking-[0.04em] text-[#E4E4EC] uppercase sm:text-[13px] xl:text-sm">
              {siteData.heroTaglineLines.map((line, i) => (
                <span key={line} className="block">
                  {line}
                  {i === siteData.heroTaglineLines.length - 1 ? ' 🚀' : ''}
                </span>
              ))}
            </p>
            <p className="mt-2.5 text-[11px] font-medium tracking-[0.16em] text-[#A855F7] uppercase lg:hidden">
              {siteData.brand} &middot; {siteData.location}
            </p>
          </motion.div>

          {/* Right Wing — CONTACT ME Pill (Straight & Centered on Mobile, Tilted on Desktop) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.55,
              delay: prefersReducedMotion ? 0 : 0.18,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="order-3 mt-1 flex justify-center lg:col-span-3 lg:-mt-20 lg:justify-end lg:pr-2 xl:pr-4"
          >
            <a
              href="#contact"
              className="hero-contact-pill inline-flex min-h-12 w-full max-w-[16rem] items-center justify-center gap-2.5 rounded-full px-8 py-3.5 font-display text-xs font-extrabold tracking-[0.12em] text-white uppercase transition-all duration-300 hover:scale-[1.03] sm:w-auto sm:px-10 sm:py-4 sm:text-sm lg:-rotate-[4deg] lg:hover:rotate-0"
            >
              <span>{siteData.hero.primaryCtaLabel}</span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_8px_#ffffff]"
              />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
