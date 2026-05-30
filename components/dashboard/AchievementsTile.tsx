"use client";

import { motion } from "framer-motion";
import { Flame, BookOpen, Target, Trophy } from "lucide-react";

const ACHIEVEMENTS = [
  { icon: Flame, label: "7 Days", sub: "Streak", color: "text-amber-400", bg: "bg-amber-500/15", ring: "ring-amber-500/30" },
  { icon: BookOpen, label: "25", sub: "Lessons", color: "text-blue-400", bg: "bg-blue-500/15", ring: "ring-blue-500/30" },
  { icon: Target, label: "5", sub: "Projects", color: "text-emerald-400", bg: "bg-emerald-500/15", ring: "ring-emerald-500/30" },
  { icon: Trophy, label: "Top 10%", sub: "Rank", color: "text-yellow-400", bg: "bg-yellow-500/15", ring: "ring-yellow-500/30" },
];

export default function AchievementsTile() {
  return (
    <article className="rounded-2xl bg-[#0e1420] border border-[#1e2a3d] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-white" style={{ fontFamily: "Syne, sans-serif" }}>
          Achievements
        </h2>
        <button className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors">View all →</button>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {ACHIEVEMENTS.map((a, i) => {
          const Icon = a.icon;
          return (
            <motion.div
              key={i}
              whileHover={{ scale: 1.08, y: -2 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="flex flex-col items-center gap-2 cursor-pointer"
            >
              <div className={`w-12 h-12 rounded-full ${a.bg} ring-2 ${a.ring} flex items-center justify-center`}>
                <Icon size={20} className={a.color} />
              </div>
              <div className="text-center">
                <p className="text-xs font-bold text-white" style={{ fontFamily: "Syne, sans-serif" }}>{a.label}</p>
                <p className="text-[10px] text-slate-500">{a.sub}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </article>
  );
}