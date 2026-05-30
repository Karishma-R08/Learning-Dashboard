"use client";

import { motion } from "framer-motion";
import { Flame, ArrowRight } from "lucide-react";

const WEEK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const COMPLETED = [true, true, true, true, true, true, false];

export default function HeroTile() {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <article className="relative overflow-hidden rounded-2xl bg-[#0e1420] border border-[#1e2a3d] p-6">
      <div className="absolute inset-0 pointer-events-none">
        <div style={{ background: "radial-gradient(ellipse at 80% 50%, rgba(124,58,237,0.18) 0%, transparent 60%)" }} className="absolute inset-0" />
        <div style={{ background: "radial-gradient(ellipse at 20% 80%, rgba(0,212,255,0.08) 0%, transparent 50%)" }} className="absolute inset-0" />
      </div>

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center gap-6">
        <div className="flex-1">
          <p className="text-slate-400 text-sm mb-1">{greeting},</p>
          <h1 className="text-3xl font-bold text-white mb-1" style={{ fontFamily: "Syne, sans-serif" }}>
            Alex Rivera 👋
          </h1>
          <p className="text-slate-400 text-sm">Keep learning, keep growing.</p>
          <motion.button
            whileHover={{ x: 3 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="mt-4 flex items-center gap-2 text-xs text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            Continue last lesson <ArrowRight size={12} />
          </motion.button>
        </div>

        <div className="bg-[#141b28] border border-[#1e2a3d] rounded-2xl p-5 shrink-0 min-w-[280px]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
              <Flame size={22} className="text-white" fill="white" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Daily Streak</p>
              <p className="text-2xl font-bold text-white" style={{ fontFamily: "Syne, sans-serif" }}>
                12 <span className="text-sm font-normal text-slate-400">days</span>
              </p>
              <p className="text-xs text-amber-400/70">Best streak: 23 days</p>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {WEEK_DAYS.map((day, i) => (
              <div key={day} className="flex flex-col items-center gap-1.5">
                <span className="text-[10px] text-slate-500">{day}</span>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium ${
                  COMPLETED[i]
                    ? "bg-gradient-to-br from-cyan-500 to-violet-600 text-white shadow-sm shadow-cyan-500/30"
                    : "bg-[#1e2a3d] text-slate-600"
                }`}>
                  {COMPLETED[i] ? "✓" : ""}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}