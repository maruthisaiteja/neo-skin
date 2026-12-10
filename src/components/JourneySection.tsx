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
  blush: 'bg-white text-[#1C1917] border-[#E69472]/35',
  white: 'bg-white text-[#1C1917] border-[#EDEFF0]',
  peach: 'bg-[#FFF5F2] text-[#1C1917] border-[#E69472]/45',
  charcoal: 'bg-[#1C1917] text-white border-[#3D3C37]',
};

export function JourneySection({ onBookClick }: JourneySectionProps) {
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rowRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.journey-h-card', {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: rowRef.current,
          start: 'top 84%',
          once: true,
        },
      });
    }, rowRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      className="scroll-mt-24 bg-[#FFF5F2] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <h2 className="text-3xl leading-[1.1] font-semibold tracking-[-0.02em] text-[#1C1917] sm:text-5xl">
              Your four-step{' '}
              <span className="font-serif-accent font-normal text-[#F0751A] italic">
                clinical journey
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onBookClick}
            className="btn-sheen inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-[#1C1917] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#F0751A] sm:text-sm"
          >
            <span>Start Step 01 in Kondapur</span>
            <ArrowUpRight size={15} weight="bold" />
          </button>
        </div>

        {/* Compact 4-Column Horizontal Journey Cards */}
        <div
          ref={rowRef}
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
        >
          {JOURNEY_STEPS.map((item) => {
            const isDark = item.surface === 'charcoal';
            return (
              <article
                key={item.step}
                className={`journey-h-card group flex flex-col justify-between rounded-[22px] border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_-16px_rgba(28,25,23,0.16)] ${
                  SURFACE_CLASSES[item.surface]
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono-spec rounded-full px-3 py-1 text-[11px] font-semibold ${
                        isDark
                          ? 'bg-white/12 text-[#E69472]'
                          : 'bg-[#FFF5F2] text-[#F0751A] ring-1 ring-[#E69472]/30'
                      }`}
                    >
                      Step {item.step}
                    </span>
                    <span
                      className={`font-mono-spec text-[10px] ${
                        isDark ? 'text-[#B5B0AC]' : 'text-[#7A7A7A]'
                      }`}
                    >
                      {item.step} / 04
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl leading-[1.2] font-semibold tracking-[-0.015em]">
                    {item.title}{' '}
                    <span
                      className={`font-serif-accent font-normal italic ${
                        isDark ? 'text-[#E69472]' : 'text-[#F0751A]'
                      }`}
                    >
                      {item.italicWord}
                    </span>
                  </h3>

                  <p
                    className={`mt-2.5 text-sm leading-relaxed [text-wrap:pretty] ${
                      isDark ? 'text-[#EDEFF0]' : 'text-[#585858]'
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                <div
                  className={`mt-5 border-t pt-3 text-[11px] font-medium ${
                    isDark
                      ? 'border-white/12 text-[#E69472]'
                      : 'border-[#EDEFF0] text-[#585858]'
                  }`}
                >
                  {item.detail}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
