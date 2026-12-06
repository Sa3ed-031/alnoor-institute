import Logo from "./Logo";
import NavLink from "./NavLink";
import { navLinks } from "@/lib/constants";
import Container from "@/components/ui/Container";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="py-3 text-sm border-t border-zinc-200 bg-white">
      {/* mobile: stacked and centered → md: one row */}
      <Container className="md:flex-row md:justify-between flex flex-col items-center gap-4">
        <div className="md:w-auto sm:flex-row w-full flex flex-col items-center justify-between gap-4">
          <Logo />
          {/* two <nav>s on the page → label each one */}
          <nav aria-label="Footer" className="flex items-center gap-4">
            {navLinks.map((link) => (
              <NavLink key={link.href} href={link.href} label={link.label} />
            ))}
          </nav>
        </div>
        <p className="text-zinc-500">
          &copy; {year} Al-Noor Institute. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
