import Link from "next/link";
import type { Course } from "@/lib/types";
import { categoryLabels } from "@/lib/constants";

// props type: the card receives one course
type CourseCardProps = {
  course: Course;
};

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <article>
      {/* image: <img> for now (day 6 → next/image), with a meaningful alt */}
      <img src={course.image} alt={course.title} />

      {/* badges: category label + level */}
      <div>
        <span>{categoryLabels[course.category]}</span>
        <span>{course.level}</span>
      </div>

      {/* title + description */}
      <h2>{course.title}</h2>
      <p>{course.description}</p>

      {/* duration ("8 weeks") + price ("$199") */}
      <div>
        <span>{course.durationWeeks} weeks</span>
        <span>${course.price}</span>
      </div>

      {/* link to the course page */}
      <Link
        href={`/courses/${course.slug}`}
        aria-label={`Go to details for ${course.title}`}
      >
        Go to details
      </Link>
    </article>
  );
}
