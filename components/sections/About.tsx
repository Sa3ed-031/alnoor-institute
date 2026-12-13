import Link from "next/link";
import Container from "@/components/ui/Container";
import Image from "next/image";

export default function About() {
  return (
    <section className="lg:py-20 md:py-16 py-12 bg-white">
      <Container className="lg:grid-cols-2 lg:gap-12 grid grid-cols-1 items-center gap-8">
        {/* image column */}
        <div className="lg:justify-end flex justify-center">
          <div className="lg:max-w-sm md:max-w-md sm:max-w-sm w-full max-w-xs relative">
            <div
              className="lg:w-32 lg:h-56 lg:-left-16 md:w-20 md:h-48 md:block w-16 h-40 hidden absolute -left-10 top-1/2 -translate-y-1/2 bg-blue-600"
              aria-hidden="true" // decorative only
            />

            <Image
              width={1040}
              height={1249}
              src="/images/about.png"
              alt=""
              sizes="448px"
              className="w-full relative object-cover shadow-lg"
            />
          </div>
        </div>

        <div className="lg:items-start lg:text-left sm:gap-4 flex flex-col items-center gap-2 text-center">
          <div className="flex flex-col gap-1">
            <p className="sm:text-base text-sm text-gray-500">About Us</p>

            <h2 className="lg:text-5xl sm:text-4xl text-3xl font-bold leading-tight text-[#0A1A44]">
              Teaching Practical Skills Since 2012
            </h2>
          </div>

          <p className="sm:text-base text-sm leading-relaxed text-gray-600">
            Al-Noor Training Institute has helped learners build real-world
            skills for more than 12 years. Our mission is to make quality
            education accessible to everyone through practical courses in
            languages, programming and professional development, led by
            experienced trainers who care about every student’s progress.
          </p>

          <Link
            href="/about"
            className="sm:text-base sm:px-8 text-sm font-medium px-6 py-2 transition-colors rounded-full hover:bg-blue-700 text-white bg-blue-600"
          >
            Learn More
          </Link>
        </div>
      </Container>
    </section>
  );
}
