"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, BookOpen, TrendingUp, ClipboardList,
  Calendar, MessageSquare, Trophy, Settings,
  ChevronLeft, Zap, User
} from "lucide-react";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "courses", label: "Courses", icon: BookOpen },
  { id: "progress", label: "My Progress", icon: TrendingUp },
  { id: "assignments", label: "Assignments", icon: ClipboardList },
  { id: "calendar", label: "Calendar", icon: Calendar },
  { id: "messages", label: "Messages", icon: MessageSquare },
  { id: "leaderboard", label: "Leaderboard", icon: Trophy },
  { id: "settings", label: "Settings", icon: Settings },
];

function cn(...classes: (string | boolean | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

export default function Sidebar() {
  const [active, setActive] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);

  return (
    <>
      <motion.aside
        animate={{ width: collapsed ? 68 : 220 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="hidden lg:flex flex-col h-full bg-[#0a0f1a] border-r border-[#1e2a3d] relative shrink-0 overflow-hidden"
      >
        <div className="flex items-center gap-2.5 px-4 h-[60px] border-b border-[#1e2a3d] shrink-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-600 flex items-center justify-center shrink-0 shadow-lg shadow-violet-500/20">
            <Zap size={15} className="text-white" fill="white" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.15 }}
                className="text-white font-bold text-base whitespace-nowrap"
                style={{ fontFamily: "Syne, sans-serif" }}
              >
                LearnNext
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActive(item.id)}
                className={cn(
                  "relative w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors duration-150",
                  isActive ? "text-white" : "text-slate-500 hover:text-slate-300"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-xl bg-[#141b28] border border-[#1e2a3d]"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <Icon size={17} className={cn("relative z-10 shrink-0 transition-colors", isActive ? "text-violet-400" : "")} />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.12 }}
                      className="relative z-10 whitespace-nowrap text-[13px]"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            );
          })}
        </nav>

        <div className="px-3 pb-4 border-t border-[#1e2a3d] pt-3 shrink-0">
          <div className={cn("flex items-center gap-2.5", collapsed && "justify-center")}>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-rose-500 flex items-center justify-center shrink-0 text-white">
              <User size={14} />
            </div>
            <AnimatePresence>
              {!collapsed && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-w-0">
                  <p className="text-[13px] font-semibold text-white truncate">Alex Rivera</p>
                  <p className="text-[11px] text-violet-400">Pro Plan</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute top-[18px] -right-3 w-6 h-6 rounded-full bg-[#141b28] border border-[#1e2a3d] flex items-center justify-center text-slate-500 hover:text-white z-20 transition-colors"
        >
          <motion.div animate={{ rotate: collapsed ? 180 : 0 }} transition={{ duration: 0.2 }}>
            <ChevronLeft size={11} />
          </motion.div>
        </button>
      </motion.aside>

      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around bg-[#0a0f1a]/95 backdrop-blur-xl border-t border-[#1e2a3d] py-2 px-2">
        {NAV_ITEMS.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button key={item.id} onClick={() => setActive(item.id)} className="relative flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl">
              {isActive && (
                <motion.div layoutId="mob-nav" className="absolute inset-0 rounded-xl bg-[#141b28]" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
              )}
              <Icon size={19} className={cn("relative z-10", isActive ? "text-violet-400" : "text-slate-600")} />
              <span className={cn("text-[10px] relative z-10", isActive ? "text-white" : "text-slate-600")}>
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}