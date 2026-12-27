import Link from "next/link";
import { mainNav } from "@/lib/navigation";
import { Logo, Wordmark } from "@/components/ui/Logo";
import { MobileMenu } from "./MobileMenu";
import { NavLink } from "./NavLink";

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-vanilla">
      <div className="wrap flex h-18 items-center justify-between gap-6 lg:h-24">
        <Link href="/" className="block py-2">
          <span className="sr-only">serioussilly, home</span>
          <Wordmark className="w-36 lg:hidden" />
          <Logo className="hidden w-64 lg:block" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {mainNav.map(({ href, label }) => (
              <li key={href}>
                <NavLink href={href}>{label}</NavLink>
              </li>
            ))}
            <li>
              <Link href="/contact" className="button">
                Start a project
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-4 lg:hidden">
          <NavLink href="/contact">Contact</NavLink>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
