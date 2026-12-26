"use client"; // required — why? (error boundaries need the browser: tryAgain button has onClick which calls reset(), which means interactivity, that should only exist in the browser.)
import { useEffect } from "react";
import Link from "next/link";
import Container from "@/components/ui/Container";

type CourseErrorProps = {
  error: Error & { digest?: string }; // digest: an id Next adds to match server logs
  reset: () => void; // re-renders the segment to try again
};

export default function CourseError({ error, reset }: CourseErrorProps) {
  useEffect(() => {
    // log for developers only, should never show raw messages to users
    console.error(error);
  }, [error]);

  return (
    <section className="py-8">
      <Container className="flex flex-col items-start gap-4">
        <h1 className="sm:text-4xl text-3xl font-bold tracking-tight text-zinc-900">
          Something went wrong
        </h1>
        <p className="text-lg text-zinc-600">
          We couldn&apos;t load this course right now. Please try again.
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => reset()}
            className="px-6 py-3 font-medium rounded-xl transition-colors hover:bg-blue-700 text-white bg-blue-600"
          >
            Try again
          </button>
          <Link
            href="/courses"
            className="px-6 py-3 font-medium border rounded-xl transition-colors hover:bg-zinc-200 border-zinc-300 text-zinc-700"
          >
            All courses
          </Link>
        </div>
      </Container>
    </section>
  );
}
