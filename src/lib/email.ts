import nodemailer from "nodemailer";

interface SendEmailOptions {
  to: string;
  replyTo: string;
  subject: string;
  html?: string;
  text?: string;
}

const FROM_EMAIL = "dothp.connect@gmail.com";

export function isGmailConfigured(): boolean {
  return Boolean(
    process.env.GMAIL_SMTP_USER && process.env.GMAIL_SMTP_APP_PASSWORD,
  );
}

export async function sendEmail({
  to,
  replyTo,
  subject,
  html,
  text,
}: SendEmailOptions): Promise<void> {
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
      user: process.env.GMAIL_SMTP_USER,
      pass: process.env.GMAIL_SMTP_APP_PASSWORD,
    },
  });

  await transporter.sendMail({
    from: `Harsh Prajapati <${FROM_EMAIL}>`,
    to,
    replyTo,
    subject,
    html,
    text,
  });
}