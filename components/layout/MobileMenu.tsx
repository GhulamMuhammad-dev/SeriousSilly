"use client";

import Link from "next/link";
import { useRef } from "react";
import { mainNav } from "@/lib/navigation";
import { studio } from "@/content/studio";
import { Icon } from "@/components/ui/Icon";
import { Wordmark } from "@/components/ui/Logo";

export function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-haspopup="dialog"
        className="-mr-2 grid size-12 place-items-center"
      >
        <Icon name="menu" size={32} />
        <span className="sr-only">Open menu</span>
      </button>

      {/* A modal dialog traps focus, closes with Escape and returns focus to the button. */}
      <dialog
        ref={dialogRef}
        aria-label="Menu"
        data-field="ink"
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto"
      >
        <div className="flex min-h-full flex-col">
          <div className="wrap flex h-18 shrink-0 items-center justify-between">
            <Wordmark className="w-36" />
            <button type="button" onClick={close} className="-mr-2 grid size-12 place-items-center">
              <Icon name="close" size={32} />
              <span className="sr-only">Close menu</span>
            </button>
          </div>
          <nav aria-label="Main" className="wrap grow py-6">
            <ul>
              {mainNav.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} onClick={close} className="type-display block py-1 hover:text-lilac">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="wrap flex flex-col items-start gap-5 pb-10">
            <Link href="/contact" onClick={close} className="button w-full">
              Start a project
              <Icon name="next" />
            </Link>
            <a href={`mailto:${studio.email}`} className="text-link">
              {studio.email}
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
