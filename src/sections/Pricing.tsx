import { ArrowUpRight, Check } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { type CurrencyCode, type PricingCategory, siteData } from '../data/site';

interface PricingProps {
  onSelectPlan?: (subject: string) => void;
}

const CURRENCY_OPTIONS: { code: CurrencyCode; label: string }[] = [
  { code: 'USD', label: 'USD ($)' },
  { code: 'EUR', label: 'EUR (€)' },
  { code: 'AUD', label: 'AUD (A$)' },
];

const CATEGORY_OPTIONS: { id: PricingCategory; label: string }[] = [
  { id: 'web', label: 'Websites & Clinics' },
  { id: 'marketing', label: 'Marketing & Canva' },
];

export function Pricing({ onSelectPlan }: PricingProps) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const darkTitleRef = useRef<HTMLSpanElement | null>(null);
  const [category, setCategory] = useState<PricingCategory>('web');
  const [currency, setCurrency] = useState<CurrencyCode>('USD');

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !darkTitleRef.current) return;

    let revertCtx: (() => void) | undefined;
    let cancelled = false;

    void Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        if (cancelled || !sectionRef.current || !darkTitleRef.current) return;
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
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

  const visiblePlans = siteData.pricing.plans.filter((plan) => plan.category === category);

  return (
    <section
      ref={sectionRef}
      id="pricing"
      aria-labelledby="pricing-heading"
      className="relative z-10 rounded-t-[2rem] bg-[#F4F4F1] pt-14 pb-24 text-[#111111] sm:rounded-t-[3.75rem] sm:pt-24 sm:pb-36"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        {/* Centered Giant PRICING Heading */}
        <div className="mb-8 text-center sm:mb-12">
          <h2
            id="pricing-heading"
            className="relative inline-block font-display text-[clamp(2.5rem,11vw,8rem)] leading-[0.9] font-black tracking-[-0.04em] uppercase"
          >
            <span className={prefersReducedMotion ? 'text-[#111111]' : 'block text-[#D4D4D8]'}>
              {siteData.pricing.heading}
            </span>
            {!prefersReducedMotion && (
              <span
                ref={darkTitleRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 block text-[#111111]"
              >
                {siteData.pricing.heading}
              </span>
            )}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed font-medium text-[#444440] sm:mt-4 sm:text-base">
            {siteData.pricing.subheading}
          </p>
        </div>

        {/* Category + Currency Controls */}
        <div className="mb-8 flex flex-col items-center justify-between gap-4 sm:mb-10 md:flex-row">
          <div
            role="tablist"
            aria-label="Pricing package category"
            className="inline-flex w-full rounded-full border border-[#111111]/15 bg-white p-1 sm:w-auto"
          >
            {CATEGORY_OPTIONS.map((option) => {
              const active = category === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(option.id)}
                  className={`flex-1 rounded-full px-4 py-2.5 font-display text-xs font-extrabold tracking-[0.1em] uppercase transition-colors sm:flex-initial sm:px-6 ${
                    active
                      ? 'bg-[#111111] text-white'
                      : 'text-[#444440] hover:text-[#111111]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="Select currency"
            className="inline-flex rounded-full border border-[#111111]/15 bg-white p-1"
          >
            {CURRENCY_OPTIONS.map((option) => {
              const active = currency === option.code;
              return (
                <button
                  key={option.code}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCurrency(option.code)}
                  className={`rounded-full px-3.5 py-2 text-xs font-bold tracking-[0.08em] transition-colors sm:px-4 ${
                    active
                      ? 'bg-[#6D28D9] text-white'
                      : 'text-[#444440] hover:text-[#111111]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Pricing Cards Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {visiblePlans.map((plan, idx) => {
            const isFeatured = Boolean(plan.featured);
            return (
              <motion.article
                key={`${plan.id}-${currency}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: prefersReducedMotion ? 0 : idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`flex flex-col justify-between rounded-[1.75rem] p-6 sm:p-7 ${
                  isFeatured
                    ? 'border border-[#8B5CF6]/45 bg-[#0B0B0E] text-white shadow-[0_24px_60px_rgba(109,40,217,0.18)]'
                    : 'border border-[#111111]/12 bg-white text-[#111111]'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-[10px] font-bold tracking-[0.14em] uppercase ${
                          isFeatured
                            ? 'border border-white/15 bg-white/[0.06] text-[#C4B5FD]'
                            : 'border border-[#111111]/12 bg-[#F4F4F1] text-[#444440]'
                        }`}
                      >
                        {plan.deliveryOrCadence}
                      </span>
                    </div>
                    {plan.badge && (
                      <span className="rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] px-3 py-1 text-[10px] font-extrabold tracking-[0.14em] text-white uppercase">
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <h3
                    className={`mt-4 font-display text-xl font-black tracking-[-0.02em] uppercase sm:text-2xl ${
                      isFeatured ? 'text-white' : 'text-[#111111]'
                    }`}
                  >
                    {plan.name}
                  </h3>

                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isFeatured ? 'text-[#B5B5C0]' : 'text-[#444440]'
                    }`}
                  >
                    {plan.tagline}
                  </p>

                  <div
                    className={`mt-6 flex items-baseline gap-2 border-y py-4 ${
                      isFeatured ? 'border-white/12' : 'border-[#111111]/10'
                    }`}
                  >
                    <span
                      className={`font-display text-4xl font-black tracking-[-0.03em] sm:text-[2.75rem] ${
                        isFeatured ? 'text-white' : 'text-[#111111]'
                      }`}
                    >
                      {plan.prices[currency]}
                    </span>
                    <span
                      className={`text-xs font-semibold tracking-[0.1em] uppercase ${
                        isFeatured ? 'text-[#A5A5A5]' : 'text-[#666660]'
                      }`}
                    >
                      / {plan.billingLabel}
                    </span>
                  </div>

                  <ul
                    aria-label={`${plan.name} included features`}
                    className="mt-5 space-y-2.5"
                  >
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm leading-snug">
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            isFeatured
                              ? 'bg-[#8B5CF6]/20 text-[#C084FC]'
                              : 'bg-[#111111]/8 text-[#6D28D9]'
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span className={isFeatured ? 'text-white/90' : 'text-[#222220]'}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-2">
                  <a
                    href="#contact"
                    onClick={() => onSelectPlan?.(plan.inquirySubject)}
                    className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-6 py-3 font-display text-xs font-extrabold tracking-[0.15em] uppercase transition-all duration-200 ${
                      isFeatured
                        ? 'pill-cta-vivid text-white hover:-translate-y-0.5'
                        : 'border border-[#111111] bg-[#111111] text-white hover:border-[#6D28D9] hover:bg-[#6D28D9]'
                    }`}
                  >
                    <span>Get Started</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        <p className="mx-auto mt-7 max-w-3xl text-center text-xs leading-relaxed text-[#555550] sm:mt-9 sm:text-sm">
          {siteData.pricing.note}
        </p>
      </div>
    </section>
  );
}
