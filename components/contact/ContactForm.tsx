"use client";

import { startTransition, useActionState, useEffect, useRef } from "react";
import { sendContactMessage } from "@/app/contact/actions";
import { studio } from "@/content/studio";
import {
  budgets,
  enquiryTypes,
  limits,
  type ContactField,
  type ContactState,
  type ContactValues,
} from "@/lib/contact-schema";
import { Icon } from "@/components/ui/Icon";

const FIELD_ORDER: ContactField[] = ["name", "email", "type", "budget", "message"];

export function ContactForm({ initialValues }: { initialValues: ContactValues }) {
  const [state, submit, isPending] = useActionState<ContactState, FormData>(sendContactMessage, {
    status: "idle",
    values: initialValues,
    errors: {},
  });
  const formRef = useRef<HTMLFormElement>(null);
  const noticeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status === "invalid") {
      const firstInvalid = FIELD_ORDER.find((field) => state.errors[field]);
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
    } else if (state.status !== "idle") {
      noticeRef.current?.focus();
    }
  }, [state]);

  if (state.status === "sent") {
    return (
      <div
        ref={noticeRef}
        tabIndex={-1}
        role="status"
        data-field="tangerine"
        className="flex min-h-[28rem] flex-col justify-between gap-12 p-6 outline-none sm:p-10"
      >
        <div>
          <h2 className="type-display">It landed.</h2>
          <p className="mt-5 max-w-[40ch]">
            Your message is in our inbox. We’ll reply to{" "}
            <strong className="break-words">{state.values.email}</strong>.
          </p>
        </div>
        <div aria-hidden="true" className="border-b-8 border-ink">
          <span className="hop ml-[12%] block size-20 rounded-full bg-vanilla" />
        </div>
      </div>
    );
  }

  /** Sending by hand keeps React from clearing the form when the reply arrives. */
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isPending) return;
    const data = new FormData(event.currentTarget);
    startTransition(() => submit(data));
  }

  const { values, errors } = state;
  const describe = (field: ContactField) => ({
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
  });

  return (
    <form ref={formRef} action={submit} onSubmit={handleSubmit} noValidate className="space-y-8">
      {(state.status === "failed" || state.status === "limited") && (
        <div ref={noticeRef} tabIndex={-1} role="alert" className="bg-tangerine p-6 text-ink outline-none">
          <h2 className="type-h2">
            {state.status === "failed" ? "Your message wasn’t sent." : "That’s a lot of messages."}
          </h2>
          <p className="mt-2">
            {state.status === "failed"
              ? "Something went wrong on our side. What you wrote is still here, so you can try again, or email us at "
              : "We limit how many messages one visitor can send in an hour. Try again later, or email us at "}
            <a href={`mailto:${studio.email}`} className="text-link break-all">
              {studio.email}
            </a>
            .
          </p>
        </div>
      )}

      <div className="grid gap-8 sm:grid-cols-2 sm:gap-6">
        <div>
          <label htmlFor="name" className="mb-2 block font-bold">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={limits.name}
            defaultValue={values.name}
            className="input"
            {...describe("name")}
          />
          <FieldError field="name" message={errors.name} />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block font-bold">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={limits.email}
            defaultValue={values.email}
            className="input"
            {...describe("email")}
          />
          <FieldError field="email" message={errors.email} />
        </div>
      </div>

      <fieldset aria-describedby={errors.type ? "type-error" : undefined}>
        <legend className="mb-2 font-bold">What’s it about?</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {Object.entries(enquiryTypes).map(([value, label]) => (
            <label
              key={value}
              className="group flex min-h-13 items-center gap-3 border-2 border-ink px-4 py-2 has-checked:bg-ink has-checked:text-vanilla has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink [&:not(:has(:checked))]:hover:bg-lilac"
            >
              <input
                type="radio"
                name="type"
                value={value}
                required
                defaultChecked={values.type === value}
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                className="size-5 shrink-0 rounded-full border-2 border-current peer-checked:border-tangerine peer-checked:bg-tangerine"
              />
              {label}
            </label>
          ))}
        </div>
        <FieldError field="type" message={errors.type} />
      </fieldset>

      <div>
        <label htmlFor="budget" className="mb-2 block font-bold">
          Budget <span className="font-normal text-graphite">(optional)</span>
        </label>
        <select
          id="budget"
          name="budget"
          defaultValue={values.budget}
          className="input"
          {...describe("budget")}
        >
          <option value="">Choose a range</option>
          {Object.entries(budgets).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <FieldError field="budget" message={errors.budget} />
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block font-bold">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={7}
          maxLength={limits.message}
          defaultValue={values.message}
          className="input block resize-y"
          {...describe("message")}
        />
        <FieldError field="message" message={errors.message} />
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button type="submit" disabled={isPending} className="button w-full sm:w-auto">
        {isPending ? "Sending…" : "Send message"}
        {!isPending && <Icon name="next" />}
      </button>
      <span role="status" className="sr-only">
        {isPending ? "Sending your message" : ""}
      </span>
    </form>
  );
}

function FieldError({ field, message }: { field: ContactField; message?: string }) {
  if (!message) return null;
  return (
    <p id={`${field}-error`} className="mt-2 flex items-start gap-2 font-bold">
      <span
        aria-hidden="true"
        className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-tangerine text-caption leading-none"
      >
        !
      </span>
      {message}
    </p>
  );
}
