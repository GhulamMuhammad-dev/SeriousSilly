import Link from "next/link";
import { Icon, type IconName } from "./Icon";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  icon?: IconName | null;
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  icon = "next",
  className = "",
}: ButtonLinkProps) {
  const classes = `button ${variant === "secondary" ? "button-secondary" : ""} ${className}`;
  const content = (
    <>
      {children}
      {icon && <Icon name={icon} />}
    </>
  );

  if (/^(https?:|mailto:)/.test(href)) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
