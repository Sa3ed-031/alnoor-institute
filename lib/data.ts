import type { Course } from "./types";

export const courses: Course[] = [
  {
    id: "c-01",
    slug: "general-english",
    category: "language",
    level: "beginner",
    image: "/images/education.png",
    title: "General English",
    description:
      "Build a solid foundation in speaking, listening, reading and writing for everyday situations.",
    price: 99,
    durationWeeks: 8,
  },
  {
    id: "c-02",
    slug: "french-for-beginners",
    category: "language",
    level: "beginner",
    image: "/images/education.png",
    title: "French for Beginners",
    description:
      "Learn essential French vocabulary and grammar to hold simple conversations with confidence.",
    price: 119,
    durationWeeks: 10,
  },
  {
    id: "c-03",
    slug: "german-b1",
    category: "language",
    level: "intermediate",
    image: "/images/education.png",
    title: "German B1",
    description:
      "Strengthen your German for work and study, with focus on real-life communication.",
    price: 149,
    durationWeeks: 12,
  },
  {
    id: "c-04",
    slug: "web-development",
    category: "programming",
    level: "beginner",
    image: "/images/services.png",
    title: "Web Development",
    description:
      "Create responsive websites with HTML, CSS and JavaScript, from your first page to a live project.",
    price: 199,
    durationWeeks: 12,
  },
  {
    id: "c-05",
    slug: "python-programming",
    category: "programming",
    level: "intermediate",
    image: "/images/services.png",
    title: "Python Programming",
    description:
      "Write clean Python code to automate tasks, work with data and solve real problems.",
    price: 179,
    durationWeeks: 10,
  },
  {
    id: "c-06",
    slug: "database-design",
    category: "programming",
    level: "advanced",
    image: "/images/services.png",
    title: "Database Design",
    description:
      "Design relational databases, write efficient SQL queries and model real-world data.",
    price: 229,
    durationWeeks: 8,
  },
  {
    id: "c-07",
    slug: "communication-skills",
    category: "professional",
    level: "beginner",
    image: "/images/pricing.png",
    title: "Communication Skills",
    description:
      "Speak clearly, listen actively and present your ideas with confidence at work.",
    price: 89,
    durationWeeks: 4,
  },
  {
    id: "c-08",
    slug: "project-management",
    category: "professional",
    level: "advanced",
    image: "/images/pricing.png",
    title: "Project Management",
    description:
      "Plan, run and deliver projects on time using proven tools and agile practices.",
    price: 249,
    durationWeeks: 8,
  },
  {
    id: "c-09",
    slug: "office-tools",
    category: "professional",
    level: "intermediate",
    image: "/images/pricing.png",
    title: "Office Tools",
    description:
      "Master Word, Excel and PowerPoint to work faster and produce professional documents.",
    price: 99,
    durationWeeks: 6,
  },
];

export function getCourseBySlug(slug: string): Course | undefined {
  return courses.find((course) => course.slug === slug);
}
