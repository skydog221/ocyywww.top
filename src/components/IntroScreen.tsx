// React 状态与副作用：负责记录当前开场节点，并在指定时间切换节点。
import { useState, useEffect } from "react";

// Motion 动画组件：负责节点入场、退场、等待模式，以及系统“减少动态效果”偏好。
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

// 开场动画完成反馈：父组件收到 onComplete 后，会移除 IntroScreen 并显示主页。
interface IntroScreenProps {
  onComplete: () => void;
}

export default function IntroScreen({ onComplete }: IntroScreenProps) {
  // 动画节点状态：0 = “Hi.” 问候节点；1 = “I'm OCYY” 身份节点。
  const [step, setStep] = useState<number>(0);

  // 设备状态：移动端使用更便宜的退场动画，避免 blur/filter 在手机上造成卡顿错觉。
  const [isMobile, setIsMobile] = useState(false);

  // 系统偏好：用户开启减少动态效果时，也使用更轻量的动画方案。
  const prefersReducedMotion = useReducedMotion();

  // 动画策略：移动端或减少动态效果时，关闭 Hi 节点退场 blur，只保留透明度、位移、缩放。
  const shouldUseCheapMotion = isMobile || prefersReducedMotion;

  // Hi 节点退场目标：由 AnimatePresence 在 step 从 0 切到 1 时触发；spring 无固定 duration。
  const hiExitMotion = shouldUseCheapMotion
    ? { opacity: 0, y: -32, scale: 1.02 }
    : { opacity: 0, y: -40, filter: "blur(10px)", scale: 1.05 };

  // 整屏遮罩退场目标：由父级 AnimatePresence 在 onComplete 后卸载 IntroScreen 时触发；duration = 0.6s。
  const overlayExitMotion = shouldUseCheapMotion
    ? { opacity: 0 }
    : { opacity: 0, filter: "blur(8px)" };

  useEffect(() => {
    // 触发事件：监听屏幕宽度是否进入移动端断点。
    const mobileQuery = window.matchMedia("(max-width: 767px)");

    // 指令执行：把媒体查询结果同步进 React 状态，供动画策略选择使用。
    const syncMobileState = () => setIsMobile(mobileQuery.matches);

    // 数据修改：组件挂载时立刻同步一次，避免首帧拿到错误的移动端状态。
    syncMobileState();

    // 效果反馈：窗口跨过断点时，后续退场动画会自动换成轻量或完整版本。
    mobileQuery.addEventListener("change", syncMobileState);

    // 清理反馈：组件卸载时移除监听，避免重复注册造成调试噪音。
    return () => mobileQuery.removeEventListener("change", syncMobileState);
  }, []);

  useEffect(() => {
    // 开场动画总时序图：
    // 0.0s  开始显示整屏遮罩，Hi 节点执行 spring 入场，两个背景光斑同时循环脉冲。
    // 2.0s  setStep(1)：Hi 节点开始 spring 退场；AnimatePresence mode="wait" 会等待它退场后再挂载 OCYY 节点。
    // 2.0s+ OCYY 节点开始 spring 入场；具体起点取决于 Hi 节点 spring 何时完成。
    // 5.6s  onComplete()：通知父组件卸载 IntroScreen，整屏遮罩执行 0.6s 退场。
    // 6.2s  理论完成点：0.6s 遮罩退场结束，主页完全露出。
    const timers = [
      // 节点切换计时器：2.0s 后从 “Hi.” 切换到 “I'm OCYY”。
      setTimeout(() => setStep(1), 2000),

      // 整屏完成计时器：5.6s 后通知父组件关闭开场层；随后 overlay exit 再花 0.6s。
      setTimeout(() => onComplete(), 5600),
    ];

    // 清理反馈：如果组件提前卸载，取消两个计时器，避免卸载后继续 setState / onComplete。
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <motion.div
      id="intro-overlay"
      // 遮罩节点 A：第 0.0s 已经是 opacity 1，没有入场 duration；它只负责最后 0.6s 退场。
      initial={{ opacity: 1 }}
      // 遮罩节点 A 退场：第 5.6s 父组件卸载时触发，目标是透明并在高性能设备上 blur(8px)。
      exit={overlayExitMotion}
      // 遮罩节点 A 时长：duration = 0.6s，easeInOut；理论覆盖 5.6s → 6.2s。
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-brand-darker overflow-hidden tech-grid"
    >
      {/*
        背景光斑 B1：从第 0.0s 与遮罩并行开始，使用 CSS animate-pulse-slow。
        CSS 时长：pulse-slow = 2.2s infinite ease-in-out。
        相位设定：animationDelay = -0.25s，代表页面出现时已经提前跑了 0.25s。
      */}
      <div
        className="intro-ambient-light pointer-events-none absolute top-1/4 left-1/4 z-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse-slow"
        style={{ animationDelay: "-0.25s" }}
      />

      {/*
        背景光斑 B2：从第 0.0s 与 B1 并行开始，同样使用 CSS animate-pulse-slow。
        CSS 时长：pulse-slow = 2.2s infinite ease-in-out。
        相位设定：animationDelay = -1.65s；pulse-slow 每轮 2.2s，所以它与 +0.55s 是同一相位。
        Debug 重点：这里用负延迟保留错峰效果，同时避免页面出现后先等待 0.55s 才开始第一轮脉冲。
      */}
      <div
        className="intro-ambient-light pointer-events-none absolute bottom-1/4 right-1/4 z-0 w-96 h-96 bg-indigo-900/20 rounded-full blur-3xl animate-pulse-slow"
        style={{ animationDelay: "-1.65s" }}
      />

      {/*
        内容节点调度器 C：mode="wait" 让 Hi 退场完成后，OCYY 才能入场。
        串行影响：step 在 2.0s 变化，但 OCYY 的真实入场起点不是严格 2.0s，而是 Hi exit spring 完成之后。
        Debug 重点：如果感觉文字节点有“接不上”，先检查 mode="wait" 与 spring 完成时间。
      */}
      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div
            key="intro-hi"
            // Hi 节点 C1 入场起点：第 0.0s 挂载，初始 opacity 0、下移 40px、缩小到 0.95。
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            // Hi 节点 C1 入场目标：spring 推到 opacity 1、y 0、scale 1；spring 无固定 duration。
            animate={{ opacity: 1, y: 0, scale: 1 }}
            // Hi 节点 C1 退场目标：第 2.0s setStep(1) 后触发，退场完成后才允许 C2 入场。
            exit={hiExitMotion}
            // Hi 节点 C1 时长设定：spring stiffness = 100、damping = 15；不是秒数，实际结束由弹簧收敛决定。
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
            className="relative z-10 flex flex-col items-center justify-center"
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
            // OCYY 节点 C2 入场起点：不是第 2.0s 立刻开始；它会等待 C1 exit spring 完成。
            initial={{ opacity: 0, y: 40, filter: "blur(5px)" }}
            // OCYY 节点 C2 入场目标：spring 推到清晰、居中、完全不透明；spring 无固定 duration。
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            // OCYY 节点 C2 退场目标：第 5.6s 父组件卸载整屏遮罩时一起离场。
            exit={{ opacity: 0, y: -40, filter: "blur(10px)" }}
            // OCYY 节点 C2 时长设定：spring stiffness = 90、damping = 14；比 C1 略软，实际结束由弹簧收敛决定。
            transition={{ type: "spring", stiffness: 90, damping: 14 }}
            className="relative z-10 flex flex-col items-center justify-center text-center px-6"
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
