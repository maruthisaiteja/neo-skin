import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CaretDown,
  MapPin,
  PhoneCall,
  Clock,
  EnvelopeSimple,
  ArrowUpRight,
  ArrowUp,
} from '@phosphor-icons/react';
import { KONDAPUR_FAQS, KONDAPUR_INFO } from '../data/neoskinData';

interface FaqAndLocationFooterProps {
  onJumpToBooking: () => void;
  onScrollTop: () => void;
}

export function FaqAndLocationFooter({
  onJumpToBooking,
  onScrollTop,
}: FaqAndLocationFooterProps) {
  const [openFaq, setOpenFaq] = useState<number>(0);

  return (
    <>
      {/* Kondapur Clinic Location & Architectural Locator + Concise FAQ */}
      <section id="kondapur" className="scroll-mt-24 bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1380px] gap-10 px-4 sm:px-8 lg:grid-cols-12">
          {/* Left: Kondapur Clinic Locator Card */}
          <div className="flex flex-col justify-between gap-6 rounded-[28px] border border-[#E69472]/35 bg-[#FFF5F2] p-6 sm:p-9 lg:col-span-5">
            <div>
              <span className="font-mono-spec inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#F0751A]">
                <MapPin size={14} weight="fill" />
                NeoSkin Kondapur · Visit Us
              </span>

              <h2 className="mt-4 text-3xl leading-[1.1] font-semibold tracking-[-0.02em] text-[#1C1917]">
                Botanical Garden Rd, Kondapur
              </h2>

              <div className="mt-5 space-y-3.5 text-sm text-[#3D3C37]">
                <div className="flex items-start gap-3">
                  <MapPin size={18} weight="fill" className="mt-0.5 shrink-0 text-[#F0751A]" />
                  <p className="text-[#585858]">{KONDAPUR_INFO.fullAddress}</p>
                </div>

                <div className="flex items-center gap-3">
                  <PhoneCall size={18} weight="fill" className="shrink-0 text-[#F0751A]" />
                  <a
                    href={KONDAPUR_INFO.phoneHref}
                    className="font-semibold text-[#F0751A] hover:underline"
                  >
                    {KONDAPUR_INFO.phoneDisplay}
                  </a>
                  <span className="text-xs text-[#585858]">
                    (Central: {KONDAPUR_INFO.centralPhoneDisplay})
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Clock size={18} weight="fill" className="shrink-0 text-[#F0751A]" />
                  <span className="text-[#585858]">{KONDAPUR_INFO.hoursDisplay}</span>
                </div>

                <div className="flex items-center gap-3">
                  <EnvelopeSimple size={18} weight="fill" className="shrink-0 text-[#F0751A]" />
                  <a
                    href={`mailto:${KONDAPUR_INFO.email}`}
                    className="text-[#585858] hover:text-[#F0751A]"
                  >
                    {KONDAPUR_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Clean Custom Kondapur Architectural Locator Card */}
            <div className="space-y-3">
              <div className="overflow-hidden rounded-2xl border border-[#E69472]/30 bg-white p-3">
                <svg
                  viewBox="0 0 560 190"
                  className="h-40 w-full rounded-xl bg-[#FFF5F2]/55"
                  role="img"
                  aria-label="Schematic map showing NeoSkin Kondapur at TVRR Majestic on Botanical Garden Road"
                >
                  <path
                    d="M0 138 Q160 112 300 96 T560 64"
                    fill="none"
                    stroke="#E69472"
                    strokeWidth="12"
                    strokeOpacity="0.35"
                    strokeLinecap="round"
                  />
                  <path
                    d="M0 138 Q160 112 300 96 T560 64"
                    fill="none"
                    stroke="#F0751A"
                    strokeWidth="2.5"
                    strokeDasharray="6 6"
                  />
                  <path
                    d="M175 16 L215 178"
                    fill="none"
                    stroke="#EDEFF0"
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                  <path
                    d="M395 20 L375 176"
                    fill="none"
                    stroke="#EDEFF0"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                  <text x="26" y="120" fill="#585858" fontSize="11" fontWeight="600">
                    Gachibowli · 6 min
                  </text>
                  <text x="415" y="48" fill="#585858" fontSize="11" fontWeight="600">
                    HITEC City · 8 min
                  </text>
                  <text x="195" y="166" fill="#7A7A7A" fontSize="10" fontWeight="500">
                    Botanical Garden Rd · Sri Ram Nagar
                  </text>
                  <circle cx="290" cy="96" r="22" fill="#F0751A" fillOpacity="0.16" />
                  <circle cx="290" cy="96" r="9" fill="#F0751A" stroke="#FFFFFF" strokeWidth="3" />
                  <rect x="206" y="34" width="168" height="44" rx="12" fill="#1C1917" />
                  <text
                    x="290"
                    y="53"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="11.5"
                    fontWeight="600"
                  >
                    NeoSkin Kondapur
                  </text>
                  <text x="290" y="68" textAnchor="middle" fill="#E69472" fontSize="10">
                    TVRR Majestic · 4th Floor
                  </text>
                </svg>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={KONDAPUR_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F0751A] hover:text-[#1C1917] sm:text-sm"
                >
                  Open Google Maps
                  <ArrowUpRight size={15} weight="bold" />
                </a>

                <button
                  type="button"
                  onClick={onJumpToBooking}
                  className="btn-sheen cursor-pointer rounded-full bg-[#F0751A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#d86410]"
                >
                  Book Consultation Slot
                </button>
              </div>
            </div>
          </div>

          {/* Right: Kondapur FAQ Accordion */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <h2 className="text-3xl leading-[1.1] font-semibold tracking-[-0.02em] text-[#1C1917] sm:text-4xl">
              Questions before you{' '}
              <span className="font-serif-accent font-normal text-[#F0751A] italic">
                visit
              </span>
            </h2>
            <p className="mt-2 text-sm text-[#585858] sm:text-base">
              Quick answers on Kondapur hours, HydraFacial @ ₹999, Lumenis laser, and hair care.
            </p>

            <div className="mt-6 space-y-3">
              {KONDAPUR_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className={`rounded-2xl border transition-colors duration-200 ${
                      isOpen
                        ? 'border-[#E69472] bg-[#FFF5F2]/60'
                        : 'border-[#EDEFF0] bg-white hover:border-[#E69472]/50'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                    >
                      <span className="text-sm font-semibold text-[#1C1917] sm:text-base">
                        {faq.question}
                      </span>
                      <CaretDown
                        size={18}
                        weight="bold"
                        className={`shrink-0 text-[#F0751A] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-4 text-sm leading-relaxed text-[#585858] sm:px-6">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Authentic Dark NeoSkin Footer */}
      <footer className="bg-[#181818] py-12 text-white">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 md:flex-row md:items-center">
            <div className="max-w-md space-y-3">
              <img
                src="/images/neoskin-logo-footer.png"
                alt="NeoSkin Advanced Medical Cosmetology Centre"
                className="h-11 w-auto object-contain"
              />
              <p className="text-sm leading-relaxed text-[#B5B0AC]">
                {KONDAPUR_INFO.fullAddress}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={KONDAPUR_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#F0751A] hover:text-[#F0751A]"
              >
                <PhoneCall size={16} weight="fill" className="text-[#F0751A]" />
                {KONDAPUR_INFO.phoneDisplay}
              </a>

              <button
                type="button"
                onClick={onScrollTop}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 px-4 py-2.5 text-xs font-semibold text-[#EDEFF0] transition-colors hover:border-[#E69472] hover:text-white"
              >
                Back to top
                <ArrowUp size={14} weight="bold" />
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-3 text-xs text-[#959595] sm:flex-row sm:items-center">
            <p>NeoSkin Advanced Medical Cosmetology Centre · Kondapur Branch, Hyderabad</p>
            <p>Hours: 10:00 AM – 07:00 PM Daily · {KONDAPUR_INFO.email}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
