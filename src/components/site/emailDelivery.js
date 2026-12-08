// Sends a consented chatbot escalation to the Nex3 team through EmailJS.
// The recipient (nex3info@gmail.com), subject and reply-to are fixed in the
// EmailJS template, so visitors cannot change where the email goes.

export const EMAILJS_ENDPOINT = "https://api.emailjs.com/api/v1.0/email/send";
export const EMAIL_TIMEOUT_MS = 20000;

export class EmailDeliveryError extends Error {
  constructor(code, { status = 0, detail = "" } = {}) {
    super(`Email delivery failed (${code}${status ? `, HTTP ${status}` : ""})`);
    this.name = "EmailDeliveryError";
    this.code = code;
    this.status = status;
    this.detail = detail;
  }
}

/** EmailJS identifiers are public by design and are injected at build time. */
export function emailConfig(env) {
  // Literal process.env.REACT_APP_* references so the build replaces them reliably.
  if (!env) {
    env = {
      REACT_APP_EMAILJS_SERVICE_ID: process.env.REACT_APP_EMAILJS_SERVICE_ID,
      REACT_APP_EMAILJS_TEMPLATE_ID: process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
      REACT_APP_EMAILJS_PUBLIC_KEY: process.env.REACT_APP_EMAILJS_PUBLIC_KEY,
    };
  }
  return {
    serviceId: (env.REACT_APP_EMAILJS_SERVICE_ID || "").trim(),
    templateId: (env.REACT_APP_EMAILJS_TEMPLATE_ID || "").trim(),
    publicKey: (env.REACT_APP_EMAILJS_PUBLIC_KEY || "").trim(),
  };
}

export const isEmailConfigured = (config = emailConfig()) =>
  Boolean(config.serviceId && config.templateId && config.publicKey);

/** Maps the escalation record onto the EmailJS template variables. */
export function toTemplateParams(record, consentText) {
  const contact = record.contact || {};
  return {
    customer_name: contact.fullName,
    customer_email: contact.email,
    reply_to: contact.email,
    customer_phone: contact.phone || "Not provided",
    customer_country: contact.country || "Not provided",
    customer_message: record.visitorMessage || "(none)",
    conversation_id: record.conversationId,
    conversation_started: record.conversationStartedLocal,
    submitted_at: record.submittedLocal,
    submitted_at_utc: record.submittedAt,
    time_zone: record.timeZone || "Not available",
    source_url: record.sourceUrl || "Not available",
    message_count: String(record.messageCount),
    consent: `Yes. The visitor ticked: "${consentText}" (${record.submittedLocal}).`,
    transcript: record.transcript,
  };
}

/**
 * Resolves to { accepted: true } only when EmailJS answers HTTP 200, meaning it
 * accepted the email for delivery. Every other outcome throws.
 */
export async function sendEscalationEmail(record, consentText, { config = emailConfig(), fetchImpl = (...args) => fetch(...args), timeoutMs = EMAIL_TIMEOUT_MS } = {}) {
  if (!isEmailConfigured(config)) throw new EmailDeliveryError("not-configured");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  let response;
  try {
    response = await fetchImpl(EMAILJS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: config.serviceId,
        template_id: config.templateId,
        user_id: config.publicKey,
        template_params: toTemplateParams(record, consentText),
      }),
      signal: controller.signal,
    });
  } catch (error) {
    throw new EmailDeliveryError(error?.name === "AbortError" ? "timeout" : "network");
  } finally {
    clearTimeout(timer);
  }
  if (response.status === 200) return { accepted: true };
  // EmailJS explains rejections in plain text (e.g. an invalid key); it contains no visitor data.
  const detail = await response.text().then((text) => text.slice(0, 200)).catch(() => "");
  throw new EmailDeliveryError("rejected", { status: response.status, detail });
}

// ---- Client-side abuse protection (EmailJS domain allow-list and rate limits apply too) ----
const SENT_LOG_KEY = "nex3-contact-sent-v1";
export const MIN_FILL_MS = 3000;
export const MAX_SENDS_PER_SESSION = 3;
export const SEND_COOLDOWN_MS = 30000;

function readSentLog(storage) {
  try {
    const parsed = JSON.parse(storage?.getItem(SENT_LOG_KEY));
    return Array.isArray(parsed) ? parsed.filter((value) => Number.isFinite(value)) : [];
  } catch {
    return [];
  }
}

/** Returns a reason code when the submission looks automated or too frequent, otherwise null. */
export function spamCheck({ honeypot = "", startedAt = 0, now = Date.now(), storage = typeof sessionStorage !== "undefined" ? sessionStorage : null } = {}) {
  if (honeypot.trim()) return "honeypot";
  if (!startedAt || now - startedAt < MIN_FILL_MS) return "too-fast";
  const sent = readSentLog(storage);
  if (sent.length >= MAX_SENDS_PER_SESSION) return "session-limit";
  if (sent.length && now - sent[sent.length - 1] < SEND_COOLDOWN_MS) return "cooldown";
  return null;
}

export function recordSent(now = Date.now(), storage = typeof sessionStorage !== "undefined" ? sessionStorage : null) {
  try {
    storage?.setItem(SENT_LOG_KEY, JSON.stringify([...readSentLog(storage), now].slice(-MAX_SENDS_PER_SESSION)));
  } catch {}
}
