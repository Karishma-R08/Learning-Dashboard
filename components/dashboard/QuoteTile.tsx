"use client";

import { motion } from "framer-motion";

export default function QuoteTile() {
  return (
    <motion.article
      whileHover={{ scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative overflow-hidden rounded-2xl bg-[#0e1420] border border-[#1e2a3d] p-6"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 90% 50%, rgba(124,58,237,0.12) 0%, transparent 60%)" }}
      />
      <div className="relative z-10 flex items-start gap-4">
        <span className="text-5xl text-violet-500/40 font-serif leading-none mt-[-8px] shrink-0">&ldquo;</span>
        <div>
          <p className="text-slate-300 text-sm leading-relaxed italic">
            The beautiful thing about learning is that nobody can take it away from you.
          </p>
          <p className="text-xs text-slate-500 mt-2">— B.B. King</p>
        </div>
      </div>
    </motion.article>
  );
}