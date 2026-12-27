import Link from "next/link";
import { studio } from "@/content/studio";
import { mainNav } from "@/lib/navigation";
import { Logo } from "@/components/ui/Logo";

const footerNav = [...mainNav, { href: "/contact", label: "Contact" }];
const legalNav = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export function Footer() {
  return (
    <footer data-field="ink">
      <div className="wrap columns-brand gap-y-12 pt-16 pb-10 lg:pt-20">
        <div className="col-span-4 lg:col-span-5">
          <Logo className="w-64" />
          <p className="mt-6 font-bold">{studio.tagline}</p>
        </div>

        <nav aria-label="Footer" className="col-span-4 lg:col-span-4">
          <ul className="grid max-w-xs grid-cols-2 gap-x-6">
            {footerNav.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="inline-flex min-h-11 items-center hover:text-lilac hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-4 lg:col-span-3">
          <a href={`mailto:${studio.email}`} className="text-link inline-block py-2 break-all">
            {studio.email}
          </a>
          {studio.socials.length > 0 && (
            <ul className="mt-2 flex flex-wrap gap-x-6">
              {studio.socials.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} className="inline-flex min-h-11 items-center hover:text-lilac hover:underline">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="col-span-4 flex flex-wrap items-center justify-between gap-x-8 type-caption lg:col-span-12">
          <p>
            © {new Date().getFullYear()} {studio.name}
          </p>
          <ul className="flex gap-6">
            {legalNav.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="inline-flex min-h-11 items-center hover:text-lilac hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
