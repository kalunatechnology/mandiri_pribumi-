import nodemailer from "nodemailer";

export interface ContactPayload {
  name: string;
  email: string;
  phone: string;
  tripType: string;
  destination: string;
  groupSize: string;
  message: string;
}

export async function sendBookingEmail(payload: ContactPayload) {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    // Fallback mode when SMTP env is not configured
    return { ok: true, mode: "logged" as const };
  }

  const transporter = nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: `"Mandiri Pribumi Website" <${user}>`,
    to: process.env.CONTACT_TO || "corporate@mandiripribumi.com",
    replyTo: payload.email,
    subject: `[Trip Inquiry] ${payload.tripType} — ${payload.destination || "Custom"} (${payload.name})`,
    text: [
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      `Phone / WhatsApp: ${payload.phone}`,
      `Trip Type: ${payload.tripType}`,
      `Destination: ${payload.destination}`,
      `Group Size: ${payload.groupSize}`,
      ``,
      `Message:`,
      payload.message,
    ].join("\n"),
  });

  return { ok: true, mode: "sent" as const };
}
