"use client";

import { motion } from "framer-motion";
import HeroTile from "./HeroTile";
import CourseCard from "./CourseCard";
import ActivityTile from "./ActivityTile";
import AssignmentsTile from "./AssignmentsTile";
import AchievementsTile from "./AchievementsTile";
import QuoteTile from "./QuoteTile";
import { AlertTriangle } from "lucide-react";

interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
  created_at: string;
}

interface BentoGridProps {
  courses: Course[];
  dbError?: string;
}

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

const tileVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 280, damping: 24 } },
};

export default function BentoGrid({ courses, dbError }: BentoGridProps) {
  return (
    <div className="h-full overflow-y-auto p-6 pb-24 lg:pb-6">
      {dbError && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 flex items-center gap-2 text-xs text-amber-400 bg-amber-400/10 border border-amber-400/20 rounded-xl px-4 py-2.5"
        >
          <AlertTriangle size={13} className="shrink-0" />
          {dbError}
        </motion.div>
      )}

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-5 h-full"
      >
        {/* LEFT COLUMN */}
        <div className="flex flex-col gap-5 min-w-0">
          <motion.div variants={tileVariants}>
            <HeroTile />
          </motion.div>

          <motion.div variants={tileVariants}>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-white" style={{ fontFamily: "Syne, sans-serif" }}>
                Your Courses
              </h2>
              <button className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors">
                View all →
              </button>
            </div>
            <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
              {courses.map((course, i) => (
                <motion.div key={course.id} variants={tileVariants} custom={i}>
                  <CourseCard course={course} />
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div variants={tileVariants}>
            <QuoteTile />
          </motion.div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="flex flex-col gap-5">
          <motion.div variants={tileVariants}>
            <ActivityTile />
          </motion.div>
          <motion.div variants={tileVariants}>
            <AssignmentsTile />
          </motion.div>
          <motion.div variants={tileVariants}>
            <AchievementsTile />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}