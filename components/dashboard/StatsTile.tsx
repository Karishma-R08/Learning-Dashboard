"use client";

import { motion } from "framer-motion";
import { Clock, BookMarked, Target, TrendingUp } from "lucide-react";

const STATS = [
  { label: "Hours This Week", value: "12.4h", icon: Clock, color: "text-cyan-400", bg: "bg-cyan-500/10" },
  { label: "Lessons Done", value: "38", icon: BookMarked, color: "text-violet-400", bg: "bg-violet-500/10" },
  { label: "Goals Met", value: "5/6", icon: Target, color: "text-emerald-400", bg: "bg-emerald-500/10" },
  { label: "Weekly Growth", value: "+18%", icon: TrendingUp, color: "text-amber-400", bg: "bg-amber-500/10" },
];

export default function StatsTile() {
  return (
    <article className="noise-overlay relative overflow-hidden rounded-2xl bg-[#0e1420] border border-[#1e2a3d] p-6 h-full">
      <div className="absolute inset-0 bg-gradient-to-tl from-violet-500/8 to-transparent pointer-events-none" />

      <div className="relative z-10">
        <h2 className="text-sm font-semibold text-white mb-5" style={{ fontFamily: "Syne, sans-serif" }}>
          Quick Stats
        </h2>

        <div className="grid grid-cols-2 gap-3">
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="rounded-xl bg-[#141b28] border border-[#1e2a3d] p-4"
              >
                <div className={`w-7 h-7 rounded-lg ${stat.bg} ${stat.color} flex items-center justify-center mb-3`}>
                  <Icon size={14} />
                </div>
                <p className="text-lg font-bold text-white" style={{ fontFamily: "Syne, sans-serif" }}>{stat.value}</p>
                <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </article>
  );
}