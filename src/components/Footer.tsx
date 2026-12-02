import { ArrowUp, ArrowUpRight, Download } from 'lucide-react';
import { siteData } from '../data/site';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const optionalSocialEntries = Object.entries(siteData.optionalSocials).filter(
    ([, url]) => Boolean(url && url.trim().length > 0)
  );

  const handleBackToTop = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="relative z-20 -mt-6 overflow-hidden rounded-t-[2rem] bg-[#050505] pt-12 text-white sm:-mt-8 sm:rounded-t-[3.5rem] sm:pt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-8 pb-10 md:grid-cols-12 lg:gap-12 lg:pb-12">
          {/* Left Monumental Stacked Identity Matching 00:19 */}
          <div className="md:col-span-6">
            <p className="font-display text-3xl leading-[0.94] font-black tracking-[-0.035em] text-white uppercase sm:text-5xl">
              <span className="block">{siteData.firstName}</span>
              <span className="block">{siteData.lastName}</span>
            </p>
            <p className="mt-2.5 text-xs font-bold tracking-[0.22em] text-[#A855F7] uppercase sm:mt-3">
              {siteData.brand}
            </p>
            <p className="mt-2.5 max-w-sm text-xs leading-relaxed text-[#A5A5A5] sm:mt-3 sm:text-sm">
              {siteData.role}
            </p>
          </div>

          {/* 2-Column Navigation + Contact Side-by-Side on Mobile */}
          <div className="grid grid-cols-2 gap-6 md:col-span-6">
            <div>
              <h2 className="font-display text-xs font-extrabold tracking-[0.2em] text-white uppercase">
                Navigation
              </h2>
              <ul className="mt-3.5 flex flex-col gap-2 text-sm sm:mt-4">
                <li>
                  <a href="#home" className="inline-block py-0.5 text-[#A5A5A5] hover:text-white">
                    Home
                  </a>
                </li>
                {siteData.navigation.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="inline-block py-0.5 text-[#A5A5A5] transition-colors hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                {optionalSocialEntries.map(([platform, url]) => (
                  <li key={platform}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 py-0.5 capitalize text-[#A5A5A5] hover:text-white"
                    >
                      <span>{platform}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-xs font-extrabold tracking-[0.2em] text-white uppercase">
                Contact
              </h2>
              <ul className="mt-3.5 flex flex-col gap-2 text-xs text-[#A5A5A5] sm:mt-4 sm:gap-2.5 sm:text-sm">
                <li>
                  <a href={siteData.emailHref} className="break-all transition-colors hover:text-white">
                    {siteData.email}
                  </a>
                </li>
                <li>
                  <a
                    href={siteData.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    <span>{siteData.whatsappLocal}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={siteData.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 break-all transition-colors hover:text-white"
                  >
                    <span>{siteData.websiteLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </li>
                <li>{siteData.location}</li>
                <li>
                  <a
                    href={siteData.resume.pdfUrl}
                    download={siteData.resume.downloadFileName}
                    className="inline-flex items-center gap-1.5 text-white transition-colors hover:text-[#C084FC]"
                  >
                    <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Download Resume</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Copyright + Back-to-Top Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-5 sm:py-6">
          <p className="text-xs text-[#8E8E98]">
            &copy; {CURRENT_YEAR} {siteData.name} &middot; {siteData.brand}.
          </p>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Scroll back to top"
            className="group inline-flex min-h-10 items-center gap-2 rounded-full border border-white/15 bg-[#121216] px-4 py-2 font-display text-xs font-extrabold tracking-[0.14em] text-white uppercase transition-colors hover:border-[#A855F7]"
          >
            <span>Back to top</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Full-Width Monumental Colorful MAC DIGITAL AGENCY Wordmark Along Footer Bottom */}
      <div aria-hidden="true" className="mt-4 w-full overflow-hidden leading-none select-none">
        <svg
          viewBox="0 0 1440 152"
          xmlns="http://www.w3.org/2000/svg"
          className="block h-auto w-full"
          preserveAspectRatio="xMidYMax meet"
        >
          <text
            x="720"
            y="144"
            textAnchor="middle"
            textLength="1408"
            lengthAdjust="spacingAndGlyphs"
            className="font-display font-black uppercase"
            style={{
              fontSize: '126px',
              fontFamily: '"Archivo", "Space Grotesk", sans-serif',
              fontWeight: 900,
              letterSpacing: '-0.02em',
            }}
          >
            <tspan fill="#8B5CF6">M</tspan>
            <tspan fill="#C4B5FD">A</tspan>
            <tspan fill="#EC4899">C</tspan>
            <tspan fill="transparent"> </tspan>
            <tspan fill="#FB923C">D</tspan>
            <tspan fill="#C4B5FD">I</tspan>
            <tspan fill="#7C3AED">G</tspan>
            <tspan fill="#F044C8">I</tspan>
            <tspan fill="#FB923C">T</tspan>
            <tspan fill="#C4B5FD">A</tspan>
            <tspan fill="#8B5CF6">L</tspan>
            <tspan fill="transparent"> </tspan>
            <tspan fill="#EC4899">A</tspan>
            <tspan fill="#7C3AED">G</tspan>
            <tspan fill="#FB923C">E</tspan>
            <tspan fill="#C4B5FD">N</tspan>
            <tspan fill="#8B5CF6">C</tspan>
            <tspan fill="#F044C8">Y</tspan>
          </text>
        </svg>
      </div>
    </footer>
  );
}
