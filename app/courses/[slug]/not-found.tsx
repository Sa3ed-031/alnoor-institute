import Link from "next/link";
import Container from "@/components/ui/Container";

export default function CourseNotFound() {
  return (
    <section className="py-8">
      <Container className="flex flex-col gap-4">
        <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black">
          Course Not Found
        </h1>
        <p className="text-zinc-600">
          The course you are looking for does not exist. Please check the URL or{" "}
          <Link href="/courses" className="font-bold hover:underline">
            return to the courses page.
          </Link>
        </p>
      </Container>
    </section>
  );
}
