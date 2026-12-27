"use client";

import Link, { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";

/**
 * One ball marks where you are, and bounces while the next page loads. Pages
 * have no loading.tsx on purpose: it would hide their content without JavaScript.
 */
function Marker() {
  const { pending } = useLinkStatus();
  return (
    <span
      aria-hidden="true"
      className={`absolute -bottom-0.5 left-1/2 -ml-[5px] size-2.5 rounded-full bg-tangerine ${
        pending
          ? "hop hop-loop"
          : "scale-0 transition-transform duration-300 ease-settle group-hover:scale-100 group-aria-[current=page]:scale-100"
      }`}
    />
  );
}

export function NavLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const pathname = usePathname();
  const isCurrent = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      prefetch
      aria-current={isCurrent ? "page" : undefined}
      className={`group relative inline-flex min-h-11 items-center font-bold ${className}`}
    >
      {children}
      <Marker />
    </Link>
  );
}
