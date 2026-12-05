import { notFound } from "next/navigation";
import { getCourseBySlug } from "@/lib/data";

export default async function CoursePage({
  params,
}: PageProps<"/courses/[slug]">) {
  const { slug } = await params;
  const course = getCourseBySlug(slug); // Course | undefined

  if (!course) notFound(); // internally throws a special error that Next catches;

  // TypeScript reasons: "if course were undefined, we'd never reach here"
  return <h1>{course.title}</h1>; // ✅ course is Course
}
