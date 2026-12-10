import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowsLeftRight,
  ArrowUpRight,
  Columns,
  MagnifyingGlassPlus,
  X,
  CheckCircle,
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

  const updateFromClientX = (clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(92, Math.max(8, Math.round(raw)));
    setSplitPct(clamped);
  };

  if (item.layoutMode === 'composite') {
    return (
      <div
        className={`relative w-full overflow-hidden bg-[#1C1917] ${
          large ? 'max-h-[68vh] min-h-[260px]' : item.aspectClass
        }`}
      >
        <img
          src={item.compositeImage}
          alt={`${item.title} — ${item.clinicalNote}`}
          loading="lazy"
          className={`h-full w-full ${
            large || item.containMedia ? 'max-h-[68vh] object-contain' : 'object-cover'
          }`}
        />
        <span className="font-mono-spec pointer-events-none absolute top-3 left-3 rounded-full bg-[#1C1917]/82 px-2.5 py-1 text-[10px] font-medium text-[#EDEFF0] backdrop-blur-sm">
          {item.categoryLabel}
        </span>
      </div>
    );
  }

  if (viewMode === 'split') {
    const stacked = Boolean(item.stackInSplit);
    return (
      <div
        className={`grid w-full gap-1 bg-[#EDEFF0] ${
          stacked ? 'grid-cols-1' : 'grid-cols-2'
        } ${large ? 'max-h-[66vh]' : item.aspectClass}`}
      >
        <div className="relative h-full w-full overflow-hidden bg-[#1C1917]">
          <img
            src={item.beforeImage}
            alt={`${item.title} before clinical treatment`}
            loading="lazy"
            className="h-full w-full object-cover object-center"
          />
          <span className="font-mono-spec pointer-events-none absolute bottom-2.5 left-2.5 rounded-full bg-[#1C1917]/82 px-2.5 py-0.5 text-[10px] font-medium text-[#EDEFF0] backdrop-blur-sm">
            Before
          </span>
        </div>
        <div className="relative h-full w-full overflow-hidden bg-[#1C1917]">
          <img
            src={item.afterImage}
            alt={`${item.title} after NeoSkin care`}
            loading="lazy"
            className="h-full w-full object-cover object-center"
          />
          <span className="font-mono-spec pointer-events-none absolute right-2.5 bottom-2.5 rounded-full bg-[#F0751A] px-2.5 py-0.5 text-[10px] font-semibold text-white">
            After
          </span>
        </div>
      </div>
    );
  }

  // Interactive Wipe Slider View (Left = Before, Right = After)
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
      className={`relative w-full cursor-ew-resize touch-none select-none overflow-hidden bg-[#1C1917] focus:outline-2 focus:outline-offset-[-2px] focus:outline-[#F0751A] ${
        large ? 'aspect-[4/3] max-h-[66vh]' : item.aspectClass
      }`}
    >
      <img
        src={item.beforeImage}
        alt={`${item.title} before`}
        draggable={false}
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

      <img
        src={item.afterImage}
        alt={`${item.title} after`}
        draggable={false}
        loading="lazy"
        style={{ clipPath: `inset(0 0 0 ${splitPct}%)` }}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Divider line + tactile drag handle */}
      <div
        style={{ left: `${splitPct}%` }}
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_8px_rgba(28,25,23,0.45)]"
      >
        <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#F0751A] text-white shadow-md">
          <ArrowsLeftRight size={15} weight="bold" />
        </div>
      </div>

      <span className="font-mono-spec pointer-events-none absolute bottom-2.5 left-2.5 rounded-full bg-[#1C1917]/82 px-2.5 py-0.5 text-[10px] font-medium text-[#EDEFF0] backdrop-blur-sm">
        Before
      </span>
      <span className="font-mono-spec pointer-events-none absolute right-2.5 bottom-2.5 rounded-full bg-[#F0751A] px-2.5 py-0.5 text-[10px] font-semibold text-white">
        After
      </span>
    </div>
  );
}

export function HappyClientsGallerySection({ onBookTreatment }: HappyClientsGallerySectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeCategory, setActiveCategory] = useState<GalleryCategoryId>('all');
  const [cardModes, setCardModes] = useState<Record<string, 'wipe' | 'split'>>({});
  const [lightboxCase, setLightboxCase] = useState<BeforeAfterCase | null>(null);
  const [lightboxMode, setLightboxMode] = useState<'wipe' | 'split'>('wipe');

  const filteredCases =
    activeCategory === 'all'
      ? BEFORE_AFTER_CASES
      : BEFORE_AFTER_CASES.filter((item) => item.category === activeCategory);

  const countFor = (id: GalleryCategoryId) =>
    id === 'all'
      ? BEFORE_AFTER_CASES.length
      : BEFORE_AFTER_CASES.filter((c) => c.category === id).length;

  const getMode = (item: BeforeAfterCase): 'wipe' | 'split' => {
    if (cardModes[item.id]) return cardModes[item.id];
    return item.supportsWipe ? 'wipe' : 'split';
  };

  const toggleCardMode = (id: string, current: 'wipe' | 'split') => {
    setCardModes((prev) => ({
      ...prev,
      [id]: current === 'wipe' ? 'split' : 'wipe',
    }));
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.gallery-card-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!lightboxCase) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxCase(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxCase]);

  const openLightbox = (item: BeforeAfterCase) => {
    setLightboxCase(item);
    setLightboxMode(getMode(item));
  };

  return (
    <section
      id="happy-clients"
      ref={sectionRef}
      className="scroll-mt-24 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
        {/* Section Heading & Clinical Verification Context */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl leading-[1.08] font-semibold tracking-[-0.02em] text-[#1C1917] [text-wrap:balance] sm:text-5xl">
              Happy clients,{' '}
              <span className="font-serif-accent font-normal text-[#F0751A] italic">
                real outcomes
              </span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#585858] [text-wrap:pretty] sm:text-base">
              Verified NeoSkin before-and-after documentation across acne scar remodeling,
              pigmentation clearance, hair density recovery, and permanent brow &amp; lip artistry.
            </p>
          </div>

          <div className="flex items-start gap-2.5 rounded-2xl border border-[#EDEFF0] bg-[#FFF5F2] px-4 py-3 text-xs text-[#3D3C37] lg:max-w-sm">
            <CheckCircle size={18} weight="fill" className="mt-0.5 shrink-0 text-[#F0751A]" />
            <span>
              Original NeoSkin clinical brochure photographs. Exact sitting plans and expected timelines
              are confirmed in person by our Kondapur doctors.
            </span>
          </div>
        </div>

        {/* Category Filter Pills with Framer Motion layoutId */}
        <div
          role="tablist"
          aria-label="Filter Happy Clients Before and After Gallery"
          className="mt-8 flex flex-wrap items-center gap-2 rounded-2xl border border-[#EDEFF0] bg-[#FFF5F2] p-2"
        >
          {GALLERY_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative cursor-pointer rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                  active ? 'text-white' : 'text-[#3D3C37] hover:text-[#1C1917]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="galleryCategoryPill"
                    transition={{ type: 'spring', bounce: 0.18, duration: 0.42 }}
                    className="absolute inset-0 rounded-xl bg-[#F0751A]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  <span>{cat.label}</span>
                  <span
                    className={`font-mono-spec rounded-full px-1.5 py-0.5 text-[10px] ${
                      active ? 'bg-white/20 text-white' : 'bg-white text-[#585858]'
                    }`}
                  >
                    {countFor(cat.id)}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredCases.map((item) => {
              const mode = getMode(item);
              const isWideSeries = item.id === 'facial-photo-series';

              return (
                <article
                  key={item.id}
                  className={`gallery-card-reveal group flex flex-col justify-between overflow-hidden rounded-[22px] border border-[#EDEFF0] bg-[#FFF5F2] transition-all duration-300 hover:-translate-y-1 hover:border-[#E69472]/70 hover:shadow-[0_14px_34px_rgba(28,25,23,0.08)] ${
                    isWideSeries ? 'md:col-span-2 lg:col-span-3' : ''
                  }`}
                >
                  {/* Visual Top Stage */}
                  <div className="relative overflow-hidden bg-[#1C1917]">
                    <CompareStage item={item} viewMode={mode} />

                    {/* Top Floating Actions */}
                    <div className="pointer-events-none absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
                      {item.layoutMode === 'split-pair' ? (
                        <button
                          type="button"
                          onClick={() => toggleCardMode(item.id, mode)}
                          aria-label={
                            mode === 'wipe'
                              ? `Switch ${item.title} to side-by-side view`
                              : `Switch ${item.title} to interactive wipe slider`
                          }
                          className="pointer-events-auto inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#1C1917]/82 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm transition-colors hover:bg-[#F0751A]"
                        >
                          {mode === 'wipe' ? (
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
                      ) : (
                        <span />
                      )}

                      <button
                        type="button"
                        onClick={() => openLightbox(item)}
                        aria-label={`Enlarge ${item.title} clinical photos`}
                        className="pointer-events-auto flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#1C1917]/82 text-white backdrop-blur-sm transition-colors hover:bg-[#F0751A]"
                      >
                        <MagnifyingGlassPlus size={15} />
                      </button>
                    </div>
                  </div>

                  {/* Clean Concise Card Footer */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-spec text-[11px] font-medium text-[#F0751A]">
                          {item.categoryLabel}
                        </span>
                        <span className="font-mono-spec text-[10px] text-[#585858]">
                          {item.sourceTag}
                        </span>
                      </div>

                      <h3 className="mt-1.5 text-lg font-semibold text-[#1C1917]">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#585858]">
                        {item.clinicalNote}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#E69472]/25 pt-3.5">
                      <span className="text-xs font-medium text-[#3D3C37]">
                        {item.matchedTreatment}
                      </span>
                      <button
                        type="button"
                        onClick={() => onBookTreatment(item.matchedTreatment)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#1C1917] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#F0751A]"
                      >
                        Book Similar
                        <ArrowUpRight size={13} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Lightbox Modal for High-Resolution Inspection */}
      <AnimatePresence>
        {lightboxCase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxCase(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/85 p-4 backdrop-blur-md sm:p-6"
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
                    {lightboxCase.categoryLabel} · {lightboxCase.sourceTag}
                  </span>
                  <h3 id="lightbox-case-title" className="text-lg font-semibold text-white">
                    {lightboxCase.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  {lightboxCase.layoutMode === 'split-pair' && (
                    <button
                      type="button"
                      onClick={() => setLightboxMode((m) => (m === 'wipe' ? 'split' : 'wipe'))}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#F0751A] hover:bg-[#F0751A]"
                    >
                      {lightboxMode === 'wipe' ? (
                        <>
                          <Columns size={14} />
                          Side by Side
                        </>
                      ) : (
                        <>
                          <ArrowsLeftRight size={14} />
                          Interactive Wipe
                        </>
                      )}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setLightboxCase(null)}
                    aria-label="Close clinical case viewer"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-[#F0751A] hover:bg-[#F0751A]"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              <div className="bg-[#181818]">
                <CompareStage item={lightboxCase} viewMode={lightboxMode} large />
              </div>

              <div className="flex flex-col justify-between gap-4 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center">
                <p className="text-sm text-[#EDEFF0]">{lightboxCase.clinicalNote}</p>
                <button
                  type="button"
                  onClick={() => {
                    const treatment = lightboxCase.matchedTreatment;
                    setLightboxCase(null);
                    onBookTreatment(treatment);
                  }}
                  className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F0751A] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#E69472]"
                >
                  Book {lightboxCase.matchedTreatment}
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
