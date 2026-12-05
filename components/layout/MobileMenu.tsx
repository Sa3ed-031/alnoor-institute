"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

import NavLink from "./NavLink";
import { navLinks } from "@/lib/constants";
import Container from "@/components/ui/Container";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden flex">
      <button
        className="p-2"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
      >
        {isOpen ? <X /> : <Menu />}
      </button>

      {isOpen && (
        <div
          className="absolute top-full left-0 w-full z-50 py-3 border-y border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
          onClick={() => setIsOpen(false)}
        >
          <Container className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <NavLink key={link.href} href={link.href} label={link.label} />
            ))}
          </Container>
        </div>
      )}
    </div>
  );
}
