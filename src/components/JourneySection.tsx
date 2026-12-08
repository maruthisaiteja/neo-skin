import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from '@phosphor-icons/react';
import { JOURNEY_STEPS } from '../data/neoskinData';

gsap.registerPlugin(ScrollTrigger);

interface JourneySectionProps {
  onBookClick: () => void;
}

const SURFACE_CLASSES = {
  blush: 'bg-[#FFF5F2] text-[#1C1917] border-[#E69472]/40',
  white: 'bg-white text-[#1C1917] border-[#EDEFF0]',
  peach: 'bg-[#E69472] text-[#1C1917] border-[#d37e5c]',
  charcoal: 'bg-[#1C1917] text-white border-[#3D3C37]',
};

export function JourneySection({ onBookClick }: JourneySectionProps) {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !stageRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const container = stageRef.current;
      if (!container) return;

      const wrappers = gsap.utils.toArray<HTMLElement>('.journey-card-wrap', container);

      wrappers.forEach((wrapper, idx) => {
        if (idx === wrappers.length - 1) return;
        const inner = wrapper.querySelector<HTMLElement>('.journey-card-inner');
        const nextWrapper = wrappers[idx + 1];
        if (!inner || !nextWrapper) return;

        ScrollTrigger.create({
          trigger: wrapper,
          start: 'top 108px',
          endTrigger: container,
          end: 'bottom bottom',
          pin: true,
          pinSpacing: false,
          invalidateOnRefresh: true,
        });

        gsap.to(inner, {
          rotateX: 12,
          scale: 0.91,
          opacity: 0.38,
          y: -14,
          transformOrigin: 'top center',
          ease: 'none',
          scrollTrigger: {
            trigger: nextWrapper,
            start: 'top 85%',
            end: 'top 136px',
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="journey"
      className="scroll-mt-24 bg-[#FAFAFA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <h2 className="text-3xl leading-[1.1] font-semibold tracking-[-0.02em] text-[#1C1917] sm:text-5xl">
              Your four-step{' '}
              <span className="font-serif-accent font-normal text-[#F0751A] italic">
                clinical journey
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#585858] sm:text-base">
            Structured medical supervision at TVRR Majestic Kondapur from initial skin mapping
            through post-care recovery.
          </p>
        </div>

        {/* Beauty Studio Pinned 3D-Tipping Scroll Stage */}
        <div
          ref={stageRef}
          style={{ perspective: '1200px' }}
          className="relative space-y-6 lg:space-y-[16vh] lg:pb-12"
        >
          {JOURNEY_STEPS.map((item, idx) => {
            const isDark = item.surface === 'charcoal';
            return (
              <div
                key={item.step}
                className="journey-card-wrap"
                style={{ zIndex: idx + 1 }}
              >
                <div
                  className={`journey-card-inner flex min-h-[320px] flex-col justify-between rounded-[28px] border p-7 shadow-[0_24px_60px_-24px_rgba(28,25,23,0.16)] sm:min-h-[380px] sm:p-12 ${
                    SURFACE_CLASSES[item.surface]
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <span
                      className={`font-mono-spec rounded-full px-3.5 py-1 text-xs font-medium ${
                        isDark
                          ? 'bg-white/10 text-[#FFF5F2]'
                          : item.surface === 'peach'
                            ? 'bg-white/60 text-[#1C1917]'
                            : 'bg-[#F0751A]/12 text-[#F0751A]'
                      }`}
                    >
                      Step {item.step} of 04
                    </span>

                    <span
                      className={`text-xs font-medium ${
                        isDark ? 'text-[#E69472]' : 'text-[#585858]'
                      }`}
                    >
                      {item.detail}
                    </span>
                  </div>

                  <div className="mt-8 grid items-end gap-6 lg:grid-cols-12">
                    <h3 className="text-3xl leading-[1.08] font-semibold tracking-[-0.02em] sm:text-5xl lg:col-span-6">
                      {item.title}{' '}
                      <span
                        className={`font-serif-accent font-normal italic ${
                          isDark
                            ? 'text-[#F0751A]'
                            : item.surface === 'peach'
                              ? 'text-white'
                              : 'text-[#F0751A]'
                        }`}
                      >
                        {item.italicWord}
                      </span>
                    </h3>

                    <div className="space-y-5 lg:col-span-6">
                      <p
                        className={`text-base leading-relaxed [text-wrap:pretty] sm:text-lg ${
                          isDark ? 'text-[#EDEFF0]' : 'text-[#3D3C37]'
                        }`}
                      >
                        {item.description}
                      </p>

                      {idx === JOURNEY_STEPS.length - 1 && (
                        <button
                          type="button"
                          onClick={onBookClick}
                          className="btn-sheen inline-flex items-center gap-2 rounded-full bg-[#F0751A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#d86410]"
                        >
                          Start Step 01 in Kondapur
                          <ArrowUpRight size={16} weight="bold" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
