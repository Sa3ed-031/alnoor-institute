import { courses } from "@/lib/data";
import Container from "@/components/ui/Container";
import CourseCard from "@/components/courses/CourseCard";

export default function CoursesPage() {
  return (
    <section className="py-8">
      <Container className="flex flex-col gap-4">
        <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
          Courses
        </h1>
        <p>
          Explore our range of courses and find the perfect fit for your
          learning journey.
        </p>

        <ul className="lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid gap-4">
          {courses.map((course) => (
            <li key={course.id}>
              <CourseCard course={course} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
