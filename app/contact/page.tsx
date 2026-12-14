import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Al-Noor Institute to ask about courses, enrollment or to book a free session.",
};

export default function Contact() {
  return (
    <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black">
      Contact Us
    </h1>
  );
}
