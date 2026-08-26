import { useState } from "react";
import { CheckCircle2, AlertTriangle, Clock } from "lucide-react";
import { THEME } from "../data/content";
import { useRateLimiter } from "../hooks/useRateLimiter";
import { validateContactForm } from "../utils/emailValidation";
import { isEmailjsConfigured, sendViaEmailJS } from "../utils/emailjs";

// - useState-driven controlled inputs
// - useRateLimiter hook caps submissions per time window
// - honeypot field silently traps simple bots
// - isDummyEmail() (via validateContactForm) rejects placeholder addresses
// - sendViaEmailJS() delivers the validated message
export const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    company: "", // honeypot — real users never see or fill this
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | blocked | error

  const { isBlocked, cooldownSeconds, registerAttempt } = useRateLimiter(3, 5 * 60 * 1000);

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Bot trap: a hidden field only a script would fill in.
    if (formData.company.trim() !== "") {
      setStatus("success");
      return;
    }

    if (isBlocked) {
      setStatus("blocked");
      return;
    }

    const validationErrors = validateContactForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("idle");
      return;
    }

    const { allowed } = registerAttempt();
    if (!allowed) {
      setStatus("blocked");
      return;
    }

    if (!isEmailjsConfigured()) {
      setStatus("unconfigured");
      return;
    }

    setStatus("sending");
    try {
      await sendViaEmailJS(formData);
      setStatus("success");
      setFormData({ name: "", email: "", message: "", company: "" });
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="text-left space-y-5 max-w-lg mx-auto">
      {/* Honeypot — visually hidden, kept out of the tab order */}
      <input
        type="text"
        name="company"
        value={formData.company}
        onChange={handleChange("company")}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{
          position: "absolute",
          width: "1px",
          height: "1px",
          opacity: 0,
          pointerEvents: "none",
        }}
      />

      <div>
        <label style={{ color: THEME.onSurfaceVariant }} className="text-xs font-semibold block mb-1">
          Name
        </label>
        <input
          type="text"
          value={formData.name}
          onChange={handleChange("name")}
          style={{
            background: THEME.surfaceLowest,
            border: `1px solid ${errors.name ? THEME.error : THEME.outlineVariant}`,
            color: THEME.onSurface,
          }}
          className="w-full px-4 py-3 rounded-xl text-sm outline-none focus:ring-2"
          placeholder="Your full name"
        />
        {errors.name && (
          <p style={{ color: THEME.error }} className="text-xs mt-1">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label style={{ color: THEME.onSurfaceVariant }} className="text-xs font-semibold block mb-1">
          Email
        </label>
        <input
          type="email"
          value={formData.email}
          onChange={handleChange("email")}
          style={{
            background: THEME.surfaceLowest,
            border: `1px solid ${errors.email ? THEME.error : THEME.outlineVariant}`,
            color: THEME.onSurface,
          }}
          className="w-full px-4 py-3 rounded-xl text-sm outline-none focus:ring-2"
          placeholder="you@realdomain.com"
        />
        {errors.email && (
          <p style={{ color: THEME.error }} className="text-xs mt-1">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label style={{ color: THEME.onSurfaceVariant }} className="text-xs font-semibold block mb-1">
          Message
        </label>
        <textarea
          rows={4}
          value={formData.message}
          onChange={handleChange("message")}
          style={{
            background: THEME.surfaceLowest,
            border: `1px solid ${errors.message ? THEME.error : THEME.outlineVariant}`,
            color: THEME.onSurface,
          }}
          className="w-full px-4 py-3 rounded-xl text-sm outline-none focus:ring-2 resize-none"
          placeholder="What are you looking to build?"
        />
        {errors.message && (
          <p style={{ color: THEME.error }} className="text-xs mt-1">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isBlocked || status === "sending"}
        style={{
          background: isBlocked ? THEME.outlineVariant : THEME.navy,
          color: "#ffffff",
          cursor: isBlocked || status === "sending" ? "not-allowed" : "pointer",
          opacity: status === "sending" ? 0.7 : 1,
        }}
        className={`w-full py-3 rounded-full text-xs font-semibold tracking-wide uppercase transition-transform ${
          isBlocked || status === "sending" ? "" : "hover:-translate-y-0.5"
        }`}
      >
        {isBlocked
          ? `Try again in ${cooldownSeconds}s`
          : status === "sending"
          ? "Sending..."
          : "Send Message"}
      </button>

      {status === "success" && (
        <div
          style={{ background: "rgba(0,87,194,0.08)", color: THEME.primary }}
          className="flex items-center gap-2 text-sm px-4 py-3 rounded-xl"
        >
          <CheckCircle2 size={16} />
          Thanks — your message is on its way.
        </div>
      )}

      {status === "blocked" && (
        <div
          style={{ background: THEME.errorContainer, color: THEME.onErrorContainer }}
          className="flex items-center gap-2 text-sm px-4 py-3 rounded-xl"
        >
          <Clock size={16} />
          Too many attempts — please wait {cooldownSeconds}s before trying again.
        </div>
      )}

      {status === "error" && (
        <div
          style={{ background: THEME.errorContainer, color: THEME.onErrorContainer }}
          className="flex items-center gap-2 text-sm px-4 py-3 rounded-xl"
        >
          <AlertTriangle size={16} />
          Something went wrong sending that — please try again in a moment.
        </div>
      )}

      {status === "unconfigured" && (
        <div
          style={{ background: THEME.errorContainer, color: THEME.onErrorContainer }}
          className="flex items-center gap-2 text-sm px-4 py-3 rounded-xl"
        >
          <AlertTriangle size={16} />
          EmailJS isn't set up yet — add your service, template, and public key IDs to EMAILJS_CONFIG.
        </div>
      )}

      <p style={{ color: THEME.onSurfaceVariant }} className="flex items-start gap-2 text-xs pt-1">
        <AlertTriangle size={13} className="mt-0.5 shrink-0" />
        Limited to 3 sends per 5 minutes and filtered for placeholder addresses to keep this inbox spam-free.
      </p>
    </form>
  );
};
