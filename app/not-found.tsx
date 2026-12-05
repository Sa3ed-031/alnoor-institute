import Link from "next/link";
import Container from "@/components/ui/Container";

export default function PageNotFound() {
  return (
    <section className="py-8">
      <Container className="flex flex-col gap-4">
        <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
          Page Not Found
        </h1>
        <p>
          The page you are looking for does not exist. Please check the URL or{" "}
          <Link href="/" className="font-bold hover:underline">
            return to the home page.
          </Link>
        </p>
      </Container>
    </section>
  );
}
