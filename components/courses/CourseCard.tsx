import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { Course } from "@/lib/types";
import { categoryLabels } from "@/lib/constants";
import Image from "next/image";

type CourseCardProps = {
  course: Course;
  isAboveFold?: boolean;
};

export default function CourseCard({ course, isAboveFold }: CourseCardProps) {
  return (
    // h-full: every card in a row gets the same height
    <article className="h-full flex flex-col overflow-hidden border rounded-2xl transition-shadow hover:shadow-lg border-zinc-200 bg-white">
      <Image
        src={course.image}
        alt={course.title}
        width={1600}
        height={900}
        loading={isAboveFold ? "eager" : "lazy"}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="w-full aspect-video object-cover"
      />

      <div className="p-5 flex flex-col flex-1 gap-3">
        <div className="flex flex-wrap gap-2">
          <span className="px-2.5 py-1 text-xs font-medium rounded-full text-blue-700 bg-blue-50">
            {categoryLabels[course.category]}
          </span>
          <span className="px-2.5 py-1 text-xs font-medium capitalize rounded-full text-zinc-700 bg-zinc-100">
            {course.level}
          </span>
        </div>

        <h2 className="text-lg font-semibold text-zinc-900">{course.title}</h2>
        {/* flex-1 pushes the meta row and button to the bottom (no margin needed) */}
        <p className="text-sm leading-relaxed flex-1 text-zinc-600">
          {course.description}
        </p>

        <div className="text-sm flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-zinc-500">
            <Clock className="w-4 h-4" />
            {course.durationWeeks} weeks
          </span>
          <span className="text-lg font-bold text-zinc-900">
            ${course.price.toFixed(2)}
          </span>
        </div>

        <Link
          href={`/courses/${course.slug}`}
          aria-label={`Go to details for ${course.title}`}
          className="w-full text-sm font-medium py-2.5 flex items-center justify-center gap-2 rounded-xl transition-colors hover:bg-blue-700 text-white bg-blue-600"
        >
          Go to details
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </article>
  );
}
