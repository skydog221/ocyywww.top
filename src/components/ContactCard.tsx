import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Globe, Copy, ExternalLink, Tv, Cpu, Sparkles } from "lucide-react";

export default function ContactCard() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyToClipboard = async (text: string, id: string) => {
    try {
      if (!navigator.clipboard?.writeText) return;

      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 w-full">
      {/* 1. Emphasized Primary Blog Card (iskydog.top) - Taking 12 cols on mobile, 7 cols on desktop */}
      <motion.a
        id="contact-blog-card"
        href="https://iskydog.top"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ y: -5, scale: 1.01 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="md:col-span-7 col-span-1 bg-white text-black rounded-3xl p-6 md:p-8 relative overflow-hidden group flex flex-col justify-between min-h-75 shadow-xl border border-white/10"
      >
        {/* Animated accent gradient background on hover */}
        <div className="absolute inset-0 bg-linear-to-tr from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

        {/* Decorative background grid and icons */}
        <div className="absolute right-4 bottom-4 opacity-5 text-black group-hover:scale-110 transition-transform duration-500 pointer-events-none">
          <Globe className="w-48 h-48 stroke-[0.5]" />
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#f97316] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#f97316]"></span>
            </span>
            <span className="text-[10px] font-mono text-[#f97316] tracking-widest uppercase bg-[#f97316]/10 px-2.5 py-1 rounded-md border border-[#f97316]/20">
              Featured Gateway
            </span>
            <Sparkles className="w-4 h-4 text-[#f97316] animate-pulse" />
          </div>

          <h3 className="text-xs font-mono text-zinc-500 tracking-widest mb-2 font-semibold">
            MY BLOG & HUB
          </h3>

          <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight mb-4 italic">
            iskydog<span className="text-[#f97316]">.</span>top
          </h2>

          <p className="text-sm text-zinc-600 max-w-md font-sans leading-relaxed mb-6">
            个人技术沉淀，不过大部分都是生活中的吐槽！就当互联网日记本啦~
          </p>
        </div>

        <div className="relative z-10 pt-4 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex gap-2 text-xs text-zinc-400 font-mono">
            <span>PROTOCOL: HTTPS</span>
            <span>//</span>
            <span>STATUS: ACTIVE</span>
          </div>

          <div className="px-5 py-2.5 rounded-xl text-xs font-display font-semibold tracking-wider bg-black text-white shadow-md flex items-center gap-2 border border-black/10">
            EXPLORE BLOG
            <ExternalLink className="w-3.5 h-3.5" />
          </div>
        </div>
      </motion.a>

      {/* 2. Secondary Social Channels Side Rack - Col Span 5 */}
      <div className="md:col-span-5 col-span-1 flex flex-col gap-4">
        {/* Bilibili Card */}
        <motion.a
          id="contact-bilibili-card"
          href="https://space.bilibili.com/3493125039327905"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ x: 6, scale: 1.01 }}
          className="glass-panel hover:border-pink-500/30 p-5 rounded-2xl flex items-center justify-between group transition-all duration-300 min-h-21.25 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400 group-hover:bg-pink-500/20 group-hover:scale-105 transition-all">
              <Tv className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] font-mono text-pink-400 tracking-wider">
                VIDEO PRODUCTION
              </div>
              <div className="text-base font-display font-bold text-white group-hover:text-pink-300 transition-colors">
                Bilibili 个人主页
              </div>
            </div>
          </div>
          <ExternalLink className="w-4 h-4 text-gray-600 group-hover:text-pink-400 transition-colors" />
        </motion.a>

        {/* Linux.do Card */}
        <motion.a
          id="contact-linuxdo-card"
          href="https://linux.do/u/ccwgoto"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ x: 6, scale: 1.01 }}
          className="glass-panel hover:border-yellow-600/30 p-5 rounded-2xl flex items-center justify-between group transition-all duration-300 min-h-21.25 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-yellow-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-500 group-hover:bg-yellow-500/20 group-hover:scale-105 transition-all">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] font-mono text-yellow-500 tracking-wider">
                TECH COMMUNITY
              </div>
              <div className="text-base font-display font-bold text-white group-hover:text-yellow-400 transition-colors">
                Linux.do Community
              </div>
            </div>
          </div>
          <ExternalLink className="w-4 h-4 text-gray-600 group-hover:text-yellow-500 transition-colors" />
        </motion.a>

        {/* WeChat and QQ interactive quick cards */}
        <div className="grid grid-cols-2 gap-4">
          {/* QQ Card */}
          <motion.div
            id="contact-qq-card"
            whileHover={{ y: -3 }}
            className="glass-panel hover:border-blue-500/30 p-4 rounded-2xl flex flex-col justify-between group relative overflow-hidden h-27.5 cursor-pointer"
            onClick={() => copyToClipboard("2872332842", "qq")}
          >
            <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            <div className="flex items-center justify-between">
              <div className="text-[10px] font-mono text-blue-400">
                QQ MESSENGER
              </div>
              <AnimatePresence mode="wait">
                {copiedId === "qq" ? (
                  <motion.div
                    key="qq-copied"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    className="text-[10px] font-mono text-emerald-400 font-semibold bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded"
                  >
                    COPIED
                  </motion.div>
                ) : (
                  <Copy className="w-3.5 h-3.5 text-gray-500 group-hover:text-blue-400 transition-colors" />
                )}
              </AnimatePresence>
            </div>
            <div>
              <div className="text-[11px] text-gray-400 font-mono">
                2872332842
              </div>
              <div className="text-sm font-display font-bold text-white group-hover:text-blue-300 transition-colors mt-1">
                QQ 账号
              </div>
            </div>
          </motion.div>

          {/* WeChat Card */}
          <motion.div
            id="contact-wechat-card"
            whileHover={{ y: -3 }}
            className="glass-panel hover:border-emerald-500/30 p-4 rounded-2xl flex flex-col justify-between group relative overflow-hidden h-27.5 cursor-pointer"
            onClick={() => copyToClipboard("ocyy0221", "wechat")}
          >
            <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            <div className="flex items-center justify-between">
              <div className="text-[10px] font-mono text-emerald-400">
                WECHAT
              </div>
              <AnimatePresence mode="wait">
                {copiedId === "wechat" ? (
                  <motion.div
                    key="wechat-copied"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    className="text-[10px] font-mono text-emerald-400 font-semibold bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded"
                  >
                    COPIED
                  </motion.div>
                ) : (
                  <Copy className="w-3.5 h-3.5 text-gray-500 group-hover:text-emerald-400 transition-colors" />
                )}
              </AnimatePresence>
            </div>
            <div>
              <div className="text-[11px] text-gray-400 font-mono">
                ocyy0221
              </div>
              <div className="text-sm font-display font-bold text-white group-hover:text-emerald-300 transition-colors mt-1">
                微信账号
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
