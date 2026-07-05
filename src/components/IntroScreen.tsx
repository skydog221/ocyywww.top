import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";

interface IntroScreenProps {
  onComplete: () => void;
}

export default function IntroScreen({ onComplete }: IntroScreenProps) {
  const [step, setStep] = useState<number>(0);

  useEffect(() => {
    // Step 0: "Hi" for 2.4 seconds
    // Step 1: "I'm OCYY" for 3.2 seconds
    // Step 2: Show the "Enter Space" launcher button for a responsive human-triggered entry
    const timers = [
      setTimeout(() => setStep(1), 2000),
      setTimeout(() => onComplete(), 4700),
    ];

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div
      id="intro-overlay"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-brand-darker overflow-hidden tech-grid"
    >
      {/* Absolute futuristic ambient lights */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse-slow" />
      <div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-900/20 rounded-full blur-3xl animate-pulse-slow"
        style={{ animationDelay: "1.5s" }}
      />

      {/* Skipping option */}
      {/* <div className="absolute top-8 right-8 z-55">
        <button
          id="skip-intro-btn"
          onClick={onComplete}
          className="px-4 py-1.5 rounded-full text-xs font-mono tracking-widest text-gray-500 hover:text-white border border-gray-800 hover:border-gray-500 bg-brand-dark/45 backdrop-blur-md transition-all duration-300 flex items-center gap-1"
        >
          SKIP INTRO <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div> */}

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div
            key="intro-hi"
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -40, filter: "blur(10px)", scale: 1.05 }}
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
    </div>
  );
}
