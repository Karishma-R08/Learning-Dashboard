"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import * as LucideIcons from "lucide-react";

interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
  created_at: string;
}

interface CourseCardProps {
  course: Course;
}

function DynamicIcon({ name, size = 22 }: { name: string; size?: number }) {
  const IconComponent = (LucideIcons as any)[name];
  if (!IconComponent) return <LucideIcons.BookOpen size={size} />;
  return <IconComponent size={size} />;
}

const STYLES = [
  { bg: "bg-[#0d2137]", iconBg: "bg-cyan-500/20 text-cyan-400", bar: "#00d4ff", glow: "rgba(0,212,255,0.15)" },
  { bg: "bg-[#130d24]", iconBg: "bg-violet-500/20 text-violet-400", bar: "#7c3aed", glow: "rgba(124,58,237,0.15)" },
  { bg: "bg-[#0d1f18]", iconBg: "bg-emerald-500/20 text-emerald-400", bar: "#10b981", glow: "rgba(16,185,129,0.15)" },
  { bg: "bg-[#241a0a]", iconBg: "bg-amber-500/20 text-amber-400", bar: "#f59e0b", glow: "rgba(245,158,11,0.15)" },
];

const LESSONS = [
  { done: 12, total: 16 },
  { done: 9, total: 15 },
  { done: 6, total: 15 },
  { done: 18, total: 20 },
];

export default function CourseCard({ course }: CourseCardProps) {
  const [displayProgress, setDisplayProgress] = useState(0);
  const idx = String(course.id).charCodeAt(0) % STYLES.length;
  const style = STYLES[idx] ?? STYLES[0];
  const lesson = LESSONS[idx] ?? LESSONS[0];

  useEffect(() => {
    const t = setTimeout(() => setDisplayProgress(course.progress), 400);
    return () => clearTimeout(t);
  }, [course.progress]);

  return (
    <motion.article
      whileHover={{ scale: 1.03, y: -3 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`relative overflow-hidden rounded-2xl border border-[#1e2a3d] p-4 cursor-pointer h-full flex flex-col gap-3 ${style.bg}`}
      style={{ boxShadow: `0 4px 24px ${style.glow}` }}
    >
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${style.iconBg}`}>
        <DynamicIcon name={course.icon_name} size={22} />
      </div>

      <h3 className="text-sm font-semibold text-white leading-snug flex-1" style={{ fontFamily: "Syne, sans-serif" }}>
        {course.title}
      </h3>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xl font-bold text-white" style={{ fontFamily: "Syne, sans-serif" }}>
            {course.progress}%
          </span>
        </div>
        <div className="h-1 rounded-full bg-[#1e2a3d] overflow-hidden mb-2">
          <motion.div
            className="h-full rounded-full"
            style={{ background: style.bar }}
            initial={{ width: "0%" }}
            animate={{ width: `${displayProgress}%` }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          />
        </div>
        <p className="text-xs text-slate-500">{lesson.done} / {lesson.total} lessons</p>
      </div>
    </motion.article>
  );
}