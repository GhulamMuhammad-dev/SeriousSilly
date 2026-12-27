export function PageHeader({
  title,
  intro,
  children,
}: {
  title: React.ReactNode;
  intro?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="wrap pt-12 pb-10 lg:pt-20 lg:pb-14">
      <h1 className="type-display max-w-[14ch]">{title}</h1>
      {intro && <p className="mt-6 max-w-[52ch] text-body">{intro}</p>}
      {children}
    </header>
  );
}
