"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/lib/types";

export default function NavLink({ href, label }: NavItem) {
  const pathname = usePathname();
  const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
  console.log("NavLink rendered", { href, label, pathname, isActive });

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
