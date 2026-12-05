import Link from "next/link";
import type { Course } from "@/lib/types";
import { categoryLabels } from "@/lib/constants";

type CourseCardProps = {
  course: Course;
};

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <article>
      <img src={course.image} alt={course.title} />

      <div>
        <span>{categoryLabels[course.category]}</span>
        <span>{course.level}</span>
      </div>

      <h2>{course.title}</h2>
      <p>{course.description}</p>

      <div>
        <span>{course.durationWeeks} weeks</span>
        <span>${course.price}</span>
      </div>

      <Link
        href={`/courses/${course.slug}`}
        aria-label={`Go to details for ${course.title}`}
      >
        Go to details
      </Link>
    </article>
  );
}
