import { Palette } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import type { ThemeMode } from "../theme";

interface ThemeSwitcherProps {
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
}

export default function ThemeSwitcher({ theme, onThemeChange }: ThemeSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isLightTheme = theme !== "dark";

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const themes: { id: ThemeMode; label: string; iconColor: string }[] = [
    { id: "dark", label: "默认暗黑 (Dark)", iconColor: "text-zinc-950 ring-1 ring-zinc-500" },
    { id: "green", label: "清新绿色 (Green)", iconColor: "text-green-500" },
    { id: "pink", label: "粉色温馨 (Pink)", iconColor: "text-pink-500" },
  ];

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 font-mono text-xs px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${
          isLightTheme
            ? "text-zinc-700 bg-black/5 hover:bg-black/10 hover:text-zinc-950 border-black/10"
            : "text-gray-400 bg-white/5 hover:bg-white/10 hover:text-gray-200 border-white/5"
        }`}
        aria-label="Toggle theme"
      >
        <Palette className="w-3.5 h-3.5" />
        <span className="hidden sm:inline font-semibold">THEME</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 top-full mt-2 w-40 bg-zinc-950 border border-white/10 rounded-xl shadow-xl overflow-hidden z-50 backdrop-blur-xl"
          >
            <div className="py-1">
              {themes.map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    onThemeChange(t.id);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-2 text-xs font-mono transition-colors ${
                    theme === t.id
                      ? "bg-white/10 text-white font-bold"
                      : "text-gray-400 hover:bg-white/5 hover:text-gray-200"
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full bg-current ${t.iconColor}`} />
                  {t.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
