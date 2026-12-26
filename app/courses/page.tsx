import type { Metadata } from "next";
import { courses } from "@/lib/data";
import Container from "@/components/ui/Container";
import CourseCard from "@/components/courses/CourseCard";

export const metadata: Metadata = {
  title: "Courses",
  description:
    "Browse language, programming and professional skills courses at Al-Noor Institute, with levels from beginner to advanced.",
};

export default async function CoursesPage() {
  return (
    <section className="py-8">
      <Container className="sm:gap-10 flex flex-col gap-8">
        <div className="max-w-2xl flex flex-col gap-2">
          <h1 className="sm:text-4xl text-3xl font-bold tracking-tight text-zinc-900">
            Courses
          </h1>
          <p className="sm:text-lg text-base text-zinc-600">
            Explore our range of courses and find the perfect fit for your
            learning journey.
          </p>
        </div>

        <ul className="lg:grid-cols-3 sm:grid-cols-2 sm:gap-6 grid grid-cols-1 gap-4">
          {courses.map((course, index) => (
            <li key={course.id}>
              <CourseCard course={course} isAboveFold={index < 3} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
