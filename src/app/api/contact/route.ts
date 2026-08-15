import { NextResponse } from "next/server";
import { z } from "zod";
import {
  buildConfirmationEmail,
  buildConfirmationText,
} from "@/lib/confirmation-email";
import { isGmailConfigured, sendEmail } from "@/lib/email";

const messageSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  message: z.string().trim().min(10).max(4000),
  website: z.string().max(0).optional(),
});

const SITE_URL = process.env.SITE_URL ?? "https://dothp.vercel.app";

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request body." },
      { status: 400 },
    );
  }

  const parsed = messageSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: parsed.error.issues[0]?.message ?? "Invalid form data.",
      },
      { status: 400 },
    );
  }

  if (parsed.data.website) {
    return NextResponse.json({ success: true }, { status: 200 });
  }

  const to = process.env.CONTACT_TO_EMAIL;

  if (!isGmailConfigured() || !to) {
    return NextResponse.json(
      {
        success: false,
        error:
          "Contact service is not configured yet. Please check the environment variables.",
      },
      { status: 500 },
    );
  }

  const { name, email, message } = parsed.data;

  const [ownerResult, confirmationResult] = await Promise.allSettled([
    sendEmail({
      to,
      replyTo: email,
      subject: `Portfolio message from ${name}`,
      text: `${name} <${email}>\n\n${message}`,
    }),
    sendEmail({
      to: email,
      replyTo: to,
      subject: `Thanks for your message, ${name}!`,
      html: buildConfirmationEmail({ name, message, siteUrl: SITE_URL }),
      text: buildConfirmationText({ name, message, siteUrl: SITE_URL }),
    }),
  ]);

  if (ownerResult.status === "rejected") {
    console.error("Owner notification email failed:", ownerResult.reason);
    return NextResponse.json(
      { success: false, error: "Failed to send your message." },
      { status: 500 },
    );
  }

  if (confirmationResult.status === "rejected") {
    console.error("Confirmation email failed:", confirmationResult.reason);
  }

  return NextResponse.json({ success: true }, { status: 200 });
}