"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLinkProps = {
  href: string;
  label: string;
};

export default function NavLink({ href, label }: NavLinkProps) {
  const pathname = usePathname();
  const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <Link
      href={href}
      className={`transition-colors duration-300 ${isActive ? "hover:text-blue-600 text-blue-600/80" : "hover:text-zinc-950 dark:hover:text-white"}`}
      aria-current={isActive ? "page" : undefined}
    >
      {label}
    </Link>
  );
}
