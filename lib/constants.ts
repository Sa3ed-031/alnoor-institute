import { Award, GraduationCap, Hammer, Users } from "lucide-react";

import type { CourseCategory, NavItem, Reason, Stat } from "./types";

export const navLinks: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/courses", label: "Courses" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export const stats: Stat[] = [
  {
    num: "3,000+",
    title: "Students",
  },
  {
    num: "40+",
    title: "Trainers",
  },
  {
    num: "60+",
    title: "Courses",
  },
  {
    num: "95%",
    title: "Success Rate",
  },
];

export const reasons: Reason[] = [
  {
    icon: GraduationCap,
    title: "Expert Trainers",
    description:
      "Learn from certified trainers with years of teaching and industry experience in their fields.",
  },
  {
    icon: Award,
    title: "Accredited Certificates",
    description:
      "Receive accredited certificates that strengthen your CV and are trusted by employers.",
  },
  {
    icon: Users,
    title: "Small Classes",
    description:
      "With a maximum of 12 students per class, every learner gets personal attention and support.",
  },
  {
    icon: Hammer,
    title: "Hands-On Projects",
    description:
      "Apply what you learn through real projects and exercises that build practical, job-ready skills.",
  },
];

export const categoryLabels: Record<CourseCategory, string> = {
  language: "Languages",
  programming: "Programming",
  professional: "Professional Skills",
};
