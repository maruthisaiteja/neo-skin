import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowsLeftRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle,
  Columns,
  MagnifyingGlassPlus,
  X,
} from '@phosphor-icons/react';
import {
  BEFORE_AFTER_CASES,
  GALLERY_CATEGORIES,
  type BeforeAfterCase,
  type GalleryCategoryId,
} from '../data/neoskinData';

gsap.registerPlugin(ScrollTrigger);

interface HappyClientsGallerySectionProps {
  onBookTreatment: (treatmentTitle: string) => void;
}

interface CompareStageProps {
  item: BeforeAfterCase;
  viewMode: 'wipe' | 'split';
  large?: boolean;
}

function CompareStage({ item, viewMode, large = false }: CompareStageProps) {
  const [splitPct, setSplitPct] = useState(item.compareDefaultSplit ?? 50);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  useEffect(() => {
    setSplitPct(item.compareDefaultSplit ?? 50);
  }, [item.id, item.compareDefaultSplit]);

  const updateFromClientX = (clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.min(92, Math.max(8, Math.round(raw))));
  };

  if (item.layoutMode === 'composite') {
    return (
      <div
        className={`relative flex w-full items-center justify-center overflow-hidden bg-[#181818] ${
          large ? 'max-h-[68vh] min-h-[300px]' : 'h-[320px] sm:h-[420px]'
        }`}
      >
        <img
          src={item.compositeImage}
          alt={`${item.title} — ${item.clinicalNote}`}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  if (viewMode === 'split') {
    const stacked = Boolean(item.stackInSplit);
    return (
      <div
        className={`grid w-full gap-1.5 bg-[#1C1917] p-1.5 ${
          stacked ? 'grid-cols-1 grid-rows-2' : 'grid-cols-2'
        } ${large ? 'h-[62vh] max-h-[620px]' : 'h-[320px] sm:h-[420px]'}`}
      >
        <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#181818]">
          <img
            src={item.beforeImage}
            alt={`${item.title} before clinical treatment`}
            className={`h-full w-full ${stacked ? 'object-contain' : 'object-cover object-center'}`}
          />
          <span className="font-mono-spec pointer-events-none absolute bottom-2.5 left-2.5 rounded-full bg-[#1C1917]/88 px-2.5 py-0.5 text-[10px] font-medium text-[#EDEFF0] backdrop-blur-sm">
            Before
          </span>
        </div>
        <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#181818]">
          <img
            src={item.afterImage}
            alt={`${item.title} after NeoSkin care`}
            className={`h-full w-full ${stacked ? 'object-contain' : 'object-cover object-center'}`}
          />
          <span className="font-mono-spec pointer-events-none absolute right-2.5 bottom-2.5 rounded-full bg-[#F0751A] px-2.5 py-0.5 text-[10px] font-semibold text-white">
            After
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={stageRef}
      role="slider"
      tabIndex={0}
      aria-label={`Slide to compare before and after for ${item.title}`}
      aria-valuemin={8}
      aria-valuemax={92}
      aria-valuenow={splitPct}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          setSplitPct((p) => Math.max(8, p - 5));
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          setSplitPct((p) => Math.min(92, p + 5));
        }
      }}
      onPointerDown={(e) => {
        draggingRef.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (!draggingRef.current) return;
        updateFromClientX(e.clientX);
      }}
      onPointerUp={(e) => {
        draggingRef.current = false;
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      }}
      className={`relative w-full cursor-ew-resize touch-none select-none overflow-hidden bg-[#181818] focus:outline-2 focus:outline-offset-[-2px] focus:outline-[#F0751A] ${
        large ? 'h-[62vh] max-h-[620px]' : 'h-[320px] sm:h-[420px]'
      }`}
    >
      <img
        src={item.beforeImage}
        alt={`${item.title} before`}
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full object-contain"
      />
      <img
        src={item.afterImage}
        alt={`${item.title} after`}
        draggable={false}
        style={{ clipPath: `inset(0 0 0 ${splitPct}%)` }}
        className="pointer-events-none absolute inset-0 h-full w-full object-contain"
      />

      <div
        style={{ left: `${splitPct}%` }}
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_8px_rgba(28,25,23,0.65)]"
      >
        <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#F0751A] text-white shadow-lg">
          <ArrowsLeftRight size={16} weight="bold" />
        </div>
      </div>

      <span className="font-mono-spec pointer-events-none absolute bottom-3 left-3 rounded-full bg-[#1C1917]/88 px-3 py-1 text-[11px] font-medium text-[#EDEFF0] backdrop-blur-sm">
        Before
      </span>
      <span className="font-mono-spec pointer-events-none absolute right-3 bottom-3 rounded-full bg-[#F0751A] px-3 py-1 text-[11px] font-semibold text-white">
        After
      </span>
    </div>
  );
}

export function HappyClientsGallerySection({ onBookTreatment }: HappyClientsGallerySectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeCategory, setActiveCategory] = useState<GalleryCategoryId>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewModeOverride, setViewModeOverride] = useState<Record<string, 'wipe' | 'split'>>({});
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const filteredCases =
    activeCategory === 'all'
      ? BEFORE_AFTER_CASES
      : BEFORE_AFTER_CASES.filter((item) => item.category === activeCategory);

  const safeIndex = Math.min(activeIndex, Math.max(0, filteredCases.length - 1));
  const currentCase = filteredCases[safeIndex] ?? BEFORE_AFTER_CASES[0];

  const getMode = (item: BeforeAfterCase): 'wipe' | 'split' => {
    if (viewModeOverride[item.id]) return viewModeOverride[item.id];
    return item.supportsWipe ? 'wipe' : 'split';
  };

  const currentMode = getMode(currentCase);

  const countFor = (id: GalleryCategoryId) =>
    id === 'all'
      ? BEFORE_AFTER_CASES.length
      : BEFORE_AFTER_CASES.filter((c) => c.category === id).length;

  const handleCategoryChange = (id: GalleryCategoryId) => {
    setActiveCategory(id);
    setActiveIndex(0);
  };

  const stepCase = (dir: -1 | 1) => {
    setActiveIndex((prev) => (prev + dir + filteredCases.length) % filteredCases.length);
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.theater-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  return (
    <section
      id="happy-clients"
      ref={sectionRef}
      className="scroll-mt-24 bg-[#1C1917] py-16 text-white sm:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
        {/* Header & Category Selector Pills */}
        <div className="theater-reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl leading-[1.08] font-semibold tracking-[-0.02em] text-white [text-wrap:balance] sm:text-5xl">
              Happy clients,{' '}
              <span className="font-serif-accent font-normal text-[#E69472] italic">
                real outcomes
              </span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#B5B0AC] [text-wrap:pretty] sm:text-base">
              Browse original NeoSkin clinical before-and-after results interactively without
              scrolling through endless image grids.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter Happy Clients Before and After Gallery"
            className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/12 bg-white/[0.04] p-1.5"
          >
            {GALLERY_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`relative cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active ? 'text-white' : 'text-[#EDEFF0] hover:text-[#E69472]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="theaterCategoryPill"
                      transition={{ type: 'spring', bounce: 0.18, duration: 0.42 }}
                      className="absolute inset-0 rounded-xl bg-[#F0751A]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>{cat.label}</span>
                    <span
                      className={`font-mono-spec rounded-full px-1.5 py-0.5 text-[10px] ${
                        active ? 'bg-white/20 text-white' : 'bg-white/10 text-[#B5B0AC]'
                      }`}
                    >
                      {countFor(cat.id)}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Theater Showcase + Filmstrip Navigator */}
        <div className="theater-reveal mt-8 grid items-stretch gap-6 lg:grid-cols-12">
          {/* Left: High-Clarity Interactive Stage */}
          <div className="flex flex-col overflow-hidden rounded-[26px] border border-white/12 bg-[#181818] shadow-[0_24px_56px_-22px_rgba(0,0,0,0.6)] lg:col-span-7">
            {/* Top Stage Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2">
                <span className="font-mono-spec rounded-full bg-[#F0751A]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#E69472]">
                  {currentCase.categoryLabel}
                </span>
                <span className="font-mono-spec text-[11px] text-[#959595]">
                  Case {String(safeIndex + 1).padStart(2, '0')} /{' '}
                  {String(filteredCases.length).padStart(2, '0')}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {currentCase.layoutMode === 'split-pair' && (
                  <button
                    type="button"
                    onClick={() =>
                      setViewModeOverride((prev) => ({
                        ...prev,
                        [currentCase.id]: currentMode === 'wipe' ? 'split' : 'wipe',
                      }))
                    }
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/18 bg-white/[0.05] px-3 py-1 text-[11px] font-medium text-white transition-colors hover:border-[#F0751A] hover:bg-[#F0751A]"
                  >
                    {currentMode === 'wipe' ? (
                      <>
                        <Columns size={13} />
                        Side by Side
                      </>
                    ) : (
                      <>
                        <ArrowsLeftRight size={13} />
                        Slide Wipe
                      </>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`Enlarge ${currentCase.title} clinical photos`}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/18 bg-white/[0.05] px-3 py-1 text-[11px] font-medium text-white transition-colors hover:border-[#F0751A] hover:bg-[#F0751A]"
                >
                  <MagnifyingGlassPlus size={14} />
                  <span>Zoom</span>
                </button>
              </div>
            </div>

            {/* Active Case Interactive Photo Area */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentCase.id}
                initial={{ opacity: 0.45 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.45 }}
                transition={{ duration: 0.22 }}
              >
                <CompareStage item={currentCase} viewMode={currentMode} />
              </motion.div>
            </AnimatePresence>

            {/* Bottom Controls + Active Title Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-3.5 sm:px-5">
              <div>
                <h3 className="text-base font-semibold text-white sm:text-lg">
                  {currentCase.title}
                </h3>
                <p className="text-xs text-[#B5B0AC]">{currentCase.clinicalNote}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepCase(-1)}
                  aria-label="Previous client outcome"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/18 bg-white/[0.05] text-white transition-colors hover:border-[#F0751A] hover:bg-[#F0751A]"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => stepCase(1)}
                  aria-label="Next client outcome"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/18 bg-white/[0.05] text-white transition-colors hover:border-[#F0751A] hover:bg-[#F0751A]"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Right: Case Selector Strip & Instant Protocol Booking */}
          <div className="flex flex-col justify-between rounded-[26px] border border-white/12 bg-[#222327] p-5 sm:p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-spec text-[11px] font-semibold text-[#E69472] uppercase">
                  Select Client Outcome ({filteredCases.length})
                </span>
                <span className="font-mono-spec text-[10px] text-[#959595]">
                  {currentCase.sourceTag}
                </span>
              </div>

              {/* Compact Visual Thumbnail Switcher Grid */}
              <div className="mt-4 grid max-h-[340px] grid-cols-1 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-2">
                {filteredCases.map((item, idx) => {
                  const selected = idx === safeIndex;
                  const thumbSrc =
                    item.layoutMode === 'composite' ? item.compositeImage : item.afterImage;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-current={selected ? 'true' : undefined}
                      className={`group flex cursor-pointer items-center gap-2.5 rounded-xl border p-2 text-left transition-all ${
                        selected
                          ? 'border-[#F0751A] bg-[#F0751A]/15 text-white'
                          : 'border-white/10 bg-white/[0.03] text-[#EDEFF0] hover:border-[#E69472]/60 hover:bg-white/[0.07]'
                      }`}
                    >
                      <img
                        src={thumbSrc}
                        alt=""
                        loading="lazy"
                        className="h-11 w-14 shrink-0 rounded-lg bg-[#181818] object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <span className="font-mono-spec block text-[9px] text-[#E69472]">
                          #{String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="mt-0.5 block truncate text-xs font-semibold">
                          {item.title}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Matched Protocol Conversion Card */}
            <div className="mt-5 space-y-3 border-t border-white/10 pt-4">
              <div className="flex items-start gap-2 text-xs text-[#B5B0AC]">
                <CheckCircle size={16} weight="fill" className="mt-0.5 shrink-0 text-[#F0751A]" />
                <span>
                  Suggested Kondapur protocol for this result:{' '}
                  <strong className="text-white">{currentCase.matchedTreatment}</strong>.
                  Individualized evaluation applies.
                </span>
              </div>

              <button
                type="button"
                onClick={() => onBookTreatment(currentCase.matchedTreatment)}
                className="btn-sheen flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F0751A] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#d86410] active:scale-[0.98]"
              >
                <span>Book {currentCase.matchedTreatment}</span>
                <ArrowUpRight size={16} weight="bold" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/88 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="lightbox-case-title"
              className="w-full max-w-4xl overflow-hidden rounded-[24px] border border-white/15 bg-[#1C1917] text-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div>
                  <span className="font-mono-spec text-[11px] font-medium text-[#E69472]">
                    {currentCase.categoryLabel} · {currentCase.sourceTag}
                  </span>
                  <h3 id="lightbox-case-title" className="text-lg font-semibold text-white">
                    {currentCase.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close clinical case viewer"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-[#F0751A] hover:bg-[#F0751A]"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="bg-[#181818]">
                <CompareStage item={currentCase} viewMode={currentMode} large />
              </div>

              <div className="flex flex-col justify-between gap-4 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center">
                <p className="text-sm text-[#EDEFF0]">{currentCase.clinicalNote}</p>
                <button
                  type="button"
                  onClick={() => {
                    const treatment = currentCase.matchedTreatment;
                    setLightboxOpen(false);
                    onBookTreatment(treatment);
                  }}
                  className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F0751A] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#E69472]"
                >
                  Book {currentCase.matchedTreatment}
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
