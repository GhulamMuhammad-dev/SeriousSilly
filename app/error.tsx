"use client";

import { useEffect } from "react";
import { studio } from "@/content/studio";

/** The voice guide asks for no jokes here: impact, next step, done. */
export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="wrap section-y">
      <h1 className="type-display">This page didn’t load</h1>
      <p className="mt-6 max-w-[48ch]">
        Something broke on our side. Try again. If it keeps happening, email us at{" "}
        <a href={`mailto:${studio.email}`} className="break-all text-link">
          {studio.email}
        </a>
        .
      </p>
      <button type="button" onClick={() => retry()} className="mt-8 button">
        Try again
      </button>
    </section>
  );
}
