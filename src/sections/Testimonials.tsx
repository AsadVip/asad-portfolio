import { ArrowUpRight, MapPin, MessageSquareQuote, Star } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { type ClientRegion, siteData } from '../data/site';

type RegionFilter = 'All' | ClientRegion;

export function Testimonials() {
  const prefersReducedMotion = useReducedMotion();
  const [regionFilter, setRegionFilter] = useState<RegionFilter>('All');
  const hasTestimonials = siteData.testimonials.length > 0;

  const europeCount = siteData.testimonials.filter((item) => item.region === 'Europe').length;
  const australiaCount = siteData.testimonials.filter((item) => item.region === 'Australia').length;

  const filteredTestimonials =
    regionFilter === 'All'
      ? siteData.testimonials
      : siteData.testimonials.filter((item) => item.region === regionFilter);

  const filterOptions: { id: RegionFilter; label: string }[] = [
    { id: 'All', label: `All Clients (${siteData.testimonials.length})` },
    { id: 'Europe', label: `Europe (${europeCount})` },
    { id: 'Australia', label: `Australia (${australiaCount})` },
  ];

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative z-20 -mt-6 overflow-x-clip rounded-t-[2rem] bg-[#050505] pt-14 pb-20 sm:-mt-8 sm:rounded-t-[3.75rem] sm:pt-24 sm:pb-36"
    >
      {/* Sparse 3D Decorative Accents Matching 00:14–00:16 */}
      <img
        src="/images/decorative/sphere-magenta.svg"
        alt=""
        aria-hidden="true"
        width={96}
        height={96}
        loading="lazy"
        className="animate-float-slow pointer-events-none absolute top-8 right-3 h-11 w-11 opacity-85 select-none sm:top-14 sm:right-6 sm:h-20 sm:w-20 lg:right-16 lg:h-24 lg:w-24"
      />
      <img
        src="/images/decorative/prism-iridescent.svg"
        alt=""
        aria-hidden="true"
        width={88}
        height={88}
        loading="lazy"
        className="animate-float-reverse pointer-events-none absolute bottom-10 left-6 hidden h-18 w-18 select-none md:block lg:left-14 lg:h-22 lg:w-22"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        {/* Centered Display Heading Matching 00:14–00:15 */}
        <div className="mb-8 text-center sm:mb-12">
          <h2
            id="testimonials-heading"
            className="font-display text-[clamp(2rem,8.5vw,4.5rem)] leading-[1.04] font-black tracking-[-0.035em] text-white"
          >
            What Clients
            <span className="block">Are Saying</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-xs font-medium tracking-[0.12em] text-[#A5A5A5] uppercase sm:mt-4 sm:text-sm">
            Trusted by clinics, e-commerce brands, and businesses across Europe &amp; Australia
          </p>

          {hasTestimonials && (
            <div
              role="group"
              aria-label="Filter client reviews by region"
              className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/15 bg-[#0B0B0E] p-1.5"
            >
              {filterOptions.map((option) => {
                const active = regionFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setRegionFilter(option.id)}
                    className={`rounded-full px-4 py-2 font-display text-xs font-extrabold tracking-[0.1em] uppercase transition-colors ${
                      active
                        ? 'bg-white text-[#050505]'
                        : 'text-[#A5A5A5] hover:text-white'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {hasTestimonials ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredTestimonials.map((item, idx) => (
              <motion.blockquote
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col justify-between rounded-[1.75rem] border border-white/20 bg-[#0B0B0E] p-6 sm:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1" aria-label={`${item.rating} out of 5 stars`}>
                      {Array.from({ length: item.rating }).map((_, starIdx) => (
                        <Star
                          key={`${item.id}-star-${starIdx}`}
                          className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] text-[#C4B5FD] uppercase">
                      {item.service}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-white/90">&ldquo;{item.quote}&rdquo;</p>
                </div>

                <footer className="mt-6 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-display text-xs font-extrabold tracking-[0.12em] text-white uppercase">
                        {item.authorName}
                      </p>
                      <p className="mt-0.5 text-xs text-[#A5A5A5]">
                        {item.authorRole}
                        {item.organization ? ` · ${item.organization}` : ''}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-white/80">
                      <MapPin className="h-3 w-3 text-[#EC4899]" aria-hidden="true" />
                      <span>{item.location}</span>
                    </span>
                  </div>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        ) : (
          /* Honest Dark Rounded Card Layout — Zero Fabricated Testimonials */
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-5 lg:grid-cols-3"
          >
            <div className="rounded-[1.75rem] border border-white/25 bg-[#0B0B0E] p-7 lg:col-span-2 sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 text-[11px] font-bold tracking-[0.16em] text-[#C084FC] uppercase">
                <MessageSquareQuote className="h-3.5 w-3.5 text-[#A855F7]" aria-hidden="true" />
                <span>Testimonials Coming Soon</span>
              </div>
              <h3 className="mt-4 font-display text-xl font-extrabold text-white sm:text-2xl">
                Only genuine, client-approved feedback is published here.
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A5A5A5] sm:text-base">
                No placeholder names, stock avatars, or invented quotes are used. Verified client
                reviews can be added directly to <code className="font-mono text-xs text-white">src/data/site.ts</code>{' '}
                when ready for publication.
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-[1.75rem] border border-white/25 bg-[#0B0B0E] p-7 sm:p-8">
              <div>
                <p className="text-xs font-bold tracking-[0.18em] text-[#A5A5A5] uppercase">
                  Direct Walkthrough
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/90">
                  Want to see live demos of websites, dental clinic platforms, or Meta Ads funnels?
                  Message Asad directly on WhatsApp.
                </p>
              </div>
              <div className="mt-6">
                <a
                  href={siteData.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-white/35 px-5 py-2.5 font-display text-xs font-extrabold tracking-[0.14em] text-white uppercase transition-colors hover:border-[#EC4899] hover:bg-white hover:text-[#050505]"
                >
                  <span>Message on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
