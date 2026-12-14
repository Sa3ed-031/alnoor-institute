import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Clock } from "lucide-react";
import type { Metadata } from "next";

import { categoryLabels } from "@/lib/constants";
import Container from "@/components/ui/Container";
import { courses, getCourseBySlug } from "@/lib/data";

export async function generateMetadata({
  params,
}: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) return { title: "Course Not Found" };
  return {
    title: course.title,
    description: course.description,
    openGraph: {
      title: course.title,
      description: course.description,
      images: [course.image],
    },
  };
}

// runs at build time: tell Next which slugs to pre-render
export async function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export default async function CoursePage({
  params,
}: PageProps<"/courses/[slug]">) {
  const { slug } = await params;
  const course = getCourseBySlug(slug); // Course | undefined

  if (!course) notFound(); // returns never → course is Course below

  return (
    <section className="py-8">
      <Container className="flex flex-col gap-4">
        <Link
          href="/courses"
          className="text-sm font-medium flex self-start items-center gap-2 transition-colors hover:text-blue-600 text-zinc-600"
        >
          <ArrowLeft className="w-4 h-4" />
          All courses
        </Link>

        {/* stacked on mobile → side by side from lg */}
        <div className="md:grid-cols-2 md:gap-12 grid grid-cols-1 items-center gap-8">
          <Image
            src={course.image}
            alt={course.title}
            width={1600}
            height={900}
            loading="eager"
            // ≥1152px: Container is capped → image stays ~520px
            // 768–1152px: two columns → about half the screen
            // <768px: one column → full width
            // 1152 (max-w-6xl) − 64 (lg:px-8 × 2) = 1088  ← content width
            // 1088 − 48 (md:gap-12)               = 1040
            // 1040 ÷ 2                            = 520   ← image width
            sizes="(min-width: 1152px) 520px, (min-width: 768px) 50vw, 100vw"
            className="w-full aspect-video object-cover rounded-2xl"
          />

          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-2">
              <span className="px-2.5 py-1 text-xs font-medium rounded-full text-blue-700 bg-blue-50">
                {categoryLabels[course.category]}
              </span>
              <span className="px-2.5 py-1 text-xs font-medium capitalize rounded-full text-zinc-700 bg-zinc-200">
                {course.level}
              </span>
            </div>

            <h1 className="sm:text-4xl text-3xl font-bold tracking-tight text-zinc-900">
              {course.title}
            </h1>
            <p className="text-lg leading-relaxed text-zinc-600">
              {course.description}
            </p>

            <div className="flex items-center gap-6">
              <span className="text-2xl font-bold text-zinc-900">
                ${course.price.toFixed(2)}
              </span>
              <span className="flex items-center gap-1.5 text-zinc-500">
                <Clock className="w-4 h-4" />
                {course.durationWeeks} weeks
              </span>
            </div>

            {/* real enrollment comes in week 4 → /contact for now (no dead link) */}
            <Link
              href="/contact"
              className="sm:w-auto sm:self-start w-full px-6 py-3 font-medium flex items-center justify-center rounded-xl transition-colors hover:bg-blue-700 text-white bg-blue-600"
            >
              Enroll now
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
