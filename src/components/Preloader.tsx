import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(100);
      setVisible(false);
      onComplete();
      return;
    }

    const steps = [18, 42, 68, 89, 100];
    const timers: number[] = [];

    steps.forEach((value, idx) => {
      const t = window.setTimeout(() => {
        setProgress(value);
        if (value === 100) {
          const exitTimer = window.setTimeout(() => {
            setVisible(false);
            onComplete();
          }, 260);
          timers.push(exitTimer);
        }
      }, 150 * (idx + 1));
      timers.push(t);
    });

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#FFF5F2] px-6 py-8 sm:px-12 sm:py-10"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono-spec text-xs tracking-[0.18em] text-[#585858] uppercase">
              NeoSkin · Kondapur
            </span>
            <span className="font-mono-spec text-xs text-[#F0751A]">
              Botanical Garden Rd
            </span>
          </div>

          <div className="flex flex-col items-start gap-4">
            <img
              src="/images/neoskin-logo.jpeg"
              alt="NeoSkin Advanced Medical Cosmetology Centre"
              className="h-14 w-auto object-contain mix-blend-multiply sm:h-16"
            />
            <p className="max-w-md text-sm text-[#585858]">
              Preparing clinical skin, hair, and US-FDA laser protocols for Kondapur, Hyderabad.
            </p>
          </div>

          <div className="flex items-end justify-between border-t border-[#E69472]/35 pt-5">
            <span className="text-xs font-medium tracking-[0.12em] text-[#3D3C37] uppercase">
              Medical Cosmetology Centre
            </span>
            <span className="font-mono-spec text-3xl font-medium text-[#1C1917] sm:text-5xl">
              {String(progress).padStart(2, '0')}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
