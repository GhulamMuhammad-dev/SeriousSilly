/** Visible marker for placeholder content. Disappears with `sample: true`. */
export function SampleTag({ children = "Sample" }: { children?: React.ReactNode }) {
  return (
    <span className="type-technical inline-block border-2 border-current px-2 py-0.5">
      {children}
    </span>
  );
}
