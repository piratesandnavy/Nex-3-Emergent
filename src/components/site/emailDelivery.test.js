import {
  EMAILJS_ENDPOINT,
  emailConfig,
  isEmailConfigured,
  MAX_SENDS_PER_SESSION,
  MIN_FILL_MS,
  recordSent,
  SEND_COOLDOWN_MS,
  sendEscalationEmail,
  spamCheck,
  toTemplateParams,
} from "./emailDelivery";

const config = { serviceId: "service_example", templateId: "template_example", publicKey: "public_example" };
const record = {
  conversationId: "N3-20261208-ABCDEFGH",
  conversationStartedLocal: "Tue, Dec 8, 2026, 10:30 AM",
  submittedAt: "2026-12-08T18:42:00.000Z",
  submittedLocal: "Tue, Dec 8, 2026, 10:42 AM",
  timeZone: "America/Vancouver",
  sourceUrl: "https://nex3.xyz/",
  messageCount: 4,
  visitorMessage: "Please call after 2pm.",
  contact: { fullName: "Jordan Lee", email: "jordan@example.com", phone: "+1 604 555 0199", country: "CA" },
  transcript: "[10:30 AM] Visitor:\nHello",
};
const reply = (status, body = "") => ({ status, text: async () => body });
const memoryStorage = () => {
  const data = {};
  return { getItem: (key) => (key in data ? data[key] : null), setItem: (key, value) => { data[key] = String(value); } };
};

test("reads EmailJS settings from build-time environment variables only", () => {
  expect(emailConfig({ REACT_APP_EMAILJS_SERVICE_ID: " s ", REACT_APP_EMAILJS_TEMPLATE_ID: "t", REACT_APP_EMAILJS_PUBLIC_KEY: "p" })).toEqual({ serviceId: "s", templateId: "t", publicKey: "p" });
  expect(isEmailConfigured(emailConfig({}))).toBe(false);
  expect(isEmailConfigured(config)).toBe(true);
});

test("maps every required field into the template, with reply-to set to the visitor", () => {
  const params = toTemplateParams(record, "I agree.");
  expect(params.customer_name).toBe("Jordan Lee");
  expect(params.customer_email).toBe("jordan@example.com");
  expect(params.reply_to).toBe("jordan@example.com");
  expect(params.customer_phone).toBe("+1 604 555 0199");
  expect(params.customer_message).toBe("Please call after 2pm.");
  expect(params.conversation_id).toBe("N3-20261208-ABCDEFGH");
  expect(params.submitted_at).toBe("Tue, Dec 8, 2026, 10:42 AM");
  expect(params.source_url).toBe("https://nex3.xyz/");
  expect(params.transcript).toBe(record.transcript);
  expect(params.consent).toContain('"I agree."');
  expect(Object.keys(params)).not.toContain("to_email");
});

test("posts to EmailJS and resolves only on HTTP 200", async () => {
  let request;
  const result = await sendEscalationEmail(record, "I agree.", { config, fetchImpl: async (url, init) => { request = { url, init }; return reply(200, "OK"); } });
  expect(result).toEqual({ accepted: true });
  expect(request.url).toBe(EMAILJS_ENDPOINT);
  const body = JSON.parse(request.init.body);
  expect(body.service_id).toBe("service_example");
  expect(body.template_id).toBe("template_example");
  expect(body.user_id).toBe("public_example");
  expect(body.accessToken).toBe(undefined);
  expect(body.template_params.customer_name).toBe("Jordan Lee");
});

test("reports EmailJS rejections with status and EmailJS's message", async () => {
  let caught;
  try {
    await sendEscalationEmail(record, "I agree.", { config, fetchImpl: async () => reply(400, "The Public Key is invalid") });
  } catch (error) {
    caught = error;
  }
  expect(caught.code).toBe("rejected");
  expect(caught.status).toBe(400);
  expect(caught.detail).toBe("The Public Key is invalid");
});

test("fails without configuration, on network errors and on timeouts", async () => {
  const codeOf = async (promise) => promise.then(() => "resolved", (error) => error.code);
  expect(await codeOf(sendEscalationEmail(record, "x", { config: { serviceId: "", templateId: "", publicKey: "" }, fetchImpl: async () => reply(200) }))).toBe("not-configured");
  expect(await codeOf(sendEscalationEmail(record, "x", { config, fetchImpl: async () => { throw new TypeError("Failed to fetch"); } }))).toBe("network");
  const hang = (_url, { signal }) => new Promise((_resolve, reject) => signal.addEventListener("abort", () => reject(Object.assign(new Error("aborted"), { name: "AbortError" }))));
  expect(await codeOf(sendEscalationEmail(record, "x", { config, fetchImpl: hang, timeoutMs: 20 }))).toBe("timeout");
});

test("blocks bots and floods but lets normal visitors through", () => {
  const storage = memoryStorage();
  const now = 1_000_000;
  expect(spamCheck({ honeypot: "http://spam", startedAt: now - 60000, now, storage })).toBe("honeypot");
  expect(spamCheck({ startedAt: now - (MIN_FILL_MS - 1), now, storage })).toBe("too-fast");
  expect(spamCheck({ startedAt: 0, now, storage })).toBe("too-fast");
  expect(spamCheck({ startedAt: now - 10000, now, storage })).toBe(null);
  recordSent(now, storage);
  expect(spamCheck({ startedAt: now - 10000, now: now + 1000, storage })).toBe("cooldown");
  expect(spamCheck({ startedAt: now, now: now + SEND_COOLDOWN_MS + 1, storage })).toBe(null);
  for (let i = 1; i < MAX_SENDS_PER_SESSION; i += 1) recordSent(now + i * SEND_COOLDOWN_MS * 2, storage);
  expect(spamCheck({ startedAt: now, now: now + 10 * SEND_COOLDOWN_MS, storage })).toBe("session-limit");
});
