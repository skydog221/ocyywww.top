import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Code2, Gamepad2, Play, Terminal, Cpu, RefreshCw } from "lucide-react";

export default function HobbySection() {
  const codeTemplates = {
    ai: `// OCYY's Smart AI Node Initiator\nimport { Core } from "ocyy-ai-nexus";\n\nconst agent = new Core({\n  personality: "curious_visionary",\n  mission: "explore_infinite_cyber_spaces"\n});\n\nawait agent.awaken();\nconsole.log("Own the Earth, live in the Online World.");`,
    sort: `// Optimized Cosmic Sorting Algorithm\nfunction cosmicSort(ideas: Idea[]) {\n  return ideas\n    .filter(idea => idea.isCrazy && idea.isFeasible)\n    .sort((a, b) => b.sparkFactor - a.sparkFactor);\n}\n\ncosmicSort(OCYY.brain.currentIdeas);`,
    web: `// Next-gen Portfolio Ingress Web Server\nconst server = Bun.serve({\n  port: 2026,\n  fetch(req) {\n    return new Response("Welcome to Chenyiyang's Core Orbit");\n  },\n});`,
  };

  const [selectedTemplate, setSelectedTemplate] =
    useState<keyof typeof codeTemplates>("ai");
  const [codeContent, setCodeContent] = useState(codeTemplates.ai);
  const [consoleLines, setConsoleLines] = useState<string[]>([
    "[SYSTEM] Idle. Press RUN SYSTEM to compile and execute.",
  ]);
  const [isRunning, setIsRunning] = useState(false);
  const runTimers = useRef<number[]>([]);

  useEffect(() => {
    return () => runTimers.current.forEach(clearTimeout);
  }, []);

  const handleTemplateChange = (template: keyof typeof codeTemplates) => {
    if (isRunning) return;

    setSelectedTemplate(template);
    setCodeContent(codeTemplates[template]);
    setConsoleLines([
      `[SYSTEM] Loaded ${template.toUpperCase()} configuration template.`,
    ]);
  };

  const runCode = () => {
    const runningTemplate = selectedTemplate;

    setIsRunning(true);
    setConsoleLines((prev) => [
      ...prev,
      "[COMPILER] Initializing AST parsing...",
      "[COMPILER] Binding environment packages...",
    ]);

    const linkerTimer = window.setTimeout(() => {
      setConsoleLines((prev) => [
        ...prev,
        "[LINKER] Port 2026 mapped successfully.",
        "[RUNNER] Thread-0 active. Executing memory segments...",
      ]);
    }, 600);

    const finishTimer = window.setTimeout(() => {
      let finalStdout = "";
      if (runningTemplate === "ai") {
        finalStdout =
          "🤖 [NEXUS AI]: 'Claim your power to change, and you have already begun to awaken.' System status: OPTIMAL.";
      } else if (runningTemplate === "sort") {
        finalStdout =
          "⚙️ [SORT SUCCESS]: Brain-storm queue sorted. 42 crazy ideas ready to build.";
      } else {
        finalStdout =
          "🌐 [SERVER]: Server successfully active on port 2026. Listening for connections.";
      }
      setConsoleLines((prev) => [
        ...prev,
        finalStdout,
        "✨ [PROCESS COMPLETED WITH EXIT CODE 0]",
      ]);
      setIsRunning(false);
    }, 1400);

    runTimers.current = [linkerTimer, finishTimer];
  };

  return (
    <div className="w-full flex flex-col gap-6">
      {/* 1. Header Tags */}
      <div className="floating-grid flex flex-wrap pb-3 gap-3">
        <div className="floating-card px-5 py-2.5 rounded-xl font-display font-semibold text-xs tracking-wider flex items-center gap-2 text-[var(--color-text-muted)] bg-[var(--color-text-main)]/5 border border-[var(--color-text-main)]/5 whitespace-nowrap">
          <Code2 className="w-4 h-4 text-orange-500" />
          编程世界 // CODE
        </div>

        <div className="floating-card floating-delay-1 px-5 py-2.5 rounded-xl font-display font-semibold text-xs tracking-wider flex items-center gap-2 text-[var(--color-text-muted)] bg-[var(--color-text-main)]/5 border border-[var(--color-text-main)]/5 whitespace-nowrap">
          <Gamepad2 className="w-4 h-4 text-indigo-400" />
          游戏像素 // MC SANDBOX & Eggy Party
        </div>

        <div className="floating-card floating-delay-2 px-5 py-2.5 rounded-xl font-display font-semibold text-xs tracking-wider flex items-center gap-2 text-[var(--color-text-muted)] bg-[var(--color-text-main)]/5 border border-[var(--color-text-main)]/5 whitespace-nowrap">
          <Cpu className="w-4 h-4 text-orange-500" />
          AI 与科技 // LABS
        </div>
      </div>

      {/* 2. Interactive container view (Programming Only) */}
      <div className="min-h-120">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6"
        >
          {/* Left Column: Template Selection and Code */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-brand-dark/50 border border-white/5 p-3 rounded-xl gap-3">
              <div className="flex gap-2 w-full sm:w-auto overflow-x-auto scrollbar-none pb-1 sm:pb-0">
                <button
                  id="tpl-ai-btn"
                  onClick={() => handleTemplateChange("ai")}
                  disabled={isRunning}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-all disabled:cursor-not-allowed disabled:opacity-50 ${
                    selectedTemplate === "ai"
                      ? "bg-orange-500/20 text-orange-500 font-semibold"
                      : "text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] hover:bg-[var(--color-text-main)]/5"
                  }`}
                >
                  AI_Agent.ts
                </button>
                <button
                  id="tpl-sort-btn"
                  onClick={() => handleTemplateChange("sort")}
                  disabled={isRunning}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-all disabled:cursor-not-allowed disabled:opacity-50 ${
                    selectedTemplate === "sort"
                      ? "bg-orange-500/20 text-orange-500 font-semibold"
                      : "text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] hover:bg-[var(--color-text-main)]/5"
                  }`}
                >
                  CosmicSort.ts
                </button>
                <button
                  id="tpl-web-btn"
                  onClick={() => handleTemplateChange("web")}
                  disabled={isRunning}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-all disabled:cursor-not-allowed disabled:opacity-50 ${
                    selectedTemplate === "web"
                      ? "bg-orange-500/20 text-orange-500 font-semibold"
                      : "text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] hover:bg-[var(--color-text-main)]/5"
                  }`}
                >
                  BunServer.ts
                </button>
              </div>

              <button
                id="run-code-btn"
                disabled={isRunning}
                onClick={runCode}
                className="w-full sm:w-auto justify-center px-4 py-2 sm:py-1.5 rounded-lg text-xs font-mono font-semibold tracking-wider bg-orange-500 hover:bg-orange-400 disabled:bg-orange-800 disabled:text-gray-400 text-black flex items-center gap-2 transition-all cursor-pointer shadow-md shadow-orange-500/10 shrink-0"
              >
                <Play className="w-3 h-3 fill-black" />
                {isRunning ? "RUNNING..." : "RUN SYSTEM"}
              </button>
            </div>

            {/* Simulated Editor */}
            <div 
              className="floating-card relative border rounded-2xl p-5 font-mono text-sm leading-relaxed overflow-x-auto min-h-75 shadow-inner text-[var(--color-text-main)]"
              style={{ backgroundColor: 'var(--color-terminal-bg)', borderColor: 'var(--color-terminal-border)' }}
            >
              <div className="absolute top-4 right-4 flex gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
              </div>
              <pre className="whitespace-pre">
                <code>{codeContent}</code>
              </pre>
            </div>
          </div>

          {/* Right Column: Simulated Terminal Output */}
          <div className="lg:col-span-5 flex flex-col gap-4 lg:pt-8">
            <div className="flex items-center gap-2 text-[var(--color-text-muted)] font-mono text-xs px-1">
              <Terminal className="w-4 h-4 text-orange-500" />
              <span>PROCESS TERMINAL STDOUT</span>
            </div>

            <div 
              className="floating-card floating-delay-2 flex-1 border rounded-2xl p-4 font-mono text-xs flex flex-col justify-between min-h-87.5"
              style={{ backgroundColor: 'var(--color-terminal-bg)', borderColor: 'var(--color-terminal-border)' }}
            >
              <div className="space-y-2.5 max-h-75 overflow-y-auto pr-1">
                {consoleLines.map((line, i) => (
                  <div
                    key={i}
                    className={`${
                      line.startsWith("🤖")
                        ? "text-orange-500 font-semibold"
                        : line.startsWith("✨") || line.includes("SUCCESS")
                          ? "text-emerald-400"
                          : line.startsWith("[SYSTEM]")
                            ? "text-[var(--color-text-muted)]"
                            : line.startsWith("[COMPILER]") ||
                                line.startsWith("[LINKER]")
                              ? "text-indigo-400"
                              : "text-[var(--color-text-main)]"
                    }`}
                  >
                    {line}
                  </div>
                ))}
                {isRunning && (
                  <div className="text-[var(--color-text-muted)] animate-pulse flex items-center gap-2">
                    <RefreshCw className="w-3 h-3 animate-spin text-orange-500" />
                    Executing process pipeline...
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-[var(--color-text-main)]/5 flex items-center justify-between text-[var(--color-text-muted)] text-[10px]">
                <span>PID: {isRunning ? "3000" : "IDLE"}</span>
                <span>100% ASYNC READY</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
