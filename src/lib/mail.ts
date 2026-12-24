import { Resend } from "resend";

type Props = { name: string; email: string; message: string };
export type SendResult = { success: boolean; configured: boolean };

let resend: Resend | null = null;

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function template({ name, email, message }: Props) {
  return `<!DOCTYPE html>
<html><body style="font-family:Arial,sans-serif;background:#f4f1ea;padding:24px;color:#141210;">
  <div style="max-width:600px;margin:auto;background:#ffffff;border:1px solid #141210;padding:28px;">
    <h2 style="margin:0 0 16px;font-size:20px;">New message from the portfolio</h2>
    <p style="line-height:1.6;"><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p style="line-height:1.6;"><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p style="line-height:1.6;white-space:pre-line;">${escapeHtml(message)}</p>
  </div>
</body></html>`;
}

function textTemplate({ name, email, message }: Props) {
  return [
    "New message from the portfolio",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    "",
    message,
  ].join("\n");
}

/**
 * Same contract as the original portfolio (Resend, RESEND_EMAIL_API_KEY /
 * SENDER_EMAIL / RECEIVING_EMAIL). When env vars are absent we report
 * `configured: false` so the API can answer honestly instead of faking success.
 */
export async function sendemail({ name, email, message }: Props): Promise<SendResult> {
  const apiKey = process.env.RESEND_EMAIL_API_KEY;
  const sender = process.env.SENDER_EMAIL;
  const receiving = process.env.RECEIVING_EMAIL;

  if (!apiKey || !sender || !receiving) return { success: false, configured: false };

  if (!resend) resend = new Resend(apiKey);
  // Subject is a header: strip newlines/control chars and cap the length.
  const safeName = name.replace(/[\r\n\t]+/g, " ").trim().slice(0, 80);
  try {
    const { error } = await resend.emails.send({
      from: sender,
      to: [receiving],
      replyTo: email,
      subject: `Message from ${safeName} from Portfolio Website`,
      html: template({ name, email, message }),
      text: textTemplate({ name, email, message }),
    });
    if (error) throw error;
    return { success: true, configured: true };
  } catch (e) {
    // Log the failure class only — never the visitor's message or address.
    console.error(
      "Resend send failed:",
      e instanceof Error ? e.message : "unknown error"
    );
    return { success: false, configured: true };
  }
}
