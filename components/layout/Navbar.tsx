import Logo from "./Logo";
import NavLink from "./NavLink";
import MobileMenu from "./MobileMenu";
import { navLinks } from "@/lib/constants";

export default function Navbar() {
  return (
    <header className="relative px-4 py-3 border-b border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900">
      <nav className="w-full text-sm font-medium flex items-center justify-between gap-4 text-zinc-700 dark:text-zinc-200">
        <Logo />

        <div className="md:flex hidden items-center gap-4">
          {navLinks.map((link) => (
            <NavLink key={link.href} href={link.href} label={link.label} />
          ))}
        </div>
        <MobileMenu />
      </nav>
    </header>
  );
}
