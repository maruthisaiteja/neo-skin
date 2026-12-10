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

const TIME_SLOTS = [
  { label: 'Morning', hours: '10 AM – 1 PM', value: '10:00 AM – 01:00 PM' },
  { label: 'Afternoon', hours: '1 PM – 4 PM', value: '01:00 PM – 04:00 PM' },
  { label: 'Evening', hours: '4 PM – 7 PM', value: '04:00 PM – 07:00 PM' },
];

const CONTACT_MODES = [
  { id: 'whatsapp', label: 'WhatsApp + Call' },
  { id: 'call', label: 'Phone Call' },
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
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0].value);
  const [contactMode, setContactMode] = useState('whatsapp');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [nameError, setNameError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [bookingCode, setBookingCode] = useState('');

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
        (g.id === 'anti-aging' &&
          (lower.includes('hifu') || lower.includes('aging') || lower.includes('microblading')))
    );
    if (matched) {
      setSelectedGoalId(matched.id);
    }
  }, [selectedTreatment]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.booking-workbench-shell', {
        y: 22,
        opacity: 0,
        duration: 0.65,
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
      setNameError('Enter your full name (minimum 2 characters).');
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
    }, 380);
  };

  const whatsappHref = useMemo(() => {
    const msg = encodeURIComponent(
      `Hi NeoSkin Kondapur team, I reserved Priority Pass ${bookingCode || ''} for ${selectedTreatment} on ${selectedDate} (${timeSlot}). Name: ${fullName}, Mobile: ${phone}.`
    );
    return `https://wa.me/918374070909?text=${msg}`;
  }, [bookingCode, selectedTreatment, selectedDate, timeSlot, fullName, phone]);

  return (
    <section
      ref={sectionRef}
      id="booking"
      className="scroll-mt-20 bg-white py-12 sm:py-18"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
        {/* Unified Two-Tone Consultation Workbench */}
        <div className="booking-workbench-shell grid overflow-hidden rounded-[30px] border border-[#E69472]/35 bg-white shadow-[0_28px_72px_-28px_rgba(28,25,23,0.18)] lg:grid-cols-12">
          {/* Left Panel: Triage Chips & Protocol Specification Sheet */}
          <div className="flex flex-col justify-between bg-[#FFF5F2] p-6 sm:p-9 lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-spec inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#F0751A] ring-1 ring-[#E69472]/35">
                  <Sparkle size={13} weight="fill" />
                  Step 01 · Choose Your Goal
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#585858]">
                  <MapPin size={14} weight="fill" className="text-[#F0751A]" />
                  Kondapur Priority Desk
                </span>
              </div>

              <h2 className="mt-4 text-3xl leading-[1.08] font-semibold tracking-[-0.02em] text-[#1C1917] sm:text-4xl">
                Reserve your Kondapur{' '}
                <span className="font-serif-accent font-normal text-[#F0751A] italic">
                  consultation
                </span>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#585858]">
                Select a skin, hair, or laser focus to inspect the medical device, session timing,
                and doctor team before locking your slot.
              </p>

              {/* Concern Selector Grid */}
              <div
                role="group"
                aria-label="Select skin or hair concern"
                className="mt-5 grid grid-cols-2 gap-2.5"
              >
                {CONSULTATION_GOALS.map((goal) => {
                  const active = goal.id === selectedGoalId;
                  return (
                    <button
                      key={goal.id}
                      type="button"
                      onClick={() => handleGoalSelect(goal.id)}
                      aria-pressed={active}
                      className={`group flex min-h-[60px] cursor-pointer flex-col justify-between rounded-2xl border p-3.5 text-left transition-all duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0751A] ${
                        active
                          ? 'border-[#F0751A] bg-[#1C1917] text-white shadow-[0_12px_24px_-10px_rgba(28,25,23,0.4)]'
                          : 'border-[#E69472]/35 bg-white text-[#1C1917] hover:border-[#F0751A]'
                      }`}
                    >
                      <span className="text-xs leading-snug font-semibold sm:text-[13px]">
                        {goal.shortLabel}
                      </span>
                      {goal.offerTag ? (
                        <span
                          className={`mt-1 inline-block text-[10px] font-semibold ${
                            active ? 'text-[#E69472]' : 'text-[#F0751A]'
                          }`}
                        >
                          {goal.offerTag}
                        </span>
                      ) : (
                        <span
                          className={`font-mono-spec mt-1 inline-block text-[10px] ${
                            active ? 'text-[#B5B0AC]' : 'text-[#7A7A7A]'
                          }`}
                        >
                          {goal.duration.split('·')[0].trim()}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Protocol Passport Card */}
            <div className="mt-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeGoal.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-2xl border border-[#E69472]/40 bg-white p-5 shadow-[0_10px_28px_-16px_rgba(28,25,23,0.14)]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EDEFF0] pb-3">
                    <div>
                      <span className="font-mono-spec text-[10px] font-semibold text-[#F0751A] uppercase">
                        Clinical Preview
                      </span>
                      <h3 className="text-base font-semibold text-[#1C1917] sm:text-lg">
                        {activeGoal.label}
                      </h3>
                    </div>
                    <span className="font-mono-spec inline-flex items-center gap-1 rounded-full bg-[#FFF5F2] px-3 py-1 text-[11px] font-medium text-[#1C1917]">
                      <Clock size={13} className="text-[#F0751A]" />
                      {activeGoal.duration}
                    </span>
                  </div>

                  <dl className="mt-3.5 grid gap-3 text-xs sm:grid-cols-2">
                    <div>
                      <dt className="text-[#7A7A7A]">Technology</dt>
                      <dd className="mt-0.5 font-semibold text-[#1C1917]">{activeGoal.device}</dd>
                    </div>
                    <div>
                      <dt className="text-[#7A7A7A]">Typical Outcome</dt>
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
                      className="inline-flex items-center gap-1 font-semibold text-[#F0751A] hover:underline"
                    >
                      <PhoneCall size={13} weight="bold" />
                      {KONDAPUR_INFO.phoneDisplay}
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Panel: Interactive Appointment & Lead Form */}
          <div className="flex flex-col justify-between bg-[#1C1917] p-6 text-white sm:p-9 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className="font-mono-spec rounded-full bg-[#F0751A] px-2.5 py-0.5 text-[10px] font-semibold text-white">
                    Step 02
                  </span>
                  <span className="text-xs font-semibold tracking-wide text-[#EDEFF0] uppercase">
                    Lock Your Kondapur Visit Window
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.07] px-3 py-1 text-[11px] text-[#EDEFF0]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F0751A]" />
                  TVRR Majestic · 10 AM – 7 PM Daily
                </span>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-6 rounded-2xl border border-[#E69472]/45 bg-white/[0.05] p-6"
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle size={28} weight="fill" className="text-[#F0751A]" />
                    <div>
                      <p className="font-mono-spec text-[11px] text-[#E69472]">
                        Priority Pass · {bookingCode}
                      </p>
                      <h3 className="text-xl font-semibold text-white">
                        Kondapur Consultation Reserved
                      </h3>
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
                      <span className="text-[#959595]">Protocol Focus</span>
                      <p className="mt-0.5 font-semibold text-[#F0751A]">{selectedTreatment}</p>
                    </div>
                    <div>
                      <span className="text-[#959595]">Requested Window</span>
                      <p className="mt-0.5 font-semibold text-white">
                        {selectedDate} · {timeSlot}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-[#B5B0AC]">
                    Our Kondapur reception desk will confirm your doctor check-in shortly via{' '}
                    <strong className="text-white">{contactMode}</strong>, or send this summary
                    directly via WhatsApp:
                  </p>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#F0751A] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#d86410]"
                    >
                      <WhatsappLogo size={16} weight="fill" />
                      Send Pass on WhatsApp
                    </a>
                    <a
                      href={KONDAPUR_INFO.phoneHref}
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-xs font-semibold text-white hover:border-[#E69472]"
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
                      Directions
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="cursor-pointer rounded-full px-3 py-2 text-xs font-medium text-[#B5B0AC] hover:text-white"
                    >
                      Edit details
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  {/* Protocol Dropdown Synced with Left Triage */}
                  <div>
                    <label
                      htmlFor="ad-booking-treatment"
                      className="mb-1.5 block text-xs font-medium text-[#EDEFF0]"
                    >
                      Treatment / Concern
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

                  {/* Date & Time Two-Row Clean Picker */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <div className="mb-1.5 flex items-center justify-between">
                        <span className="text-xs font-medium text-[#EDEFF0]">Visit Day</span>
                        <button
                          type="button"
                          onClick={() => setCustomDateMode((prev) => !prev)}
                          className="cursor-pointer text-[11px] font-medium text-[#E69472] hover:text-[#F0751A]"
                        >
                          {customDateMode ? 'Quick pills' : 'Calendar date'}
                        </button>
                      </div>

                      {customDateMode ? (
                        <input
                          aria-label="Choose custom visit date"
                          type="date"
                          value={selectedDate}
                          onChange={(e) => setSelectedDate(e.target.value)}
                          className="w-full rounded-xl border border-white/15 bg-[#222327] px-3.5 py-2.5 text-sm text-white focus:border-[#F0751A] focus:outline-none"
                        />
                      ) : (
                        <div className="grid grid-cols-4 gap-1.5">
                          {upcomingDays.map((day) => {
                            const active = selectedDate === day.value;
                            return (
                              <button
                                key={day.value}
                                type="button"
                                onClick={() => setSelectedDate(day.value)}
                                aria-pressed={active}
                                className={`cursor-pointer rounded-xl border px-1.5 py-2 text-center transition-colors ${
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

                    <div>
                      <span className="mb-1.5 block text-xs font-medium text-[#EDEFF0]">
                        Preferred Window
                      </span>
                      <div className="grid grid-cols-3 gap-1.5">
                        {TIME_SLOTS.map((slot) => {
                          const active = timeSlot === slot.value;
                          return (
                            <button
                              key={slot.value}
                              type="button"
                              onClick={() => setTimeSlot(slot.value)}
                              aria-pressed={active}
                              className={`cursor-pointer rounded-xl border px-2 py-2 text-center transition-colors ${
                                active
                                  ? 'border-[#F0751A] bg-[#F0751A] text-white'
                                  : 'border-white/15 bg-white/[0.04] text-[#EDEFF0] hover:border-[#E69472]'
                              }`}
                            >
                              <span className="block text-[11px] font-semibold">{slot.label}</span>
                              <span className="font-mono-spec mt-0.5 block text-[9px] opacity-85">
                                {slot.hours}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Lead Contact Fields */}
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
                            : 'border-white/15 focus:border-[#F0751A] focus:bg-white/[0.09]'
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
                            : 'border-white/15 focus:border-[#F0751A] focus:bg-white/[0.09]'
                        }`}
                      />
                      {phoneError && (
                        <p role="alert" className="mt-1 text-[11px] text-[#E69472]">
                          {phoneError}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Confirmation Channel + CTA */}
                  <div className="flex flex-col gap-4 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="mr-1 text-xs text-[#B5B0AC]">Reply via:</span>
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

                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-sheen inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F0751A] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_28px_-10px_rgba(240,117,26,0.55)] transition-all duration-300 hover:bg-[#d86410] active:scale-[0.98] disabled:opacity-70"
                    >
                      <CalendarCheck size={17} weight="bold" />
                      <span>
                        {submitting ? 'Locking Slot...' : 'Lock Kondapur Consultation'}
                      </span>
                      {!submitting && <ArrowUpRight size={16} weight="bold" />}
                    </button>
                  </div>
                </form>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-[11px] text-[#959595]">
              <span>4th Floor, TVRR Majestic, Botanical Garden Rd, Kondapur</span>
              <span>MD Dermatologists · Instant Front Desk Callback</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
