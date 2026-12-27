import "server-only";
import nodemailer from "nodemailer";
import { budgets, enquiryTypes, type Enquiry } from "./contact-schema";

const escapeHtml = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character] ?? character,
  );

export function composeEnquiry(enquiry: Enquiry) {
  const rows: [string, string][] = [
    ["Name", enquiry.name],
    ["Email", enquiry.email],
    ["Enquiry type", enquiryTypes[enquiry.type]],
    ["Budget", enquiry.budget ? budgets[enquiry.budget] : "Not given"],
  ];

  const text = [...rows.map(([label, value]) => `${label}: ${value}`), "", "Message:", enquiry.message].join("\n");

  const html = `<!doctype html>
<html lang="en"><body style="margin:0;padding:24px;background:#fff3dd;color:#141311;font-family:Arial,sans-serif;font-size:16px;line-height:1.5">
<h1 style="margin:0 0 16px;font-size:22px">New enquiry from the website</h1>
<table role="presentation" cellpadding="0" cellspacing="0" style="border-top:3px solid #141311">${rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 24px 8px 0;border-bottom:1px solid #141311;color:#58544f">${label}</td><td style="padding:8px 0;border-bottom:1px solid #141311;font-weight:bold">${escapeHtml(value)}</td></tr>`,
    )
    .join("")}</table>
<p style="margin:24px 0 8px;color:#58544f">Message</p>
<div style="max-width:640px;white-space:pre-wrap">${escapeHtml(enquiry.message)}</div>
<p style="margin:32px 0 0;padding-top:12px;border-top:3px solid #ff610d">Press Reply to answer ${escapeHtml(enquiry.name)} directly.</p>
</body></html>`;

  return {
    subject: `New enquiry: ${enquiryTypes[enquiry.type]} from ${enquiry.name}`,
    text,
    html,
  };
}

/** Resolves only when the mail server has accepted the message for the studio inbox. */
export async function sendEnquiry(enquiry: Enquiry): Promise<void> {
  const { GMAIL_USER, GMAIL_APP_PASSWORD, CONTACT_TO_EMAIL, SMTP_TEST_PORT } = process.env;
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
    throw new Error("GMAIL_USER and GMAIL_APP_PASSWORD must be set to send enquiries.");
  }
  const to = CONTACT_TO_EMAIL || GMAIL_USER;

  // SMTP_TEST_PORT points at a mail catcher on this machine and is ignored in deployments.
  const useCatcher = Boolean(SMTP_TEST_PORT) && !process.env.VERCEL;
  const transport = nodemailer.createTransport({
    ...(useCatcher
      ? { host: "127.0.0.1", port: Number(SMTP_TEST_PORT), secure: false, ignoreTLS: true }
      : {
          host: "smtp.gmail.com",
          port: 465,
          secure: true,
          // Google shows app passwords in groups of four; spaces are not part of them.
          auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD.replace(/\s/g, "") },
        }),
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  try {
    const result = await transport.sendMail({
      from: { name: "serioussilly website", address: GMAIL_USER },
      to,
      replyTo: { name: enquiry.name, address: enquiry.email },
      ...composeEnquiry(enquiry),
      disableFileAccess: true,
      disableUrlAccess: true,
    });
    if (result.accepted.length === 0) throw new Error("The mail server did not accept the message.");
  } finally {
    transport.close();
  }
}
