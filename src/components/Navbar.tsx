import { ArrowUpRight, Download, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { siteData } from '../data/site';
import { SocialLinks } from './SocialLinks';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !progressBarRef.current) return;

    let revertCtx: (() => void) | undefined;
    let cancelled = false;

    void Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        if (cancelled || !progressBarRef.current) return;
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
          gsap.fromTo(
            progressBarRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: document.documentElement,
                start: 'top top',
                end: 'bottom bottom',
                scrub: 0.15,
              },
            }
          );
        });
        revertCtx = () => ctx.revert();
      }
    );

    return () => {
      cancelled = true;
      revertCtx?.();
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    const sectionIds = [
      'home',
      'about',
      'services',
      'projects',
      'skills',
      'pricing',
      'testimonials',
      'contact',
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries[0]?.target.id) {
          setActiveHash(`#${visibleEntries[0].target.id}`);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setActiveHash(href);
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-white/[0.08] bg-black/90 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-[#8B5CF6] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <div className="mx-auto max-w-[90rem] px-4 sm:px-8 lg:px-14">
        {/* Desktop 4-Column Wide Editorial Nav — Exact Match to 00:00 of Reference Video */}
        <nav
          aria-label="Primary navigation"
          className="hidden h-14 items-center justify-around md:flex lg:h-16"
        >
          {siteData.navigation.map((item) => {
            const isActive = activeHash === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleNavClick(item.href)}
                aria-current={isActive ? 'location' : undefined}
                className={`py-2 text-xs font-bold tracking-[0.14em] uppercase transition-colors ${
                  isActive ? 'text-white' : 'text-[#D0D0D8] hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile Top Bar */}
        <div className="flex h-16 items-center justify-between md:hidden">
          <a
            href="#home"
            onClick={() => handleNavClick('#home')}
            className="inline-flex items-center gap-2.5 py-1"
            aria-label={`${siteData.name} — Home`}
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#141414] font-display text-xs font-extrabold text-white">
              {siteData.monogram}
            </span>
            <span className="font-display text-xs font-extrabold tracking-[0.12em] text-white uppercase">
              {siteData.name}
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-[#141414] text-white transition-colors hover:border-[#A855F7]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Subtle Scroll Progress Hairline (Appears Only When Scrolled) */}
      {!prefersReducedMotion && scrolled && (
        <div
          ref={progressBarRef}
          aria-hidden="true"
          className="pointer-events-none h-[1.5px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#8B5CF6] via-[#EC4899] to-[#FB923C]"
        />
      )}

      {/* Accessible Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-white/10 bg-black/96 px-4 pt-4 pb-8 backdrop-blur-lg sm:px-6 md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-white/10">
              <a
                href="#home"
                onClick={() => handleNavClick('#home')}
                className="flex items-center justify-between py-3.5 font-display text-lg font-extrabold tracking-tight text-white uppercase"
              >
                <span className="flex items-center gap-3">
                  <span className="font-sans text-xs font-semibold text-[#A855F7]">00</span>
                  <span>Home</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#A5A5A5]" aria-hidden="true" />
              </a>

              {siteData.navigation.map((item, idx) => {
                const isActive = activeHash === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => handleNavClick(item.href)}
                    className={`flex items-center justify-between py-3.5 font-display text-lg font-extrabold tracking-tight uppercase transition-colors ${
                      isActive ? 'text-white' : 'text-[#A5A5A5] hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-sans text-xs font-semibold text-[#A855F7]">
                        0{idx + 1}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#A5A5A5]" aria-hidden="true" />
                  </a>
                );
              })}
            </nav>

            <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#121212] p-4">
              <a
                href={siteData.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="pill-cta-vivid inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-3 font-display text-xs font-extrabold tracking-[0.14em] text-white uppercase"
              >
                <span>WhatsApp: {siteData.whatsappLocal}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={siteData.emailHref}
                onClick={() => setMobileOpen(false)}
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/15 px-4 py-2.5 text-xs font-medium text-white hover:border-white/35"
              >
                {siteData.email}
              </a>
              <a
                href={siteData.resume.pdfUrl}
                download={siteData.resume.downloadFileName}
                onClick={() => setMobileOpen(false)}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-semibold text-white hover:border-[#A855F7]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>
              <SocialLinks variant="dark" className="justify-center pt-1" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
