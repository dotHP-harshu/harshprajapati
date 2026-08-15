import { CONTACT_DATA } from "../data/contact";

interface ConfirmationEmailProps {
  name: string;
  message: string;
  siteUrl: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function socialLinks(): string {
  return CONTACT_DATA.map(({ label, link }) => {
    const display = label.charAt(0).toUpperCase() + label.slice(1);
    return `<td style="padding-right:18px;"><a href="${link}" target="_blank" rel="noopener noreferrer" style="color:#0e639c; font-size:12px; text-decoration:none;">${display}</a></td>`;
  }).join("");
}

function socialText(): string {
  return CONTACT_DATA.map(({ label, link }) => `${label}: ${link}`).join("\n");
}

export function buildConfirmationEmail({
  name,
  message,
  siteUrl,
}: ConfirmationEmailProps): string {
  const year = new Date().getFullYear();
  const messageBody = escapeHtml(message).replace(/\r?\n/g, "<br/>");
  const links = socialLinks();

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <title>Message received</title>
  </head>
  <body style="margin:0; padding:0; background-color:#f4f4f5;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f5; padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%; max-width:600px; font-family:Arial, Helvetica, sans-serif;">
            <tr>
              <td style="background-color:#1e1e1e; border-radius:8px 8px 0 0; padding:22px 28px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="color:#ffffff; font-size:16px; font-weight:700; letter-spacing:0.2px;">Harsh <span style="color:#3794ff;">Prajapati</span></td>
                    <td align="right" style="color:#8a8a8a; font-size:10px; letter-spacing:1.2px; text-transform:uppercase;">Web Developer</td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="background-color:#ffffff; border-radius:0 0 8px 8px; padding:32px 28px;">
                <p style="margin:0 0 16px; color:#333333; font-size:14px; line-height:1.7;">Hi ${escapeHtml(name)},</p>
                <p style="margin:0 0 16px; color:#333333; font-size:14px; line-height:1.7;">Thank you for reaching out through my portfolio. Your message has been received and is now in my inbox. I read every message personally and will get back to you as soon as possible &mdash; typically within <strong>24&ndash;48 hours</strong>.</p>
                <div style="background-color:#f6f8fa; border-left:3px solid #3794ff; border-radius:4px; padding:14px 16px; margin:0 0 20px;">
                  <p style="margin:0 0 8px; color:#888888; font-size:10px; font-weight:600; letter-spacing:1.2px; text-transform:uppercase;">Your message</p>
                  <p style="margin:0; color:#444444; font-size:13px; line-height:1.7;">${messageBody}</p>
                </div>
                <p style="margin:0 0 24px; color:#333333; font-size:14px; line-height:1.7;">In the meantime, feel free to explore my recent projects, experiments, and more on my website.</p>
                <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 auto 28px;">
                  <tr>
                    <td style="background-color:#0e639c; border-radius:4px;">
                      <a href="${siteUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block; padding:11px 26px; color:#ffffff; font-size:13px; font-weight:600; text-decoration:none; letter-spacing:0.3px;">View My Portfolio</a>
                    </td>
                  </tr>
                </table>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #eeeeee; margin-bottom:24px;"><tr><td>&nbsp;</td></tr></table>
                <p style="margin:0 0 4px; color:#333333; font-size:14px;">Best regards,</p>
                <p style="margin:0 0 2px; color:#333333; font-size:15px; font-weight:700;">Harsh Prajapati</p>
                <p style="margin:0 0 20px; color:#888888; font-size:12px;">Web Developer</p>
                <table role="presentation" cellpadding="0" cellspacing="0">
                  <tr>${links}</tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 28px 8px; text-align:center;">
                <p style="margin:0; color:#a0a0a0; font-size:11px; line-height:1.7;">This is an automated confirmation from the contact form. If you didn't submit this message, you can safely ignore this email.</p>
                <p style="margin:6px 0 0; color:#b5b5b5; font-size:11px;">&copy; ${year} Harsh Prajapati &middot; dothp.vercel.app</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function buildConfirmationText({
  name,
  message,
  siteUrl,
}: ConfirmationEmailProps): string {
  return `Hi ${name},

Thank you for reaching out through my portfolio. Your message has been received and is now in my inbox. I will get back to you as soon as possible - typically within 24-48 hours.

Your message:
"${message}"

In the meantime, feel free to explore my work: ${siteUrl}

Best regards,
Harsh Prajapati
Web Developer

${socialText()}

This is an automated confirmation from the contact form. If you didn't submit this message, you can safely ignore this email.
`;
}