import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Quotes,
  CheckCircle,
  Sparkle,
  ShieldCheck,
  ArrowsLeftRight,
  ArrowDown,
} from '@phosphor-icons/react';
import { CLINICAL_TIMELINE, DOCTORS } from '../data/neoskinData';

interface ResultsStageSectionProps {
  onExploreGallery?: () => void;
}

export function ResultsStageSection({ onExploreGallery }: ResultsStageSectionProps) {
  const [activePhase, setActivePhase] = useState(0);
  const [claritySlider, setClaritySlider] = useState(50);
  const activeMilestone = CLINICAL_TIMELINE[activePhase] ?? CLINICAL_TIMELINE[0];

  return (
    <section
      id="results"
      className="scroll-mt-24 bg-[#1C1917] py-16 text-white sm:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left: Clinic Suite + Real NeoSkin Pigmentation Before/After Compare */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#222327]"
            >
              <img
                src="/images/clinic-suite.jpg"
                alt="NeoSkin Kondapur sterile consultation and laser suite"
                className="h-64 w-full object-cover sm:h-72"
              />
              <div className="p-4">
                <p className="font-mono-spec text-xs text-[#E69472]">TVRR Majestic · Floor 4</p>
                <p className="mt-1 text-sm font-medium text-white">
                  Private clinical suites designed for quiet comfort
                </p>
              </div>
            </motion.div>

            {/* Real NeoSkin Pigmentation Case Slider */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ delay: 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#222327] sm:translate-y-4"
            >
              <div className="relative h-64 w-full overflow-hidden sm:h-72">
                <img
                  src="/images/gallery/pigmentation-treatment-before.webp"
                  alt="Facial pigmentation before NeoSkin treatment"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <img
                  src="/images/gallery/pigmentation-treatment-after.webp"
                  alt="Clear even skin tone after NeoSkin pigmentation treatment"
                  style={{ clipPath: `inset(0 0 0 ${claritySlider}%)` }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div
                  style={{ left: `${claritySlider}%` }}
                  className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_8px_rgba(0,0,0,0.5)]"
                />
                <span className="font-mono-spec absolute top-3 left-3 rounded-full bg-[#1C1917]/82 px-2.5 py-1 text-[10px] text-[#EDEFF0]">
                  Before
                </span>
                <span className="font-mono-spec absolute top-3 right-3 rounded-full bg-[#F0751A] px-2.5 py-1 text-[10px] font-semibold text-white">
                  After
                </span>
              </div>

              <div className="space-y-2 p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1 font-medium text-[#E69472]">
                    <ArrowsLeftRight size={14} />
                    Pigmentation case compare
                  </span>
                  <span className="font-mono-spec text-[#F0751A]">{claritySlider}%</span>
                </div>
                <input
                  aria-label="Slide to compare before and after pigmentation treatment"
                  type="range"
                  min={8}
                  max={92}
                  value={claritySlider}
                  onChange={(e) => setClaritySlider(Number(e.target.value))}
                  className="w-full accent-[#F0751A]"
                />
              </div>
            </motion.div>
          </div>

          {/* Right: Interactive 8-Week Milestone Switcher + Verified Review */}
          <div className="space-y-6 lg:col-span-6 lg:pl-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-3xl leading-[1.1] font-semibold tracking-[-0.02em] text-white sm:text-5xl">
                  Visible progression across{' '}
                  <span className="font-serif-accent font-normal text-[#E69472] italic">
                    eight weeks
                  </span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#B5B0AC] sm:text-base">
                  Inspect each stage of recovery—from immediate post-facial calm to deeper dermal
                  remodeling.
                </p>
              </div>
            </div>

            {onExploreGallery && (
              <button
                type="button"
                onClick={onExploreGallery}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#F0751A]/50 bg-[#F0751A]/15 px-4 py-2 text-xs font-semibold text-[#E69472] transition-colors hover:bg-[#F0751A] hover:text-white"
              >
                <span>Browse all 13 Before &amp; After client cases below</span>
                <ArrowDown size={14} />
              </button>
            )}

              {/* Interactive Milestone Tabs */}
              <div className="grid grid-cols-3 gap-2">
                {CLINICAL_TIMELINE.map((item, idx) => {
                  const active = idx === activePhase;
                  return (
                    <button
                      key={item.phase}
                      type="button"
                      onClick={() => setActivePhase(idx)}
                      aria-pressed={active}
                      className={`cursor-pointer rounded-xl border px-3 py-2.5 text-left transition-colors ${
                        active
                          ? 'border-[#F0751A] bg-[#F0751A] text-white'
                          : 'border-white/12 bg-white/[0.04] text-[#EDEFF0] hover:border-[#E69472]'
                      }`}
                    >
                      <span className="font-mono-spec block text-[10px] opacity-90">
                        0{idx + 1}
                      </span>
                      <span className="mt-0.5 block text-xs font-semibold">{item.phase}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMilestone.phase}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-2xl border border-white/12 bg-white/[0.05] p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-spec text-xs font-medium text-[#F0751A]">
                      {activeMilestone.phase}
                    </span>
                    <CheckCircle size={16} weight="fill" className="text-[#E69472]" />
                  </div>
                  <h3 className="mt-1.5 text-lg font-semibold text-white">
                    {activeMilestone.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#B5B0AC]">{activeMilestone.detail}</p>
                </motion.div>
              </AnimatePresence>

              {/* Verified Testimonial from neoskin.in */}
              <blockquote className="rounded-2xl border border-[#E69472]/30 bg-[#FFF5F2] p-6 text-[#1C1917]">
                <Quotes size={22} weight="fill" className="text-[#F0751A]" />
                <p className="mt-2 text-sm leading-relaxed text-[#3D3C37] sm:text-base">
                  &ldquo;I visited NeoSkin for laser scar care. The doctors explained every session
                  clearly, the treatment was comfortable, and the improvement in my skin texture has
                  given me real confidence.&rdquo;
                </p>
                <footer className="mt-3 flex items-center justify-between text-xs font-semibold text-[#1C1917]">
                  <span>Arvind Kumar · Verified NeoSkin Patient</span>
                  <span className="font-mono-spec text-[#F0751A]">Laser &amp; Scar Care</span>
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>
  );
}

export function DoctorsSection() {
  return (
    <section id="doctors" className="scroll-mt-24 bg-[#FFF5F2] py-16 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="text-3xl leading-[1.1] font-semibold tracking-[-0.02em] text-[#1C1917] sm:text-5xl">
                Guided by senior{' '}
                <span className="font-serif-accent font-normal text-[#F0751A] italic">
                  cosmetologists
                </span>
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E69472]/40 bg-white px-4 py-2 text-xs font-medium text-[#3D3C37]">
              <ShieldCheck size={16} weight="fill" className="text-[#F0751A]" />
              <span>Evidence-based medical cosmetology team</span>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {DOCTORS.map((doc, idx) => (
              <motion.article
                key={doc.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ delay: idx * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col justify-between rounded-2xl border border-[#E69472]/30 bg-white p-6 shadow-[0_12px_30px_-16px_rgba(28,25,23,0.1)]"
              >
                <div>
                  <div className="flex items-center gap-4">
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-[#E69472]/40 bg-[#FFF5F2] p-1">
                      <img
                        src={doc.image}
                        alt={doc.name}
                        className="h-full w-full rounded-xl object-cover object-top"
                      />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-[#1C1917]">{doc.name}</h3>
                      <p className="mt-0.5 text-xs font-semibold text-[#F0751A]">
                        {doc.credentials}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#FFF5F2] px-3 py-1 text-xs font-medium text-[#3D3C37]">
                    <Sparkle size={12} weight="fill" className="text-[#F0751A]" />
                    {doc.specialty}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#585858] [text-wrap:pretty]">
                    {doc.bio}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
  );
}
