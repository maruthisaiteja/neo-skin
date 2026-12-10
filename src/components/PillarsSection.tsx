import { motion } from 'framer-motion';
import { ArrowUpRight } from '@phosphor-icons/react';
import { TREATMENT_PILLARS, type TreatmentPillarId } from '../data/neoskinData';

interface PillarsSectionProps {
  onSelectPillar: (pillar: TreatmentPillarId) => void;
}

export function PillarsSection({ onSelectPillar }: PillarsSectionProps) {
  return (
    <section
      id="pillars"
      className="scroll-mt-24 bg-[#FAFAFA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl leading-[1.1] font-semibold tracking-[-0.02em] text-[#1C1917] [text-wrap:balance] sm:text-5xl">
              Three clinical pillars under{' '}
              <span className="font-serif-accent font-normal text-[#F0751A] italic">
                one roof
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#585858] [text-wrap:pretty] sm:text-base">
            Select a clinical discipline below to filter our Kondapur procedures, medical devices,
            and targeted treatment programs.
          </p>
        </div>

        {/* Beauty Categories 3-Column Interactive Showcase */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {TREATMENT_PILLARS.map((pillar, index) => (
            <motion.article
              key={pillar.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{
                delay: index * 0.08,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={() => onSelectPillar(pillar.id)}
              className="group relative flex min-h-[480px] cursor-pointer flex-col justify-between overflow-hidden rounded-[24px] border border-[#EDEFF0] bg-[#1C1917] p-6 sm:min-h-[580px] sm:p-8"
            >
              {/* Background Visual with Smooth Zoom */}
              <img
                src={pillar.image}
                alt={pillar.headline}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
              {/* Editorial Charcoal & Warm Scrim */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/92 via-[#1C1917]/30 to-[#1C1917]/15 transition-opacity duration-500 group-hover:opacity-90"
                aria-hidden="true"
              />

              {/* Top Row: Rotated Vertical Display Title + Protocol Count */}
              <div className="relative z-10 flex items-start justify-between">
                <span
                  style={{ writingMode: 'vertical-rl' }}
                  className="rotate-180 text-2xl font-medium tracking-[0.06em] text-white/90 lowercase transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 sm:text-3xl"
                >
                  {pillar.verticalTitle}
                </span>

                <span className="font-mono-spec rounded-full border border-white/25 bg-[#1C1917]/55 px-3 py-1 text-[11px] text-[#FFF5F2] backdrop-blur-md">
                  {pillar.count}
                </span>
              </div>

              {/* Bottom Content + Specular Sheen Pill */}
              <div className="relative z-10 space-y-4">
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight text-white">
                    {pillar.headline}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#EDEFF0]/90 [text-wrap:pretty]">
                    {pillar.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectPillar(pillar.id);
                  }}
                  className="btn-sheen inline-flex items-center gap-2 rounded-full bg-[#FFF5F2] px-5 py-2.5 text-xs font-semibold text-[#1C1917] transition-all duration-300 group-hover:bg-[#F0751A] group-hover:text-white active:scale-[0.98]"
                >
                  <span>{pillar.cta}</span>
                  <ArrowUpRight size={15} weight="bold" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
