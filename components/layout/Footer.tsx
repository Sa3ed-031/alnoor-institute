import Logo from "./Logo";
import NavLink from "./NavLink";
import { navLinks } from "@/lib/constants";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="px-4 py-3 text-sm flex max-md:flex-col items-center justify-between gap-4 border-t border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900">
      <div className="max-md:w-full max-sm:flex-col flex items-center justify-between gap-4">
        <Logo />
        <div className="flex items-center gap-4">
          {navLinks.map((link) => (
            <NavLink key={link.href} href={link.href} label={link.label} />
          ))}
        </div>
      </div>
      <p>&copy; {year} Al-Noor Institute. All rights reserved.</p>
    </footer>
  );
}
