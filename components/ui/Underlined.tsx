/** The kit's brush underline. One per page, on a short display line. */
export function Underlined({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block">
      <svg
        viewBox="0 0 320 36"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-[0.16em] h-[0.22em] w-full"
      >
        <path
          d="M0 25Q130 -8 320 10L303 27Q150 16 0 35Z"
          style={{ fill: "var(--ball)" }}
        />
      </svg>
      <span className="relative">{children}</span>
    </span>
  );
}
