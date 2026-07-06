import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Clock,
  Terminal,
  Globe,
  Cpu,
  Layers,
  ShieldCheck,
  Zap,
} from "lucide-react";

import IntroScreen from "./components/IntroScreen";
import BackgroundEffect from "./components/BackgroundEffect";
import ContactCard from "./components/ContactCard";
import MottoDisplay from "./components/MottoDisplay";
import HobbySection from "./components/HobbySection";

import ThemeSwitcher from "./components/ThemeSwitcher";
import { applyTheme, getStoredTheme, storeTheme, type ThemeMode } from "./theme";

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [theme, setTheme] = useState<ThemeMode>(() => getStoredTheme());
  const [aura, setAura] = useState<"cosmic" | "cyber" | "matrix">("cosmic");
  const [timeString, setTimeString] = useState<string>("");

  const floatingSection = {
    hidden: { opacity: 0, y: 26, filter: "blur(8px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)" },
  };

  useEffect(() => {
    applyTheme(theme);
    storeTheme(theme);
  }, [theme]);

  // Digital clock update
  useEffect(() => {
    const updateTime = () => {
      const d = new Date();
      const timeStr = d.toLocaleTimeString("en-US", { hour12: false });
      setTimeString(timeStr);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen bg-brand-darker text-gray-100 overflow-x-hidden selection:bg-brand-purple/30 selection:text-white font-sans">
      {/* Intro sequence overlay */}
      <AnimatePresence>
        {showIntro && <IntroScreen onComplete={() => setShowIntro(false)} />}
      </AnimatePresence>

      {/* Main Portfolio Canvas */}
      {!showIntro && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative min-h-screen w-full flex flex-col justify-between"
        >
          {/* Dynamic background canvas and grid lines */}
          <BackgroundEffect />
          <div className="absolute inset-0 tech-grid pointer-events-none z-0 opacity-20" />

          <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-orange-500/20 to-transparent" />

          {/* Glowing Aura backlights based on interactive Motto trigger state */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            <div
              className={`absolute top-[-10%] right-[5%] w-[50vw] h-[50vw] rounded-full blur-[160px] opacity-[0.12] transition-all duration-1000 ${
                aura === "cosmic"
                  ? "bg-orange-500"
                  : aura === "cyber"
                    ? "bg-indigo-600"
                    : "bg-amber-500"
              }`}
            />
            <div
              className={`absolute bottom-[-10%] left-[-5%] w-[45vw] h-[45vw] rounded-full blur-[140px] opacity-[0.08] transition-all duration-1000 ${
                aura === "cosmic"
                  ? "bg-indigo-800"
                  : aura === "cyber"
                    ? "bg-orange-500"
                    : "bg-orange-600"
              }`}
            />
          </div>

          {/* 1. Header Control Deck */}
          <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-brand-darker/60 backdrop-blur-xl transition-all duration-300">
            <div className="max-w-6xl mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <motion.div
                  className={`w-9 h-9md:w-9 md:h-9 rounded-full flex items-center justify-center overflow-hidden transition-all`}
                >
                  <img
                    src="https://m.ccw.site/user_projects_assets/71fda09e6b59355519a8f1d40b40df18.png"
                    className="w-full h-full rounded-full object-cover"
                    alt="OCYY avatar"
                  />
                </motion.div>

                <div>
                  <span className="font-display font-extrabold text-lg text-[var(--color-text-main)] tracking-wider">
                    OCYY
                  </span>
                  <span className="text-[10px] text-gray-500 font-mono tracking-widest block leading-none">
                    SPACE CENTER
                  </span>
                </div>
              </div>

              {/* High-tech right-side metrics */}
              <div className="flex items-center gap-6">
                {/* Simulated Latency / Online */}
                <div className="hidden md:flex items-center gap-2 font-mono text-[10px] text-gray-500 bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>PREVIEW STABLE // HOSTING: LIVE</span>
                </div>

                {/* Live Digital Clock */}
                <div className="flex items-center gap-2 font-mono text-xs text-orange-500 bg-orange-500/10 px-3 py-1.5 rounded-lg border border-orange-500/20">
                  <Clock className="w-3.5 h-3.5 animate-spin-slow" />
                  <span className="font-semibold">
                    {timeString || "00:00:00"} UTC
                  </span>
                </div>

                <ThemeSwitcher theme={theme} onThemeChange={setTheme} />
              </div>
            </div>
          </header>

          {/* 2. Main Space Ingress */}
          <main className="flex-1 max-w-6xl w-full mx-auto px-4 md:px-6 py-8 md:py-16 space-y-12 md:space-y-16 relative z-10">
            {/* Hero Bio Terminal Screen */}
            <motion.section
              id="hero-profile"
              variants={floatingSection}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="progressive-section grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center pt-4"
            >
              {/* Left Column: Huge typography biography */}
              <div className="lg:col-span-8 space-y-5 lg:-translate-y-2">
                <div className="flex items-center gap-2.5">
                  <Zap className="w-4 h-4 text-orange-500 animate-pulse" />
                  <span className="text-xs font-mono text-orange-500 tracking-widest uppercase">
                    BIOGRAPHICAL INGRESS
                  </span>
                </div>

                <div className="space-y-2">
                  <h1 className="text-4xl md:text-6xl font-display font-black tracking-tighter text-[var(--color-text-main)]">
                    Chenyiyang Ou{" "}
                  </h1>
                  <h2 className="text-lg md:text-2xl font-display font-medium text-zinc-400">
                    多bug的啸天犬 / 啸狼klw- / skydog221
                  </h2>
                </div>

                <p className="text-sm md:text-base text-[var(--color-text-muted)] font-sans leading-relaxed max-w-2xl">
                  Hello!I'm Chenyiyang Ou,a top 14-year-old student who will
                  become the best programmer in the world!
                </p>

                {/* Direct quick launch bar */}
                <div className="hidden sm:flex flex-wrap gap-3 pt-2">
                  <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-xs font-mono text-gray-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                    编程开发者
                  </span>
                  <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-xs font-mono text-gray-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                    Minecraft(Java) / 蛋仔
                  </span>
                  <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-xs font-mono text-gray-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                    AI Player
                  </span>
                </div>
              </div>

              {/* Right Column: High-tech holographic avatar node */}
              <div className="lg:col-span-4 flex justify-center lg:justify-end">
                <motion.div
                  whileHover={{ rotateY: 15, rotateX: -10 }}
                  style={{ perspective: 1000 }}
                  className="floating-card floating-delay-1 w-58 h-58 sm:w-64 sm:h-64 rounded-3xl bg-[var(--color-sys-card-bg)] border border-[var(--color-terminal-border)] relative flex items-center justify-center overflow-hidden shadow-2xl shadow-orange-500/5 group"
                >
                  <div className="absolute inset-0 bg-linear-to-br from-orange-500/15 to-indigo-500/10 opacity-60 group-hover:opacity-100 transition-opacity" />

                  {/* Digital sweep scanner line */}
                  <div className="absolute left-0 right-0 h-1 bg-orange-500/40 shadow-[0_0_15px_rgba(249,115,22,0.6)] z-20 top-0 group-hover:animate-[bounce_2.5s_infinite_ease-in-out]" />

                  {/* Interactive inner graphic */}
                  <div className="text-center relative z-10 flex flex-col items-center">
                    <div className="w-20 h-20 rounded-2xl bg-[var(--color-sys-card-inner)] border border-orange-500/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Terminal className="w-10 h-10 text-orange-500" />
                    </div>
                    <span className="text-base font-display font-extrabold text-[var(--color-text-main)] tracking-widest uppercase">
                      SYS: OCYY
                    </span>
                    <span className="text-[10px] text-orange-500 font-mono tracking-widest block mt-1">
                      PORT 2026 // ONLINE
                    </span>
                  </div>

                  {/* Bottom details */}
                  <div className="absolute bottom-3 left-4 right-4 flex justify-between text-[9px] font-mono text-gray-500">
                    <span>SECTOR: BIO_01</span>
                    <span>100% HARDWARE OK</span>
                  </div>
                </motion.div>
              </div>
            </motion.section>

            {/* Core philosophy & Motto Banner Section */}
            <motion.section
              id="mottos-rack"
              variants={floatingSection}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: "easeOut", delay: 0.05 }}
              className="progressive-section"
            >
              <MottoDisplay activeAura={aura} onAuraChange={setAura} />
            </motion.section>

            {/* Modular Contact Rack Section */}
            <motion.section
              id="contacts-rack"
              variants={floatingSection}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.22 }}
              transition={{ duration: 0.65, ease: "easeOut", delay: 0.08 }}
              className="progressive-section space-y-5"
            >
              <div className="section-label flex items-center gap-2">
                <Globe className="w-4 h-4 text-brand-blue" />
                <span className="text-xs font-mono text-gray-500 tracking-[0.2em] uppercase">
                  COMMUNICATION FREQUENCIES // CONTACTS
                </span>
              </div>
              <ContactCard />
            </motion.section>

            {/* Modular Playable Hobbies Panel Section */}
            <motion.section
              id="hobbies-rack"
              variants={floatingSection}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.65, ease: "easeOut", delay: 0.08 }}
              className="progressive-section space-y-5"
            >
              <div className="section-label flex items-center gap-2">
                <Layers className="w-4 h-4 text-brand-cyan" />
                <span className="text-xs font-mono text-gray-500 tracking-[0.2em] uppercase">
                  INTERACTIVE PLAYGROUND // HOBBIES
                </span>
              </div>
              <HobbySection />
            </motion.section>
          </main>

          {/* 3. Sleek Footer with Highlighted Blog Link */}
          <footer className="border-t border-white/5 bg-brand-darker py-10 relative z-10 mt-12">
            <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-4 h-4 text-brand-purple" />
                <span className="text-xs font-mono text-gray-500">
                  © 2026 OCYY.
                </span>
              </div>

              {/* Highlighted quick footer ingress */}
              <div className="flex items-center gap-4 text-xs font-mono text-gray-500">
                <span>BLOG:</span>
                <a
                  id="footer-blog-ingress"
                  href="https://iskydog.top"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-text-main)] hover:text-brand-purple font-bold tracking-wider underline underline-offset-4 decoration-brand-purple/50 transition-colors"
                >
                  iskydog.top
                </a>
              </div>
            </div>
          </footer>
        </motion.div>
      )}
    </div>
  );
}
