"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { TrendingUp } from "lucide-react";

function getCellColor(count: number): string {
  if (count === 0) return "#1a2235";
  if (count <= 2) return "#312e81";
  if (count <= 4) return "#4f46e5";
  return "#818cf8";
}

const ROW_LABELS = ["Mon", "", "Wed", "", "Fri", "", ""];
const MONTH_LABELS = ["May 1", "May 8", "May 15", "May 22", "May 29"];

// Fixed static data — no Math.random() to avoid hydration mismatch
const STATIC_WEEKS: number[][] = [
  [0,1,0,3,0,2,0],[1,0,4,0,1,0,2],[0,2,0,1,5,0,1],[3,0,1,0,2,1,0],
  [0,1,2,0,3,0,1],[1,0,0,2,0,4,1],[0,3,1,0,1,0,2],[2,0,1,3,0,1,0],
  [0,1,0,2,1,0,3],[1,2,0,1,0,2,0],[0,0,3,0,2,1,0],[1,0,2,0,1,0,4],
  [0,2,0,1,3,0,1],[3,0,1,2,0,1,0],[0,1,0,0,2,1,3],[2,0,3,0,1,2,0],
  [0,1,2,1,0,3,0],[1,0,0,2,1,0,2],
];

export default function ActivityTile() {
  const total = STATIC_WEEKS.flat().filter((c) => c > 0).length;

  return (
    <article className="rounded-2xl bg-[#0e1420] border border-[#1e2a3d] p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-sm font-semibold text-white" style={{ fontFamily: "Syne, sans-serif" }}>
            Your Activity
          </h2>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-2xl font-bold text-white" style={{ fontFamily: "Syne, sans-serif" }}>{total}</span>
            <span className="text-sm text-slate-400">contributions</span>
          </div>
          <span className="text-xs text-emerald-400 flex items-center gap-1 mt-0.5">
            <TrendingUp size={11} /> +12% vs last month
          </span>
        </div>
        <select className="text-xs bg-[#141b28] border border-[#1e2a3d] text-slate-400 rounded-lg px-2 py-1.5 outline-none">
          <option>This Month</option>
        </select>
      </div>

      <div className="flex gap-1 overflow-x-auto pb-1">
        <div className="flex flex-col gap-[3px] mr-1 shrink-0">
          {ROW_LABELS.map((label, i) => (
            <div key={i} className="h-[11px] text-[9px] text-slate-600 leading-none flex items-center">
              {label}
            </div>
          ))}
        </div>
        {STATIC_WEEKS.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-[3px] shrink-0">
            {week.map((count, di) => (
              <motion.div
                key={di}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: (wi * 7 + di) * 0.002, duration: 0.12 }}
                title={`${count} contributions`}
                className="w-[11px] h-[11px] rounded-sm"
                style={{ backgroundColor: getCellColor(count) }}
              />
            ))}
          </div>
        ))}
      </div>

      <div className="flex justify-between mt-2 pl-7">
        {MONTH_LABELS.map((m) => (
          <span key={m} className="text-[9px] text-slate-600">{m}</span>
        ))}
      </div>

      <p className="text-xs text-slate-500 mt-3">Keep it up! You&apos;re doing great. 🚀</p>
    </article>
  );
}