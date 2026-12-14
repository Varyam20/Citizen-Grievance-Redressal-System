import { Resend } from "resend";

// Emails are optional: without RESEND_API_KEY they are skipped instead of crashing the server
const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

console.log(
  resend
    ? "📧 Resend email service initialized"
    : "⚠️ RESEND_API_KEY not set: email notifications are disabled"
);

export const sendEmail = async (to, subject, html) => {
  if (!resend || !to) return;

  try {
    // Redirect fake authority domains to demo inbox
    if (to.endsWith("@cgrs.in")) {
      console.log(`Redirecting ${to} → ${process.env.DEMO_EMAIL}`);
      to = process.env.DEMO_EMAIL;
    }

    const { data, error } = await resend.emails.send({
      from: "City Grievance Portal <onboarding@resend.dev>",
      to,
      subject,
      html
    });

    if (error) {
      console.error("Resend error:", error);
      return;
    }

    console.log("📨 Email sent:", data.id);
  } catch (err) {
    console.error("Email failed:", err.message);
  }
};
