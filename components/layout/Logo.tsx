import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      className="text-lg font-bold text-zinc-900 transition-colors hover:text-blue-600"
    >
      Al<span className="text-blue-600/80">-Noor</span>
    </Link>
  );
}
