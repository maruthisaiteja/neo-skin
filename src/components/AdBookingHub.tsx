import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  CalendarCheck,
  CheckCircle,
  Clock,
  MapPin,
  PhoneCall,
  Sparkle,
  UserCheck,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { CONSULTATION_GOALS, KONDAPUR_INFO, TREATMENTS } from '../data/neoskinData';

gsap.registerPlugin(ScrollTrigger);

interface AdBookingHubProps {
  selectedTreatment: string;
  onSelectTreatment: (value: string) => void;
}

const TIME_SLOTS = ['10:00 AM – 01:00 PM', '01:00 PM – 04:00 PM', '04:00 PM – 07:00 PM'];
const CONTACT_MODES = [
  { id: 'call', label: 'Phone Call' },
  { id: 'whatsapp', label: 'WhatsApp + Call' },
  { id: 'walkin', label: 'Direct Walk-in' },
];

function buildUpcomingDays() {
  const days: { value: string; top: string; bottom: string }[] = [];
  const now = new Date();
  for (let i = 0; i < 4; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    const iso = d.toISOString().split('T')[0];
    const weekday = d.toLocaleDateString('en-IN', { weekday: 'short' });
    const dayNum = d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
    days.push({
      value: iso,
      top: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : weekday,
      bottom: dayNum,
    });
  }
  return days;
}

export function AdBookingHub({ selectedTreatment, onSelectTreatment }: AdBookingHubProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const upcomingDays = useMemo(() => buildUpcomingDays(), []);

  const [selectedGoalId, setSelectedGoalId] = useState(CONSULTATION_GOALS[0].id);
  const [selectedDate, setSelectedDate] = useState(upcomingDays[0]?.value ?? '');
  const [customDateMode, setCustomDateMode] = useState(false);
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [contactMode, setContactMode] = useState('whatsapp');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [nameError, setNameError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [bookingCode, setBookingCode] = useState('');

  // Keep active goal snapshot in sync when user clicks a treatment elsewhere on the page
  useEffect(() => {
    const lower = selectedTreatment.toLowerCase();
    const matched = CONSULTATION_GOALS.find(
      (g) =>
        lower.includes(g.id) ||
        lower.includes(g.treatmentValue.toLowerCase()) ||
        (g.id === 'hydrafacial' && lower.includes('hydra')) ||
        (g.id === 'laser-hair' && lower.includes('laser')) ||
        (g.id === 'acne-scars' && (lower.includes('acne') || lower.includes('scar'))) ||
        (g.id === 'pigmentation' && (lower.includes('pigment') || lower.includes('bright'))) ||
        (g.id === 'hair-restoration' && lower.includes('hair')) ||
        (g.id === 'anti-aging' && (lower.includes('hifu') || lower.includes('aging')))
    );
    if (matched) {
      setSelectedGoalId(matched.id);
    }
  }, [selectedTreatment]);

  // Smooth GSAP entrance for booking hub cards
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.booking-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 86%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeGoal =
    CONSULTATION_GOALS.find((g) => g.id === selectedGoalId) ?? CONSULTATION_GOALS[0];

  const handleGoalSelect = (goalId: string) => {
    setSelectedGoalId(goalId);
    const found = CONSULTATION_GOALS.find((g) => g.id === goalId);
    if (found) {
      onSelectTreatment(found.treatmentValue);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, '');
    let hasError = false;

    if (fullName.trim().length < 2) {
      setNameError('Enter your name (at least 2 characters).');
      hasError = true;
    } else {
      setNameError('');
    }

    if (cleanedPhone.length < 10) {
      setPhoneError('Enter a valid 10-digit Indian mobile number.');
      hasError = true;
    } else {
      setPhoneError('');
    }

    if (hasError) return;

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setBookingCode(`NS-KDP-${String(Math.floor(1000 + Math.random() * 9000))}`);
      setSubmitted(true);
    }, 420);
  };

  return (
    <section
      ref={sectionRef}
      id="booking"
      className="scroll-mt-20 bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
        <div className="grid items-stretch gap-7 lg:grid-cols-12">
          {/* Left Column: Interactive Concern Triage & Live Clinical Snapshot */}
          <div className="booking-reveal flex flex-col justify-between rounded-[28px] border border-[#E69472]/35 bg-[#FFF5F2] p-6 sm:p-9 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-spec inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#F0751A] ring-1 ring-[#E69472]/30">
                  <Sparkle size={13} weight="fill" />
                  Step 1 · Tap Your Skin or Hair Goal
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#585858]">
                  <MapPin size={14} weight="fill" className="text-[#F0751A]" />
                  Kondapur Priority Desk
                </span>
              </div>

              <h2 className="mt-4 text-3xl leading-[1.1] font-semibold tracking-[-0.02em] text-[#1C1917] sm:text-4xl">
                Reserve your Kondapur{' '}
                <span className="font-serif-accent font-normal text-[#F0751A] italic">
                  consultation
                </span>
              </h2>
              <p className="mt-2 text-sm text-[#585858] sm:text-base">
                Pick a concern below to preview the exact US-FDA protocol, session length, and
                recommended specialist before locking your visit.
              </p>

              {/* Interactive Goal Chips */}
              <div
                role="group"
                aria-label="Select skin or hair concern"
                className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3"
              >
                {CONSULTATION_GOALS.map((goal) => {
                  const active = goal.id === selectedGoalId;
                  return (
                    <button
                      key={goal.id}
                      type="button"
                      onClick={() => handleGoalSelect(goal.id)}
                      aria-pressed={active}
                      className={`group relative flex min-h-[58px] cursor-pointer flex-col justify-between rounded-2xl border p-3 text-left transition-all duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0751A] ${
                        active
                          ? 'border-[#F0751A] bg-[#1C1917] text-white shadow-[0_12px_26px_-10px_rgba(28,25,23,0.35)]'
                          : 'border-[#E69472]/30 bg-white text-[#1C1917] hover:border-[#F0751A]'
                      }`}
                    >
                      <span className="text-xs leading-snug font-semibold sm:text-[13px]">
                        {goal.shortLabel}
                      </span>
                      {goal.offerTag && (
                        <span
                          className={`mt-1 inline-block text-[10px] font-medium ${
                            active ? 'text-[#E69472]' : 'text-[#F0751A]'
                          }`}
                        >
                          {goal.offerTag}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Clinical Snapshot Card (updates on chip click) */}
            <div className="mt-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeGoal.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-2xl border border-[#E69472]/40 bg-white p-5 shadow-[0_14px_30px_-18px_rgba(28,25,23,0.14)]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EDEFF0] pb-3">
                    <div>
                      <span className="font-mono-spec text-[11px] text-[#F0751A] uppercase">
                        Selected Protocol Preview
                      </span>
                      <h3 className="text-lg font-semibold text-[#1C1917]">{activeGoal.label}</h3>
                    </div>
                    <span className="font-mono-spec inline-flex items-center gap-1 rounded-full bg-[#FFF5F2] px-3 py-1 text-xs font-medium text-[#1C1917]">
                      <Clock size={13} className="text-[#F0751A]" />
                      {activeGoal.duration}
                    </span>
                  </div>

                  <dl className="mt-3.5 grid gap-3 text-xs sm:grid-cols-2">
                    <div>
                      <dt className="text-[#7A7A7A]">Clinical Modality</dt>
                      <dd className="mt-0.5 font-semibold text-[#1C1917]">{activeGoal.device}</dd>
                    </div>
                    <div>
                      <dt className="text-[#7A7A7A]">Expected Timeline</dt>
                      <dd className="mt-0.5 font-semibold text-[#1C1917]">{activeGoal.timeline}</dd>
                    </div>
                  </dl>

                  <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#EDEFF0] pt-3 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#3D3C37]">
                      <UserCheck size={15} weight="fill" className="text-[#F0751A]" />
                      {activeGoal.doctorFocus}
                    </span>
                    <a
                      href={KONDAPUR_INFO.phoneHref}
                      className="font-semibold text-[#F0751A] hover:underline"
                    >
                      {KONDAPUR_INFO.phoneDisplay}
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Interactive Day, Time Slot & Instant Lead Form */}
          <div className="booking-reveal flex flex-col justify-between rounded-[28px] bg-[#1C1917] p-6 text-white shadow-[0_24px_54px_-22px_rgba(28,25,23,0.45)] sm:p-9 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-spec text-xs tracking-wider text-[#E69472] uppercase">
                  Step 2 · Lock Your Kondapur Slot
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px] text-[#EDEFF0]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F0751A]" />
                  TVRR Majestic · Open 10 AM – 7 PM
                </span>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-6 rounded-2xl border border-[#E69472]/45 bg-white/[0.06] p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <CheckCircle size={26} weight="fill" className="text-[#F0751A]" />
                      <div>
                        <p className="font-mono-spec text-[11px] text-[#E69472]">
                          Priority Pass · {bookingCode}
                        </p>
                        <h3 className="text-xl font-semibold text-white">
                          Consultation Slot Reserved
                        </h3>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-3 rounded-xl bg-[#181818] p-4 text-xs sm:grid-cols-2">
                    <div>
                      <span className="text-[#959595]">Patient</span>
                      <p className="mt-0.5 font-semibold text-white">{fullName}</p>
                    </div>
                    <div>
                      <span className="text-[#959595]">Mobile</span>
                      <p className="mt-0.5 font-semibold text-white">{phone}</p>
                    </div>
                    <div>
                      <span className="text-[#959595]">Selected Protocol</span>
                      <p className="mt-0.5 font-semibold text-[#F0751A]">{selectedTreatment}</p>
                    </div>
                    <div>
                      <span className="text-[#959595]">Kondapur Window</span>
                      <p className="mt-0.5 font-semibold text-white">
                        {selectedDate} · {timeSlot}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-[#B5B0AC]">
                    Our Kondapur coordinator will confirm your exact doctor check-in shortly via{' '}
                    <strong className="text-white">{contactMode}</strong>. For immediate walk-in
                    assistance, tap below:
                  </p>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={KONDAPUR_INFO.phoneHref}
                      className="inline-flex items-center gap-2 rounded-full bg-[#F0751A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#d86410]"
                    >
                      <PhoneCall size={15} weight="fill" />
                      Call {KONDAPUR_INFO.phoneDisplay}
                    </a>
                    <a
                      href={KONDAPUR_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2.5 text-xs font-semibold text-white hover:border-[#E69472]"
                    >
                      <MapPin size={15} />
                      Google Maps
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rounded-full px-3 py-2 text-xs font-medium text-[#B5B0AC] hover:text-white"
                    >
                      Modify details
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  {/* Treatment Dropdown Synced with Left Chips */}
                  <div>
                    <label
                      htmlFor="ad-booking-treatment"
                      className="mb-1.5 block text-xs font-medium text-[#EDEFF0]"
                    >
                      Selected Treatment / Concern
                    </label>
                    <select
                      id="ad-booking-treatment"
                      value={selectedTreatment}
                      onChange={(e) => onSelectTreatment(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#222327] px-4 py-3 text-sm text-white transition-colors focus:border-[#F0751A] focus:outline-none"
                    >
                      <option value="10-in-1 HydraFacial @ ₹999">
                        10-in-1 HydraFacial @ ₹999
                      </option>
                      {TREATMENTS.map((item) => (
                        <option key={item.id} value={item.title}>
                          {item.title}
                        </option>
                      ))}
                      <option value="General Skin or Hair Consultation">
                        General Skin or Hair Consultation
                      </option>
                    </select>
                  </div>

                  {/* Interactive Day Selector */}
                  <div>
                    <div className="mb-1.5 flex items-center justify-between">
                      <span className="text-xs font-medium text-[#EDEFF0]">Preferred Visit Day</span>
                      <button
                        type="button"
                        onClick={() => setCustomDateMode((prev) => !prev)}
                        className="text-[11px] font-medium text-[#E69472] hover:text-[#F0751A]"
                      >
                        {customDateMode ? 'Use quick day pills' : 'Pick another date'}
                      </button>
                    </div>

                    {customDateMode ? (
                      <input
                        aria-label="Choose custom visit date"
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-[#222327] px-4 py-2.5 text-sm text-white focus:border-[#F0751A] focus:outline-none"
                      />
                    ) : (
                      <div className="grid grid-cols-4 gap-2">
                        {upcomingDays.map((day) => {
                          const active = selectedDate === day.value;
                          return (
                            <button
                              key={day.value}
                              type="button"
                              onClick={() => setSelectedDate(day.value)}
                              aria-pressed={active}
                              className={`cursor-pointer rounded-xl border px-2 py-2.5 text-center transition-colors ${
                                active
                                  ? 'border-[#F0751A] bg-[#F0751A] text-white'
                                  : 'border-white/15 bg-white/[0.04] text-[#EDEFF0] hover:border-[#E69472]'
                              }`}
                            >
                              <span className="block text-[11px] font-semibold">{day.top}</span>
                              <span className="font-mono-spec mt-0.5 block text-[10px] opacity-85">
                                {day.bottom}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Interactive Time Window Chips */}
                  <div>
                    <span className="mb-1.5 block text-xs font-medium text-[#EDEFF0]">
                      Preferred Time Slot (Kondapur)
                    </span>
                    <div className="grid gap-2 sm:grid-cols-3">
                      {TIME_SLOTS.map((slot) => {
                        const active = timeSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setTimeSlot(slot)}
                            aria-pressed={active}
                            className={`cursor-pointer rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors ${
                              active
                                ? 'border-[#F0751A] bg-[#F0751A] text-white'
                                : 'border-white/15 bg-white/[0.04] text-[#EDEFF0] hover:border-[#E69472]'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Lead Name & Phone with Inline Field Errors */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="ad-booking-name"
                        className="mb-1.5 block text-xs font-medium text-[#EDEFF0]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="ad-booking-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (nameError) setNameError('');
                        }}
                        placeholder="Ananya Reddy"
                        aria-invalid={Boolean(nameError)}
                        className={`w-full rounded-xl border bg-white/[0.06] px-4 py-3 text-sm text-white placeholder-[#959595] transition-colors focus:outline-none ${
                          nameError
                            ? 'border-[#F0751A]'
                            : 'border-white/15 focus:border-[#F0751A]'
                        }`}
                      />
                      {nameError && (
                        <p role="alert" className="mt-1 text-[11px] text-[#E69472]">
                          {nameError}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="ad-booking-phone"
                        className="mb-1.5 block text-xs font-medium text-[#EDEFF0]"
                      >
                        Mobile Number *
                      </label>
                      <input
                        id="ad-booking-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (phoneError) setPhoneError('');
                        }}
                        placeholder="+91 98490 XXXXX"
                        aria-invalid={Boolean(phoneError)}
                        className={`w-full rounded-xl border bg-white/[0.06] px-4 py-3 text-sm text-white placeholder-[#959595] transition-colors focus:outline-none ${
                          phoneError
                            ? 'border-[#F0751A]'
                            : 'border-white/15 focus:border-[#F0751A]'
                        }`}
                      />
                      {phoneError && (
                        <p role="alert" className="mt-1 text-[11px] text-[#E69472]">
                          {phoneError}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Callback Preference */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <span className="text-xs text-[#B5B0AC]">Confirm via:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {CONTACT_MODES.map((mode) => {
                        const active = contactMode === mode.id;
                        return (
                          <button
                            key={mode.id}
                            type="button"
                            onClick={() => setContactMode(mode.id)}
                            aria-pressed={active}
                            className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-medium transition-colors ${
                              active
                                ? 'bg-[#FFF5F2] text-[#1C1917]'
                                : 'bg-white/[0.07] text-[#EDEFF0] hover:bg-white/[0.14]'
                            }`}
                          >
                            {mode.id === 'whatsapp' && (
                              <WhatsappLogo size={13} weight="fill" className="text-[#F0751A]" />
                            )}
                            {mode.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-sheen mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F0751A] px-6 py-4 text-sm font-semibold text-white shadow-[0_16px_32px_-10px_rgba(240,117,26,0.55)] transition-all duration-300 hover:bg-[#d86410] active:scale-[0.98] disabled:opacity-70"
                  >
                    <CalendarCheck size={18} weight="bold" />
                    <span>
                      {submitting
                        ? 'Locking Kondapur Slot...'
                        : 'Confirm Kondapur Consultation Slot'}
                    </span>
                    {!submitting && <ArrowUpRight size={17} weight="bold" />}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
