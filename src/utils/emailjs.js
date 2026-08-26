// Sent via EmailJS's REST endpoint, no SDK bundle required.
// Fill in your own IDs from the EmailJS dashboard (Email Services /
// Email Templates / Account > General). The public key is safe to
// ship client-side — EmailJS scopes it by allowed origin, not by
// secrecy.
export const EMAILJS_CONFIG = {
  serviceId: "YOUR_SERVICE_ID",
  templateId: "YOUR_TEMPLATE_ID",
  publicKey: "YOUR_PUBLIC_KEY",
};

export const isEmailjsConfigured = () =>
  !Object.values(EMAILJS_CONFIG).some((v) => v.startsWith("YOUR_"));

export async function sendViaEmailJS({ name, email, message }) {
  const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: EMAILJS_CONFIG.serviceId,
      template_id: EMAILJS_CONFIG.templateId,
      user_id: EMAILJS_CONFIG.publicKey,
      template_params: {
        from_name: name,
        reply_to: email,
        message,
      },
    }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(text || `EmailJS request failed (${res.status})`);
  }
}
