import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { stats } from "@/lib/constants";
import Container from "@/components/ui/Container";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="min-h-[min(calc(100svh-var(--navbar-height)),56rem)] py-6 flex items-center relative overflow-hidden">
      {/* background layers belong to the section, not the content */}
      <Image
        src="/images/hero.png"
        alt=""
        fill
        loading="eager"
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-blue-950/30" />

      {/* relative: paints the content above the absolute background */}
      <Container className="lg:gap-10 sm:gap-8 flex flex-col items-center gap-4 relative text-center">
        <h1 className="md:text-6xl sm:text-5xl text-3xl font-bold leading-tight text-white">
          Learn Skills That
          <span className="block text-blue-400">Shape Your Future</span>
        </h1>

        <p className="sm:text-xl max-w-2xl text-lg text-gray-300">
          Join certified courses in languages, programming and professional
          skills, taught by expert trainers who help you learn with confidence
          and put your knowledge to work.
        </p>

        {/* column on mobile: children stretch to full width by default */}
        <div className="sm:w-auto sm:flex-row sm:gap-4 w-full flex flex-col gap-3 justify-center">
          <Link
            href="/courses"
            className="sm:px-8 sm:py-4 px-6 py-3 font-semibold flex items-center justify-center gap-2 transition-opacity rounded-xl group hover:opacity-90 text-white bg-blue-600"
          >
            Explore Courses
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/contact"
            className="sm:px-8 sm:py-4 px-6 py-3 font-semibold transition-colors border rounded-xl backdrop-blur-sm hover:bg-white/20 border-white/20 text-white bg-white/10"
          >
            Book a Free Session
          </Link>
        </div>

        <div className="md:grid-cols-4 sm:gap-4 w-full grid grid-cols-2 gap-3">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="sm:p-4 p-3 flex flex-col gap-1 rounded-xl backdrop-blur-sm bg-white/5"
            >
              <div className="sm:text-2xl text-xl font-bold text-white">
                {stat.num}
              </div>
              <div className="sm:text-sm text-xs text-gray-300">
                {stat.title}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
