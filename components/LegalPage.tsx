type LegalSection = { heading: string; body: string[] };

export function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: LegalSection[] }) {
  return (
    <div className="wrap pt-12 pb-20 lg:pt-20 lg:pb-32">
      <p className="mb-10 max-w-[62ch] bg-tangerine p-5 text-ink">
        <strong>Draft for legal review.</strong> This text is a starting point. It has not been
        checked by a lawyer and should be reviewed before launch.
      </p>
      <h1 className="type-display">{title}</h1>
      <p className="mt-6 max-w-[62ch]">{intro}</p>
      {sections.map(({ heading, body }) => (
        <section key={heading} className="mt-10">
          <h2 className="type-h2">{heading}</h2>
          <div className="mt-3 max-w-[62ch] space-y-3">
            {body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
