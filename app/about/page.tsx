import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Al-Noor Training Institute, our mission and the experienced trainers behind our practical courses since 2012.",
};

export default function About() {
  return (
    <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black">
      About Us
    </h1>
  );
}
