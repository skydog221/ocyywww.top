import { Compass } from "lucide-react";

interface MottoDisplayProps {
  onAuraChange: (aura: "cosmic" | "cyber" | "matrix") => void;
  activeAura: "cosmic" | "cyber" | "matrix";
}

export default function MottoDisplay({ activeAura }: MottoDisplayProps) {
  return (
    <div className="relative w-full glass-panel rounded-3xl p-6 md:p-8 overflow-hidden group">
      {/* Dynamic ambient grid overlay based on selected aura */}
      <div 
        className="absolute inset-0 opacity-15 group-hover:opacity-25 transition-opacity duration-700 pointer-events-none"
        style={{
          backgroundImage: activeAura === "cosmic" 
            ? "radial-gradient(circle at 70% 30%, rgba(249, 115, 22, 0.2) 0%, transparent 65%)"
            : activeAura === "cyber"
            ? "radial-gradient(circle at 70% 30%, rgba(99, 102, 241, 0.2) 0%, transparent 65%)"
            : "radial-gradient(circle at 70% 30%, rgba(245, 158, 11, 0.2) 0%, transparent 65%)"
        }}
      />

      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 relative z-10">
        <div className="space-y-6 max-w-3xl">
          {/* Section Indicator */}
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-orange-500 animate-spin-slow" />
            <span className="text-xs font-mono text-zinc-500 tracking-[0.2em] uppercase">
              CORE PHILOSOPHY // LIFE MOTTOS
            </span>
          </div>

          {/* Motto 1 (English - Typographic styling) */}
          <div className="relative pl-4 border-l-2 border-orange-500/40">
            <h3 className="text-xs font-mono text-orange-500 tracking-wider uppercase mb-1">MOTTO I // EN</h3>
            <blockquote className="text-xl md:text-2xl font-sans font-light tracking-wide text-[var(--color-text-main)] italic leading-relaxed">
              "Claim your power to change, and you have already begun to awaken."
            </blockquote>
          </div>

          {/* Motto 2 (Chinese - Cyberpunk styling) */}
          <div className="relative pl-4 border-l-2 border-indigo-500/40">
            <h3 className="text-xs font-mono text-indigo-400 tracking-wider uppercase mb-1">MOTTO II // CN</h3>
            <p className="text-2xl md:text-3xl font-display font-black tracking-tighter text-[var(--color-text-main)]">
              自己的地球，<span className="bg-clip-text text-transparent bg-linear-to-r from-orange-400 to-indigo-400">Online 的世界</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
