import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

interface IntroScreenProps {
  onComplete: () => void;
}

export default function IntroScreen({ onComplete }: IntroScreenProps) {
  const [step, setStep] = useState<number>(0);
  const [isMobile, setIsMobile] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const shouldUseCheapMotion = isMobile || prefersReducedMotion;
  const hiExitMotion = shouldUseCheapMotion
    ? { opacity: 0, y: -32, scale: 1.02 }
    : { opacity: 0, y: -40, filter: "blur(10px)", scale: 1.05 };
  const overlayExitMotion = shouldUseCheapMotion
    ? { opacity: 0 }
    : { opacity: 0, filter: "blur(8px)" };

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const syncMobileState = () => setIsMobile(mobileQuery.matches);

    syncMobileState();
    mobileQuery.addEventListener("change", syncMobileState);
    return () => mobileQuery.removeEventListener("change", syncMobileState);
  }, []);

  useEffect(() => {
    // Step 0 greets for 2 seconds, then Step 1 gets a full reading beat before the whole overlay fades out.
    const timers = [
      setTimeout(() => setStep(1), 2000),
      setTimeout(() => onComplete(), 5600),
    ];

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <motion.div
      id="intro-overlay"
      initial={{ opacity: 1 }}
      exit={overlayExitMotion}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-brand-darker overflow-hidden tech-grid"
    >
      {/* Absolute futuristic ambient lights */}
      <div
        className="intro-ambient-light absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse-slow"
        style={{ animationDelay: "-0.25s" }}
      />
      <div
        className="intro-ambient-light absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-900/20 rounded-full blur-3xl animate-pulse-slow"
        style={{ animationDelay: "0.55s" }}
      />


      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div
            key="intro-hi"
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={hiExitMotion}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
            className="flex flex-col items-center justify-center"
          >
            <span className="text-sm font-mono text-orange-500 tracking-[0.3em] uppercase mb-4">
              GREETING
            </span>
            <h1 className="text-7xl md:text-9xl font-display font-extrabold tracking-tighter text-white flex items-center gap-4">
              Hi <span className="text-orange-500">.</span>
            </h1>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div
            key="intro-name"
            initial={{ opacity: 0, y: 40, filter: "blur(5px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -40, filter: "blur(10px)" }}
            transition={{ type: "spring", stiffness: 90, damping: 14 }}
            className="flex flex-col items-center justify-center text-center px-6"
          >
            <span className="text-xs font-mono text-zinc-500 tracking-[0.25em] uppercase mb-4">
              IDENTIFICATION SPECIFIED
            </span>
            <h2 className="text-6xl md:text-8xl font-display font-extrabold tracking-tighter text-white mb-6">
              I'm{" "}
              <span className="bg-clip-text text-transparent bg-linear-to-r from-orange-500 via-amber-500 to-indigo-400 drop-shadow-[0_0_15px_rgba(249,115,22,0.25)]">
                OCYY
              </span>
            </h2>
            <p className="text-sm md:text-base text-zinc-400 font-mono tracking-widest max-w-md">
              Chenyiyang Ou / Developer & Tech Enthusiast
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
