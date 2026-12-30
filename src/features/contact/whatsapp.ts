/** Dummy test number used for WhatsApp enquiry redirects until replaced via env. */
export const WHATSAPP_TEST_DISPLAY = "+971 50 000 0000";
const DEFAULT_TEST_WHATSAPP_NUMBER = "971500000000";

export type EnquiryResult =
  | { ok: true; url: string; message: string; blocked?: boolean }
  | { ok: false; error: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Normalizes `NEXT_PUBLIC_WHATSAPP_NUMBER` or falls back to the dummy test number for `wa.me`. */
export function getWhatsappNumber(): string {
  const configured = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");
  if (configured && configured.length >= 7) return configured;
  return DEFAULT_TEST_WHATSAPP_NUMBER;
}

/**
 * Validates enquiry inputs and returns a pre-filled WhatsApp click-to-chat URL
 * using a structured message template.
 */
export function buildWhatsappEnquiry(form: FormData): EnquiryResult {
  if (form.get("website")) {
    return { ok: true, url: "", message: "", blocked: true };
  }

  const get = (key: string) =>
    String(form.get(key) ?? "")
      .trim()
      .slice(0, key === "message" ? 3000 : 150);

  const name = get("name");
  const company = get("company");
  const phone = get("phone");
  const email = get("email");
  const industry = get("industry");
  const capacity = get("capacity");
  const height = get("height");
  const environment = get("environment");
  const notes = get("message");

  if (!name || !phone || !EMAIL_RE.test(email)) {
    return {
      ok: false,
      error: "Please enter your name, contact number and a valid email address.",
    };
  }

  const message = [
    "*UASHE-LIFT | Forklift Quote Enquiry*",
    "────────────────────────",
    "",
    "*Personal Information*",
    `• *Full Name:* ${name}`,
    `• *Company Name:* ${company || "-"}`,
    `• *Contact Number:* ${phone}`,
    `• *Email Address:* ${email}`,
    "",
    "*Equipment Requirements*",
    `• *Industry:* ${industry || "-"}`,
    `• *Required Load Capacity:* ${capacity || "-"}`,
    `• *Required Lift Height:* ${height || "-"}`,
    `• *Working Environment:* ${environment || "-"}`,
    "",
    "*Message / Additional Requirements*",
    notes || "-",
  ].join("\n");

  const url = `https://wa.me/${getWhatsappNumber()}?text=${encodeURIComponent(message)}`;
  return { ok: true, url, message };
}
