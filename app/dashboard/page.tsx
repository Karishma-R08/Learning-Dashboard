import { Suspense } from "react";
import { createServerSupabaseClient } from "../lib/supabase";
import type { Course } from "../types";
import BentoGrid from "@/components/dashboard/BentoGrid";
import DashboardLoading from "./loading";

const FALLBACK_COURSES: Course[] = [
  { id: "1", title: "Advanced React Patterns", progress: 75, icon_name: "Layers", created_at: new Date().toISOString() },
  { id: "2", title: "TypeScript Mastery", progress: 42, icon_name: "Code2", created_at: new Date().toISOString() },
  { id: "3", title: "System Design Fundamentals", progress: 88, icon_name: "Network", created_at: new Date().toISOString() },
  { id: "4", title: "GraphQL & APIs", progress: 21, icon_name: "Braces", created_at: new Date().toISOString() },
];

async function fetchCourses(): Promise<{ courses: Course[]; error?: string }> {
  try {
    const supabase = createServerSupabaseClient();
    const { data, error } = await supabase
      .from("courses")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) throw error;
    return { courses: (data as Course[]) ?? FALLBACK_COURSES };
  } catch (err) {
    console.warn("Supabase fetch failed, using fallback data:", err);
    return {
      courses: FALLBACK_COURSES,
      error: "Could not connect to the database. Showing demo data.",
    };
  }
}

export default async function DashboardPage() {
  const { courses, error } = await fetchCourses();
  return (
    <Suspense fallback={<DashboardLoading />}>
      <BentoGrid courses={courses} dbError={error} />
    </Suspense>
  );
}