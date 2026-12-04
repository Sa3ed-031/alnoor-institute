import type { LucideIcon } from "lucide-react";

export type NavItem = { href: string; label: string };

export type Reason = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type Stat = {
  num: string;
  title: string;
};

export type CourseCategory = "language" | "programming" | "professional";

export type CourseLevel = "beginner" | "intermediate" | "advanced";

export type Course = {
  id: string;
  slug: string;
  category: CourseCategory;
  level: CourseLevel;
  image: string;
  title: string;
  description: string;
  price: number;
  durationWeeks: number;
};
