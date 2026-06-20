import nodemailer from "nodemailer";

export interface ContactEmailPayload {
  name: string;
  email: string;
  message: string;
}

function normalizeAppPassword(password: string): string {
  return password.replace(/\s+/g, "");
}

function resolveEmailAddress(
  value: string | undefined,
  fallback: string
): string {
  const trimmed = value?.trim();
  if (!trimmed || isPlaceholderEmail(trimmed)) {
    return fallback;
  }
  return trimmed;
}

function isPlaceholderEmail(email: string): boolean {
  return (
    email.includes("yourdomain.com") ||
    email.includes("your-email") ||
    email.includes("example.com") ||
    email.startsWith("hello@your")
  );
}

function isEmailConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS
  );
}

function createTransporter() {
  if (!isEmailConfigured()) {
    throw new Error(
      "SMTP is not configured. Add SMTP_HOST, SMTP_USER, and SMTP_PASS to your .env.local file."
    );
  }

  const port = Number(process.env.SMTP_PORT || "587");

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: process.env.SMTP_SECURE === "true" || port === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: normalizeAppPassword(process.env.SMTP_PASS!),
    },
  });
}

export async function sendContactEmail({
  name,
  email,
  message,
}: ContactEmailPayload): Promise<void> {
  const transporter = createTransporter();
  const smtpUser = process.env.SMTP_USER!;

  const to = resolveEmailAddress(process.env.CONTACT_TO_EMAIL, smtpUser);
  const from = resolveEmailAddress(process.env.CONTACT_FROM_EMAIL, smtpUser);

  await transporter.verify();

  const info = await transporter.sendMail({
    from: `"Portfolio — ${name}" <${from}>`,
    to,
    replyTo: `"${name}" <${email}>`,
    subject: `New portfolio message from ${name}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      "",
      "Message:",
      message,
    ].join("\n"),
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #3b82f6;">New Portfolio Contact</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
        <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;" />
        <p style="white-space: pre-wrap; line-height: 1.6;">${escapeHtml(message)}</p>
      </div>
    `,
  });

  console.info(
    `[contact] Email sent to ${to} (messageId: ${info.messageId ?? "unknown"})`
  );
}

export { isEmailConfigured };

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
