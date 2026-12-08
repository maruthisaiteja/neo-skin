import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Clock, Sparkle, CheckCircle } from '@phosphor-icons/react';
import { TREATMENTS, type TreatmentPillarId } from '../data/neoskinData';

interface InteractiveTreatmentShowcaseProps {
  activePillar: 'all' | TreatmentPillarId;
  onChangePillar: (pillar: 'all' | TreatmentPillarId) => void;
  onBookTreatment: (treatmentTitle: string) => void;
}

const TAGLINE_WORDS =
  'Clinical dermatology crafted for Hyderabad skin, guided by thirty years of medical cosmetology care.'.split(
    ' '
  );

const FILTER_TABS: { id: TreatmentPillarId; label: string }[] = [
  { id: 'skin', label: 'Skin Care' },
  { id: 'hair', label: 'Hair Care' },
  { id: 'laser', label: 'Laser Aesthetics' },
  { id: 'contouring', label: 'Body & RF' },
];

export function InteractiveTreatmentShowcase({
  activePillar,
  onChangePillar,
  onBookTreatment,
}: InteractiveTreatmentShowcaseProps) {
  const taglineRef = useRef<HTMLDivElement>(null);
  const [revealedCount, setRevealedCount] = useState(0);

  const normalizedPillar: TreatmentPillarId =
    activePillar === 'all' ? 'skin' : activePillar;
  const pillarTreatments = TREATMENTS.filter((item) => item.pillar === normalizedPillar);

  const [selectedId, setSelectedId] = useState(pillarTreatments[0]?.id ?? 'hydra-facial');

  useEffect(() => {
    const first = pillarTreatments[0];
    if (first && !pillarTreatments.some((t) => t.id === selectedId)) {
      setSelectedId(first.id);
    }
  }, [normalizedPillar, pillarTreatments, selectedId]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setRevealedCount(TAGLINE_WORDS.length);
      return;
    }

    let rafId = 0;
    const updateWords = () => {
      rafId = 0;
      const el = taglineRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.25;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
      setRevealedCount(Math.round(progress * TAGLINE_WORDS.length));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateWords);
      }
    };

    updateWords();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const activeItem =
    pillarTreatments.find((item) => item.id === selectedId) ?? pillarTreatments[0];

  return (
    <>
      {/* Word-by-Word Scroll Tagline Reveal */}
      <section className="bg-[#FFF5F2] py-16 sm:py-24">
        <div ref={taglineRef} className="mx-auto max-w-[920px] px-4 text-center sm:px-8">
          <p className="text-3xl leading-[1.22] font-semibold tracking-[-0.02em] [text-wrap:balance] sm:text-5xl">
            {TAGLINE_WORDS.map((word, index) => {
              const active = index < revealedCount;
              const isHighlight =
                word.toLowerCase().includes('thirty') || word.toLowerCase().includes('years');
              return (
                <span
                  key={`${word}-${index}`}
                  className={`inline-block transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    active
                      ? isHighlight
                        ? 'text-[#F0751A] opacity-100'
                        : 'text-[#1C1917] opacity-100'
                      : 'text-[#1C1917] opacity-25'
                  }`}
                >
                  {word}
                  {index < TAGLINE_WORDS.length - 1 ? '\u00A0' : ''}
                </span>
              );
            })}
          </p>
        </div>
      </section>

      {/* Interactive Visual Treatment Explorer (Replaces Text-Heavy 14-Card Grid) */}
      <section id="treatments-directory" className="scroll-mt-24 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h2 className="text-3xl leading-[1.1] font-semibold tracking-[-0.02em] text-[#1C1917] sm:text-5xl">
                Explore protocols{' '}
                <span className="font-serif-accent font-normal text-[#F0751A] italic">
                  visually
                </span>
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#585858] sm:text-base">
                Tap any treatment row to inspect its medical device, session time, and expected
                outcomes—without reading walls of text.
              </p>
            </div>

            {/* Category Switcher Pills */}
            <div
              role="tablist"
              aria-label="Treatment categories"
              className="flex flex-wrap gap-2 rounded-2xl border border-[#EDEFF0] bg-[#FAFAFA] p-1.5"
            >
              {FILTER_TABS.map((tab) => {
                const isSelected = normalizedPillar === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => onChangePillar(tab.id)}
                    className={`relative cursor-pointer rounded-xl px-4 py-2 text-xs font-medium transition-colors duration-200 sm:text-sm ${
                      isSelected ? 'text-white' : 'text-[#3D3C37] hover:text-[#1C1917]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="visual-pillar-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-[#F0751A]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Split Visual Panel */}
          <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-12">
            {/* Left: Sleek Interactive Selector Rows */}
            <div className="flex flex-col justify-center gap-2.5 lg:col-span-5">
              {pillarTreatments.map((item, idx) => {
                const isSelected = item.id === activeItem?.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`group flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isSelected
                        ? 'border-[#F0751A] bg-[#FFF5F2] shadow-[0_14px_30px_-16px_rgba(240,117,26,0.28)]'
                        : 'border-[#EDEFF0] bg-white hover:border-[#E69472]'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`font-mono-spec text-xs font-semibold ${
                          isSelected ? 'text-[#F0751A]' : 'text-[#818181]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <p className="text-base font-semibold text-[#1C1917]">{item.title}</p>
                        <p className="mt-0.5 text-xs text-[#585858]">{item.technology}</p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      {item.highlight && (
                        <span className="hidden rounded-full bg-[#E69472]/25 px-2.5 py-0.5 text-[10px] font-semibold text-[#9a3d06] sm:inline-block">
                          {item.highlight}
                        </span>
                      )}
                      <ArrowUpRight
                        size={16}
                        weight="bold"
                        className={`transition-transform duration-300 ${
                          isSelected
                            ? 'translate-x-0.5 -translate-y-0.5 text-[#F0751A]'
                            : 'text-[#818181] group-hover:text-[#1C1917]'
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Rich Animated Visual Spotlight Card */}
            {activeItem && (
              <div className="lg:col-span-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeItem.id}
                    initial={{ opacity: 0, y: 12, scale: 0.99 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.99 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="grid h-full overflow-hidden rounded-[28px] border border-[#E69472]/35 bg-[#1C1917] text-white sm:grid-cols-12"
                  >
                    <div className="relative min-h-[260px] sm:col-span-6 sm:min-h-[420px]">
                      <img
                        src={activeItem.image}
                        alt={activeItem.title}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/80 via-transparent to-transparent"
                        aria-hidden="true"
                      />
                      {activeItem.highlight && (
                        <span className="absolute top-4 left-4 inline-flex items-center gap-1 rounded-full bg-[#F0751A] px-3 py-1 text-xs font-semibold text-white">
                          <Sparkle size={12} weight="fill" />
                          {activeItem.highlight}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col justify-between p-6 sm:col-span-6 sm:p-8">
                      <div>
                        <span className="font-mono-spec text-xs text-[#E69472] uppercase">
                          Kondapur Protocol Spotlight
                        </span>
                        <h3 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
                          {activeItem.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#EDEFF0]">
                          {activeItem.summary}
                        </p>

                        <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-[#959595]">Technology</span>
                            <span className="font-semibold text-white">{activeItem.technology}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-[#959595]">Session Time</span>
                            <span className="font-mono-spec inline-flex items-center gap-1 text-[#FFF5F2]">
                              <Clock size={13} className="text-[#F0751A]" />
                              {activeItem.duration}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-[#959595]">Outcome</span>
                            <span className="inline-flex items-center gap-1 font-medium text-[#E69472]">
                              <CheckCircle size={13} weight="fill" />
                              {activeItem.expectedResult}
                            </span>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onBookTreatment(activeItem.title)}
                        className="btn-sheen mt-7 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F0751A] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#d86410] active:scale-[0.98]"
                      >
                        <span>Book {activeItem.title}</span>
                        <ArrowUpRight size={16} weight="bold" />
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
