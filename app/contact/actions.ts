"use server";

import { headers } from "next/headers";
import {
  contactSchema,
  type ContactField,
  type ContactState,
  type ContactValues,
} from "@/lib/contact-schema";
import { sendEnquiry } from "@/lib/mail";
import { isRateLimited } from "@/lib/rate-limit";

const MAX_ECHO = 10_000;

function readValues(formData: FormData): ContactValues {
  const read = (field: ContactField) => {
    const value = formData.get(field);
    return typeof value === "string" ? value.slice(0, MAX_ECHO) : "";
  };
  return {
    name: read("name"),
    email: read("email"),
    type: read("type"),
    budget: read("budget"),
    message: read("message"),
  };
}

async function visitorAddress() {
  const list = await headers();
  return list.get("x-forwarded-for")?.split(",")[0]?.trim() || list.get("x-real-ip") || "unknown";
}

export async function sendContactMessage(_previous: ContactState, formData: FormData): Promise<ContactState> {
  const values = readValues(formData);
  const parsed = contactSchema.safeParse(values);

  if (!parsed.success) {
    const errors: ContactState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as ContactField;
      errors[field] ??= issue.message;
    }
    return { status: "invalid", values, errors };
  }

  // Honeypot: people never see this field. It reports a failure rather than a
  // false success, in case a browser filled it in for a real person.
  if (formData.get("website")) return { status: "failed", values, errors: {} };

  if (await isRateLimited(await visitorAddress())) return { status: "limited", values, errors: {} };

  try {
    await sendEnquiry(parsed.data);
  } catch (error) {
    console.error("Contact message was not sent.", error instanceof Error ? error.message : error);
    return { status: "failed", values, errors: {} };
  }
  return { status: "sent", values, errors: {} };
}
