import { z } from "zod";

export const enquiryTypes = {
  animation: "Animation project",
  story: "Story development",
  cinematic: "Game cinematic",
  other: "Something else",
} as const;

export const budgets = {
  unsure: "Not sure yet",
  small: "Under $5,000",
  medium: "$5,000 to $25,000",
  large: "$25,000 to $100,000",
  xlarge: "Over $100,000",
} as const;

export type EnquiryType = keyof typeof enquiryTypes;
export type Budget = keyof typeof budgets;

export const limits = { name: 80, email: 254, message: 5000 } as const;

export const isEnquiryType = (value: unknown): value is EnquiryType =>
  typeof value === "string" && Object.hasOwn(enquiryTypes, value);

/** Name and email end up in mail headers, so line breaks are refused outright. */
const LINE_BREAK = /[\r\n\u2028\u2029]/;
const singleLine = (label: string) =>
  z.string().refine((value) => !LINE_BREAK.test(value), `${label} can’t contain line breaks.`);

export const contactSchema = z.object({
  name: singleLine("Your name")
    .transform((value) => value.trim())
    .pipe(
      z
        .string()
        .min(1, "Tell us what to call you.")
        .max(limits.name, `Keep your name under ${limits.name} characters.`),
    ),
  email: singleLine("Your email address")
    .transform((value) => value.trim())
    .pipe(
      z
        .string()
        .min(1, "Enter your email address so we can reply.")
        .max(limits.email, "That email address is too long.")
        .refine(
          (value) => value === "" || z.email().safeParse(value).success,
          "Enter a full email address, like name@example.com.",
        ),
    ),
  type: z
    .string()
    .refine(isEnquiryType, "Choose what this is about.")
    .transform((value) => value as EnquiryType),
  budget: z
    .string()
    .refine((value) => value === "" || Object.hasOwn(budgets, value), "Choose a budget from the list.")
    .transform((value) => (value === "" ? null : (value as Budget))),
  message: z
    .string()
    .trim()
    .min(10, "Write at least a sentence so we know how to help.")
    .max(limits.message, `Keep your message under ${limits.message.toLocaleString("en-US")} characters.`),
});

export type Enquiry = z.output<typeof contactSchema>;
export type ContactField = keyof Enquiry;
export type ContactValues = Record<ContactField, string>;

export type ContactState = {
  status: "idle" | "invalid" | "limited" | "failed" | "sent";
  values: ContactValues;
  errors: Partial<Record<ContactField, string>>;
};
