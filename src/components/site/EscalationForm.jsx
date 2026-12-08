import { useEffect, useId, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown, X } from "lucide-react";

export const COUNTRY_CODES = [
  { iso: "CA", name: "Canada", dial: "+1" },
  { iso: "US", name: "United States", dial: "+1" },
  { iso: "AR", name: "Argentina", dial: "+54" },
  { iso: "AU", name: "Australia", dial: "+61" },
  { iso: "BD", name: "Bangladesh", dial: "+880" },
  { iso: "BR", name: "Brazil", dial: "+55" },
  { iso: "CN", name: "China", dial: "+86" },
  { iso: "FR", name: "France", dial: "+33" },
  { iso: "DE", name: "Germany", dial: "+49" },
  { iso: "HK", name: "Hong Kong", dial: "+852" },
  { iso: "IN", name: "India", dial: "+91" },
  { iso: "ID", name: "Indonesia", dial: "+62" },
  { iso: "IE", name: "Ireland", dial: "+353" },
  { iso: "IL", name: "Israel", dial: "+972" },
  { iso: "IT", name: "Italy", dial: "+39" },
  { iso: "JP", name: "Japan", dial: "+81" },
  { iso: "KE", name: "Kenya", dial: "+254" },
  { iso: "MY", name: "Malaysia", dial: "+60" },
  { iso: "MX", name: "Mexico", dial: "+52" },
  { iso: "NL", name: "Netherlands", dial: "+31" },
  { iso: "NZ", name: "New Zealand", dial: "+64" },
  { iso: "NG", name: "Nigeria", dial: "+234" },
  { iso: "PK", name: "Pakistan", dial: "+92" },
  { iso: "PH", name: "Philippines", dial: "+63" },
  { iso: "PT", name: "Portugal", dial: "+351" },
  { iso: "SA", name: "Saudi Arabia", dial: "+966" },
  { iso: "SG", name: "Singapore", dial: "+65" },
  { iso: "ZA", name: "South Africa", dial: "+27" },
  { iso: "KR", name: "South Korea", dial: "+82" },
  { iso: "ES", name: "Spain", dial: "+34" },
  { iso: "SE", name: "Sweden", dial: "+46" },
  { iso: "CH", name: "Switzerland", dial: "+41" },
  { iso: "TR", name: "Türkiye", dial: "+90" },
  { iso: "AE", name: "United Arab Emirates", dial: "+971" },
  { iso: "GB", name: "United Kingdom", dial: "+44" },
  { iso: "VN", name: "Vietnam", dial: "+84" },
];

export const EMPTY_CONTACT_DRAFT = {
  fullName: "",
  email: "",
  countryIso: "CA",
  phone: "",
  message: "",
  consent: false,
};

export const CONSENT_TEXT =
  "I agree to share my contact information and chatbot conversation history with the Nex3 team so they can respond to my inquiry.";

const MAX_NAME = 100;
const MAX_EMAIL = 254;
const MAX_PHONE = 25;
const MAX_NOTE = 1000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHARS = /^[\d\s().-]+$/;
const FIELD_ORDER = ["fullName", "email", "phone", "message", "consent"];

export function validateContact(values) {
  const errors = {};
  const name = values.fullName.trim();
  const email = values.email.trim();
  const phone = values.phone.trim();
  if (!name) errors.fullName = "Please enter your full name.";
  else if (name.length < 2) errors.fullName = "Please enter at least 2 characters.";
  if (!email) errors.email = "Please enter your email address.";
  else if (email.length > MAX_EMAIL || !EMAIL_PATTERN.test(email)) errors.email = "Please enter a valid email address, like name@company.com.";
  if (phone) {
    const digits = phone.replace(/\D/g, "").length;
    if (!PHONE_CHARS.test(phone) || digits < 6 || digits > 15) errors.phone = "Please enter a valid phone number, or leave it blank.";
  }
  if (values.message.length > MAX_NOTE) errors.message = `Please keep your message under ${MAX_NOTE} characters.`;
  if (!values.consent) errors.consent = "Please confirm you agree so we can share your details with the team.";
  return errors;
}

export function successMessage(fullName = "") {
  const first = fullName.trim().split(/\s+/)[0];
  return `Thank you${first ? `, ${first}` : ""}! Your message has been sent to the Nex3 team. A member of our team will be in touch shortly.`;
}

const canAutoFocus = () =>
  typeof window !== "undefined" && window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;

export default function EscalationForm({ id, values, onChange, status, onSubmit, onClose, onReveal }) {
  const reduceMotion = useReducedMotion();
  const uid = useId();
  const formRef = useRef(null);
  const regionRef = useRef(null);
  const successRef = useRef(null);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [trap, setTrap] = useState("");

  const fieldId = (name) => `${uid}-${name}`;
  const country = COUNTRY_CODES.find(({ iso }) => iso === values.countryIso) || COUNTRY_CODES[0];
  const sending = status === "sending";
  const sent = status === "sent";

  useEffect(() => {
    // The submit button disappears on success, so move focus to the confirmation.
    if (sent) {
      successRef.current?.focus({ preventScroll: true });
      return;
    }
    if (canAutoFocus()) formRef.current?.elements?.fullName?.focus({ preventScroll: true });
  }, [sent]);

  // Keep live errors in sync once a field was visited or a submit was attempted.
  useEffect(() => {
    if (!attempted && !Object.keys(touched).length) return;
    const next = validateContact(values);
    setErrors(Object.fromEntries(Object.entries(next).filter(([key]) => attempted || touched[key])));
  }, [values, touched, attempted]);

  const update = (name) => (event) => {
    const value = event.target.type === "checkbox" ? event.target.checked : event.target.value;
    onChange({ ...values, [name]: value });
  };
  const markTouched = (name) => () => setTouched((current) => (current[name] ? current : { ...current, [name]: true }));

  const handleSubmit = (event) => {
    event.preventDefault();
    if (sending) return;
    setAttempted(true);
    const found = validateContact(values);
    setErrors(found);
    const firstInvalid = FIELD_ORDER.find((key) => found[key]);
    if (firstInvalid) {
      formRef.current?.elements?.[firstInvalid]?.focus();
      return;
    }
    onSubmit({
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      countryIso: country.iso,
      countryDial: country.dial,
      phone: values.phone.trim(),
      message: values.message.trim(),
      consent: true,
      honeypot: trap,
    });
  };

  const handleKeyDown = (event) => {
    if (event.key !== "Escape") return;
    // Collapse the form instead of closing the whole chat window.
    event.stopPropagation();
    onClose();
  };

  const describedBy = (name, extra) => [extra, errors[name] ? fieldId(`${name}-error`) : null].filter(Boolean).join(" ") || undefined;
  const errorText = (name) => errors[name] ? <p id={fieldId(`${name}-error`)} className="nex3-escalation-error">{errors[name]}</p> : null;

  return (
    <motion.div
      id={id}
      ref={regionRef}
      className="nex3-escalation-region"
      role="region"
      aria-labelledby={fieldId("title")}
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      onAnimationComplete={(definition) => { if (definition?.height === "auto") onReveal?.(regionRef.current); }}
      onKeyDown={handleKeyDown}
    >
      <div className="nex3-escalation-card">
        <div className="nex3-escalation-head">
          <div>
            <h3 id={fieldId("title")}>Connect with our team</h3>
            {!sent && <p>Please share your contact details and our team will get back to you.</p>}
          </div>
          <button type="button" className="nex3-escalation-close" onClick={onClose} aria-label="Close contact form"><X aria-hidden="true" /></button>
        </div>

        {sent ? (
          <div ref={successRef} className="nex3-escalation-success" role="status" tabIndex={-1}>
            <p>{successMessage(values.fullName)}</p>
            <button type="button" className="nex3-escalation-secondary" onClick={onClose}>Close</button>
          </div>
        ) : (
          <form ref={formRef} className="nex3-escalation-form" onSubmit={handleSubmit} noValidate aria-busy={sending || undefined}>
            <div className="nex3-escalation-field">
              <label htmlFor={fieldId("name")}>Full Name <span aria-hidden="true">*</span></label>
              <input id={fieldId("name")} name="fullName" type="text" autoComplete="name" required aria-required="true" maxLength={MAX_NAME}
                value={values.fullName} onChange={update("fullName")} onBlur={markTouched("fullName")} disabled={sending}
                aria-invalid={errors.fullName ? true : undefined} aria-describedby={describedBy("fullName")} />
              {errorText("fullName")}
            </div>

            <div className="nex3-escalation-field">
              <label htmlFor={fieldId("email")}>Email Address <span aria-hidden="true">*</span></label>
              <input id={fieldId("email")} name="email" type="email" inputMode="email" autoComplete="email" required aria-required="true" maxLength={MAX_EMAIL}
                value={values.email} onChange={update("email")} onBlur={markTouched("email")} disabled={sending}
                aria-invalid={errors.email ? true : undefined} aria-describedby={describedBy("email")} />
              {errorText("email")}
            </div>

            <div className="nex3-escalation-field is-wide">
              <label htmlFor={fieldId("phone")}>Phone Number <span className="nex3-escalation-optional">(optional)</span></label>
              <div className="nex3-escalation-phone">
                <div className="nex3-escalation-country">
                  <span aria-hidden="true">{country.iso} {country.dial}</span>
                  <ChevronDown aria-hidden="true" />
                  <select name="countryIso" aria-label="Country calling code" value={country.iso} onChange={update("countryIso")} disabled={sending}>
                    {COUNTRY_CODES.map(({ iso, name, dial }) => <option key={iso} value={iso}>{`${name} (${dial})`}</option>)}
                  </select>
                </div>
                <input id={fieldId("phone")} name="phone" type="tel" inputMode="tel" autoComplete="tel-national" maxLength={MAX_PHONE}
                  value={values.phone} onChange={update("phone")} onBlur={markTouched("phone")} disabled={sending}
                  aria-invalid={errors.phone ? true : undefined} aria-describedby={describedBy("phone")} />
              </div>
              {errorText("phone")}
            </div>

            <div className="nex3-escalation-field is-wide">
              <label htmlFor={fieldId("message")}>Additional Message <span className="nex3-escalation-optional">(optional)</span></label>
              <textarea id={fieldId("message")} name="message" rows={3} maxLength={MAX_NOTE}
                value={values.message} onChange={update("message")} onBlur={markTouched("message")} disabled={sending}
                aria-invalid={errors.message ? true : undefined} aria-describedby={describedBy("message", fieldId("message-count"))} />
              <p id={fieldId("message-count")} className="nex3-escalation-count">{values.message.length}/{MAX_NOTE}</p>
              {errorText("message")}
            </div>

            <div className="nex3-escalation-field is-wide">
              <label className="nex3-escalation-consent" htmlFor={fieldId("consent")}>
                <input id={fieldId("consent")} name="consent" type="checkbox" required aria-required="true"
                  checked={values.consent} onChange={update("consent")} onBlur={markTouched("consent")} disabled={sending}
                  aria-invalid={errors.consent ? true : undefined} aria-describedby={describedBy("consent")} />
                <span>{CONSENT_TEXT} <span aria-hidden="true">*</span></span>
              </label>
              {errorText("consent")}
            </div>

            <div className="nex3-escalation-trap" aria-hidden="true">
              <label htmlFor={fieldId("hp")}>Leave this field empty</label>
              <input id={fieldId("hp")} name="hp_website" type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(event) => setTrap(event.target.value)} />
            </div>

            {status === "error" && (
              <p className="nex3-escalation-alert is-wide" role="alert">
                {"We couldn't send your message right now. Please try again or email us directly at "}
                <a href="mailto:nex3info@gmail.com">nex3info@gmail.com</a>.
              </p>
            )}

            <div className="nex3-escalation-actions is-wide">
              <p className="nex3-escalation-required"><span aria-hidden="true">*</span> Required</p>
              <button type="submit" className="nex3-escalation-submit" disabled={sending}>
                {sending ? <><span className="nex3-escalation-spinner" aria-hidden="true" />Sending…</> : "Send Message"}
              </button>
              <span className="sr-only" role="status">{sending ? "Sending your message to the Nex3 team…" : ""}</span>
            </div>
          </form>
        )}
      </div>
    </motion.div>
  );
}
