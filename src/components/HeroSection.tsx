import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, PhoneCall, Sparkle, MapPin, Clock, CheckCircle } from '@phosphor-icons/react';
import { HERO_HOTSPOTS, KONDAPUR_INFO, MODALITY_TICKER } from '../data/neoskinData';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onBookClick: (treatmentName?: string) => void;
  onExploreTreatments: () => void;
}

export function HeroSection({ onBookClick, onExploreTreatments }: HeroSectionProps) {
  const [activeHotspotId, setActiveHotspotId] = useState(HERO_HOTSPOTS[0].id);
  const heroSectionRef = useRef<HTMLElement>(null);
  const heroBgRef = useRef<HTMLImageElement>(null);

  const activeHotspot =
    HERO_HOTSPOTS.find((item) => item.id === activeHotspotId) ?? HERO_HOTSPOTS[0];

  // Subtle background-only GSAP scroll parallax (keeps text & controls rock steady)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroSectionRef.current || !heroBgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(heroBgRef.current, {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: heroSectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
    }, heroSectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroSectionRef}
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#FFF5F2]"
    >
      {/* Full-Bleed Edge-to-Edge Hero Canvas */}
      <div className="relative flex flex-1 items-center pt-20 pb-8 sm:pt-24 sm:pb-10">
        <img
          ref={heroBgRef}
          src="/images/hero-skin-macro.jpg"
          alt="Radiant skin care and dermatology portrait at NeoSkin Kondapur"
          className="will-change-transform absolute inset-0 h-full w-full scale-[1.06] object-cover object-[72%_22%] lg:object-right"
        />

        {/* Soft edge-to-edge readability veil */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#FFF5F2] via-[#FFF5F2]/90 to-[#FFF5F2]/20 lg:via-[#FFF5F2]/84 lg:to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#FFF5F2] via-[#FFF5F2]/75 to-transparent lg:hidden"
          aria-hidden="true"
        />

        {/* Full-Width Content Container */}
        <div className="relative z-10 mx-auto grid w-full max-w-[1380px] items-center gap-8 px-5 sm:px-8 lg:grid-cols-12">
          {/* Left Column: Brand Value & Booking */}
          <div className="max-w-[640px] lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#E69472]/40 bg-white/90 px-3.5 py-1.5 text-xs font-medium text-[#3D3C37] backdrop-blur-sm"
            >
              <span className="h-2 w-2 rounded-full bg-[#F0751A]" />
              <span>TVRR Majestic, Botanical Garden Rd, Kondapur</span>
              <span className="hidden text-[#818181] sm:inline">|</span>
              <span className="font-mono-spec hidden items-center gap-1 text-[#585858] sm:inline-flex">
                <Clock size={12} className="text-[#F0751A]" />
                10 AM – 7 PM Daily
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-4xl leading-[1.03] font-semibold tracking-[-0.03em] text-[#1C1917] [text-wrap:balance] sm:text-6xl lg:text-[70px]"
            >
              Clinical Skin &amp; Hair
              <br />
              Care, Crafted for{' '}
              <span className="font-serif-accent font-normal text-[#F0751A] italic">
                Kondapur.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-[540px] text-base leading-relaxed text-[#3D3C37] [text-wrap:pretty] sm:text-lg"
            >
              Dermatologist-led HydraFacial, US-FDA Lumenis laser hair reduction, pigment toning,
              and GFC hair restoration backed by 30 years of medical cosmetology care.
            </motion.p>

            {/* Primary & Direct Call Actions */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => onBookClick('10-in-1 HydraFacial @ ₹999')}
                className="btn-sheen inline-flex items-center gap-2.5 rounded-full bg-[#F0751A] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_16px_34px_-10px_rgba(240,117,26,0.55)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#d86410] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1917] sm:px-7 sm:text-base"
              >
                <span>Book Kondapur Consultation</span>
                <ArrowUpRight size={18} weight="bold" />
              </button>

              <a
                href={KONDAPUR_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#1C1917]/15 bg-white/92 px-5 py-3.5 text-sm font-semibold text-[#1C1917] backdrop-blur-sm transition-all duration-200 hover:border-[#F0751A] hover:text-[#F0751A] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0751A] sm:text-base"
              >
                <PhoneCall size={18} weight="fill" className="text-[#F0751A]" />
                <span>{KONDAPUR_INFO.phoneDisplay}</span>
              </a>
            </motion.div>

            {/* Doctor & Trust Proof Row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-5 border-t border-[#E69472]/35 pt-6"
            >
              <div className="flex items-center -space-x-2.5">
                <img
                  src="/images/dr-padmavathi.jpg"
                  alt="Dr. Padmavathi"
                  className="h-10 w-10 rounded-full border-2 border-white object-cover shadow-sm"
                />
                <img
                  src="/images/dr-sneha.webp"
                  alt="Dr. Sneha"
                  className="h-10 w-10 rounded-full border-2 border-white object-cover shadow-sm"
                />
                <img
                  src="/images/dr-jitesh-shetty.jpg"
                  alt="Dr. Jitesh Shetty"
                  className="h-10 w-10 rounded-full border-2 border-white object-cover shadow-sm"
                />
              </div>
              <div className="space-y-0.5">
                <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[#1C1917]">
                  <span>MD Dermatologists &amp; Cosmetologists</span>
                  <span className="rounded-full border border-[#E69472]/50 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#9a3d06]">
                    30 Yrs Experience
                  </span>
                </div>
                <p className="text-xs text-[#585858]">
                  10-in-1 HydraFacial @ ₹999 · Personalized protocols ·{' '}
                  <button
                    type="button"
                    onClick={onExploreTreatments}
                    className="font-medium text-[#F0751A] underline underline-offset-4 hover:text-[#1C1917]"
                  >
                    Explore protocols
                  </button>
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive Clinical Hotspot */}
          <div className="relative flex flex-col justify-end lg:col-span-5 lg:min-h-[470px]">
            <div className="hidden lg:block">
              {HERO_HOTSPOTS.map((spot) => {
                const isActive = spot.id === activeHotspot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveHotspotId(spot.id)}
                    style={{ top: spot.coords.top, left: spot.coords.left }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0751A]"
                    aria-label={`Inspect ${spot.label}`}
                    aria-pressed={isActive}
                  >
                    <span
                      className={`absolute inset-0 rounded-full bg-[#F0751A]/40 ${
                        isActive ? 'animate-hotspot-ping' : ''
                      }`}
                    />
                    <span
                      className={`relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-white shadow-md transition-transform duration-300 ${
                        isActive
                          ? 'scale-110 bg-[#F0751A] text-white'
                          : 'bg-white/95 text-[#1C1917] group-hover:scale-105'
                      }`}
                    >
                      <Sparkle size={14} weight="fill" />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-auto lg:ml-auto lg:max-w-[330px]">
              <div className="mb-2 flex items-center gap-2 lg:justify-end">
                {HERO_HOTSPOTS.map((spot) => (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveHotspotId(spot.id)}
                    className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                      spot.id === activeHotspot.id
                        ? 'bg-[#1C1917] text-white'
                        : 'bg-white/85 text-[#3D3C37] hover:bg-white'
                    }`}
                  >
                    {spot.label}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeHotspot.id}
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-2xl border border-[#E69472]/35 bg-white/92 p-4 shadow-[0_18px_40px_-14px_rgba(28,25,23,0.18)] backdrop-blur-md"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF5F2] px-2.5 py-0.5 text-[11px] font-semibold text-[#F0751A]">
                      <CheckCircle size={12} weight="fill" />
                      {activeHotspot.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#585858]">
                      <MapPin size={12} className="text-[#F0751A]" />
                      Kondapur
                    </span>
                  </div>
                  <p className="mt-2 text-base font-semibold text-[#1C1917]">
                    {activeHotspot.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#585858]">
                    {activeHotspot.detail}
                  </p>
                  <button
                    type="button"
                    onClick={() => onBookClick(activeHotspot.label)}
                    className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#F0751A] transition-colors hover:text-[#1C1917]"
                  >
                    Reserve this protocol
                    <ArrowUpRight size={13} weight="bold" />
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Anchored Modality Marquee Bar at Bottom of Full-Screen Hero */}
      <div className="relative z-10 overflow-hidden bg-[#1C1917] py-3.5 text-white">
        <div className="animate-marquee items-center gap-8">
          {[...MODALITY_TICKER, ...MODALITY_TICKER].map((item, index) => (
            <div key={`${item}-${index}`} className="flex items-center gap-8 whitespace-nowrap">
              <span className="text-xs font-medium tracking-[0.14em] text-[#FFF5F2] uppercase sm:text-sm">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#F0751A]" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
