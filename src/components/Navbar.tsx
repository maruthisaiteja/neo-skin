import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { List, X, PhoneCall, ArrowUpRight, MapPin } from '@phosphor-icons/react';
import { KONDAPUR_INFO } from '../data/neoskinData';

interface NavbarProps {
  scrollProgress: number;
  onNavigate: (id: string) => void;
}

const NAV_LINKS = [
  { id: 'booking', label: 'Consult' },
  { id: 'pillars', label: 'Treatments' },
  { id: 'journey', label: 'Journey' },
  { id: 'results', label: 'Results' },
  { id: 'doctors', label: 'Doctors' },
  { id: 'kondapur', label: 'Visit' },
];

export function Navbar({ scrollProgress, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[60] isolate">
        <nav
          aria-label="Primary navigation"
          className={`w-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled
              ? 'border-b border-[#E69472]/25 bg-white/94 shadow-[0_10px_30px_-14px_rgba(28,25,23,0.12)] backdrop-blur-md'
              : 'border-b border-transparent bg-[#FFF5F2]/55 backdrop-blur-sm'
          }`}
        >
          <div className="mx-auto flex max-w-[1380px] items-center justify-between px-4 py-3 sm:px-8 sm:py-3.5">
            {/* Logo + Kondapur tag */}
            <button
              type="button"
              onClick={() => handleLinkClick('hero')}
              className="flex items-center gap-2.5 rounded-full py-0.5 pr-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0751A]"
              aria-label="NeoSkin Kondapur Home"
            >
              <img
                src="/images/neoskin-logo.jpeg"
                alt="NeoSkin Logo"
                className="h-9 w-auto object-contain mix-blend-multiply sm:h-10"
              />
              <span className="hidden items-center gap-1 rounded-full bg-white/85 px-2.5 py-1 text-[11px] font-medium tracking-wide text-[#F0751A] ring-1 ring-[#E69472]/35 md:inline-flex">
                <MapPin size={12} weight="fill" />
                Kondapur
              </span>
            </button>

            {/* Desktop navigation links */}
            <div className="hidden items-center gap-1 lg:flex">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLinkClick(link.id)}
                  className="rounded-full px-3.5 py-2 text-xs font-medium tracking-[0.06em] text-[#222327] uppercase transition-colors duration-200 hover:bg-white/80 hover:text-[#F0751A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0751A]"
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Right controls */}
            <div className="flex items-center gap-2.5">
              <span
                className="font-mono-spec hidden rounded-full bg-white/80 px-2.5 py-1 text-[11px] text-[#585858] ring-1 ring-[#E69472]/25 xl:inline-block"
                aria-label={`Page scroll progress ${Math.round(scrollProgress * 100)} percent`}
              >
                {String(Math.round(scrollProgress * 100)).padStart(2, '0')}%
              </span>

              <a
                href={KONDAPUR_INFO.phoneHref}
                className="hidden items-center gap-1.5 rounded-full border border-[#E69472]/35 bg-white/85 px-3.5 py-2 text-xs font-medium text-[#222327] transition-colors duration-200 hover:border-[#F0751A] hover:text-[#F0751A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0751A] sm:inline-flex"
              >
                <PhoneCall size={14} weight="bold" className="text-[#F0751A]" />
                <span>{KONDAPUR_INFO.phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={() => handleLinkClick('booking')}
                className="btn-sheen inline-flex items-center gap-1.5 rounded-full bg-[#F0751A] px-4 py-2 text-xs font-semibold text-white shadow-[0_10px_24px_-8px_rgba(240,117,26,0.5)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#d86410] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1917] sm:px-5 sm:text-sm"
              >
                <span>Book Consult</span>
                <ArrowUpRight size={15} weight="bold" />
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E69472]/35 bg-white/90 text-[#1C1917] transition-colors hover:bg-[#FFF5F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0751A] lg:hidden"
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              >
                {mobileOpen ? <X size={18} weight="bold" /> : <List size={18} weight="bold" />}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Full-height staggered mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#FFF5F2]/96 px-6 pt-24 pb-8 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link, idx) => (
                <motion.button
                  key={link.id}
                  type="button"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.05 * idx,
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={() => handleLinkClick(link.id)}
                  className="flex items-center justify-between border-b border-[#E69472]/25 py-3.5 text-left text-2xl font-medium text-[#1C1917] transition-colors hover:text-[#F0751A]"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight size={20} className="text-[#F0751A]" />
                </motion.button>
              ))}
            </div>

            <div className="space-y-4 rounded-2xl border border-[#E69472]/30 bg-white p-5">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#F0751A] uppercase">
                  Kondapur Clinic
                </p>
                <p className="mt-1 text-sm text-[#3D3C37]">{KONDAPUR_INFO.fullAddress}</p>
                <p className="mt-1 text-xs text-[#585858]">Monday – Sunday: 10:00 AM – 07:00 PM</p>
              </div>
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={KONDAPUR_INFO.phoneHref}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#EDEFF0] bg-[#FAFAFA] px-4 py-3 text-sm font-semibold text-[#1C1917]"
                >
                  <PhoneCall size={16} className="text-[#F0751A]" />
                  {KONDAPUR_INFO.phoneDisplay}
                </a>
                <button
                  type="button"
                  onClick={() => handleLinkClick('booking')}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#F0751A] px-4 py-3 text-sm font-semibold text-white"
                >
                  Book Kondapur Visit
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
