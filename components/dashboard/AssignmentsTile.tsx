"use client";

import { motion } from "framer-motion";
import { FileText } from "lucide-react";

const ASSIGNMENTS = [
  { title: "React Project Submission", course: "Advanced React Patterns", due: "May 24", urgent: true },
  { title: "API Integration Task", course: "Node.js Backend Masterclass", due: "May 26", urgent: false },
  { title: "Database Normalization", course: "SQL for Developers Bootcamp", due: "May 28", urgent: false },
];

export default function AssignmentsTile() {
  return (
    <article className="rounded-2xl bg-[#0e1420] border border-[#1e2a3d] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-white" style={{ fontFamily: "Syne, sans-serif" }}>
          Upcoming Assignments
        </h2>
        <button className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors">View all →</button>
      </div>

      <div className="space-y-3">
        {ASSIGNMENTS.map((a, i) => (
          <motion.div
            key={i}
            whileHover={{ x: 3 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="flex items-center gap-3 p-3 rounded-xl bg-[#141b28] border border-[#1e2a3d] cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-[#1e2a3d] flex items-center justify-center shrink-0">
              <FileText size={14} className="text-slate-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-white truncate">{a.title}</p>
              <p className="text-[11px] text-slate-500 truncate">{a.course}</p>
            </div>
            <span className={`text-[11px] font-semibold shrink-0 ${a.urgent ? "text-rose-400" : "text-cyan-400"}`}>
              {a.due}
            </span>
          </motion.div>
        ))}
      </div>
    </article>
  );
}