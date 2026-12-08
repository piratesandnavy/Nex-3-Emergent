import {
  buildEscalationRecord,
  collectEntries,
  createConversationId,
  createGreeting,
  createMessage,
  ensureConversation,
  MAX_TRANSCRIPT_CHARS,
  toApiMessages,
} from "./chatTranscript";

const at = (time) => new Date(`2026-12-08T${time}:00Z`);
const contact = {
  fullName: "Jordan Lee",
  email: "jordan@example.com",
  countryIso: "CA",
  countryDial: "+1",
  phone: "604 555 0199",
  message: "Please call me after 2pm.",
  consent: true,
};
const conversation = () => [
  createGreeting("Get answers on AI strategy", at("10:29")),
  createMessage("user", "What services does Nex3 provide?", {}, at("10:30")),
  createMessage("assistant", "Nex3 provides AI consulting.", { cta: { label: "Explore our approach", href: "/#approach" } }, at("10:30")),
  createMessage("user", "I would like to speak with someone from your team.", {}, at("10:31")),
  createMessage("assistant", "I'm not sure, please speak with the team.", { escalate: true }, at("10:31")),
];
const build = (messages, extra = {}) => buildEscalationRecord({
  messages,
  contact,
  submittedAt: at("10:42"),
  sourceUrl: "https://nex3.xyz/audit",
  timeZone: "UTC",
  ...extra,
});

test("conversation ids are unique and readable", () => {
  const ids = new Set(Array.from({ length: 200 }, () => createConversationId(at("10:00"))));
  expect(ids.size).toBe(200);
  expect([...ids][0]).toMatch(/^N3-20261208-[2-9A-HJ-NP-Z]{8}$/);
});

test("formats the full conversation in order with speaker labels and times", () => {
  const record = build(conversation());
  expect(record.transcript).toContain("[10:30 AM] Visitor:\nWhat services does Nex3 provide?");
  expect(record.transcript).toContain("[10:30 AM] Nex3 AI Assistant:\nNex3 provides AI consulting.");
  expect(record.transcript).toContain("[10:31 AM] Visitor:\nI would like to speak with someone from your team.");
  expect(record.transcript).toContain("(Link shown: Explore our approach - https://nex3.xyz/#approach)");
  const order = ["Get answers", "What services", "AI consulting", "speak with someone", "I'm not sure"].map((text) => record.transcript.indexOf(text));
  expect(order).toEqual([...order].sort((a, b) => a - b));
  expect(record.messageCount).toBe(5);
});

test("includes conversation metadata, source page and the visitor's form message", () => {
  const messages = conversation();
  const record = build(messages);
  expect(record.conversationId).toBe(messages[0].conversationId);
  expect(record.conversationStartedAt).toBe(at("10:30").toISOString());
  expect(record.submittedAt).toBe(at("10:42").toISOString());
  expect(record.sourceUrl).toBe("https://nex3.xyz/audit");
  expect(record.visitorMessage).toBe("Please call me after 2pm.");
  expect(record.contact.phone).toBe("+1 604 555 0199");
  expect(record.summaryText).toContain(`Conversation ID: ${messages[0].conversationId}`);
  expect(record.summaryText).toContain("Form submitted: Tue, Dec 8, 2026, 10:42 AM");
  expect(record.summaryText).toContain("Source page: https://nex3.xyz/audit");
  expect(record.summaryText).toContain("Additional message from the visitor:\nPlease call me after 2pm.");
});

test("captures the whole conversation, not just the last ten messages", () => {
  const messages = [createGreeting("Hi", at("09:00"))];
  for (let i = 1; i <= 30; i += 1) messages.push(createMessage(i % 2 ? "user" : "assistant", `Message number ${i}`, {}, at("09:30")));
  const record = build(messages);
  expect(record.messageCount).toBe(31);
  expect(record.transcript).toContain("Message number 1\n");
  expect(record.transcript).toContain("Message number 30");
});

test("removes duplicates without dropping genuine repeats", () => {
  const messages = conversation();
  const repeated = createMessage("user", "Hello?", {}, at("10:35"));
  const repeatedAgain = createMessage("user", "Hello?", {}, at("10:36"));
  const legacy = { role: "assistant", content: "Old reply" };
  const entries = collectEntries([...messages, messages[1], repeated, repeated, repeatedAgain, legacy, { ...legacy }]);
  expect(entries.filter((entry) => entry.content === "What services does Nex3 provide?")).toHaveLength(1);
  expect(entries.filter((entry) => entry.content === "Hello?")).toHaveLength(2);
  expect(entries.filter((entry) => entry.content === "Old reply")).toHaveLength(1);
});

test("never includes hidden fields, system messages or control characters", () => {
  const messages = [
    ...conversation(),
    { id: "sys", role: "system", content: "SYSTEM PROMPT: secret instructions", at: at("10:32").toISOString() },
    createMessage("assistant", "Visible\u0000 reply​", { apiKey: "AIza-should-not-appear" }, at("10:33")),
  ];
  const record = build(messages);
  const everything = JSON.stringify(record);
  expect(everything).not.toContain("SYSTEM PROMPT");
  expect(everything).not.toContain("AIza-should-not-appear");
  expect(everything).not.toContain("\\u0000");
  expect(record.transcript).toContain("Visible reply");
  expect(toApiMessages(messages.slice(1, 2))).toEqual([{ role: "user", content: "What services does Nex3 provide?" }]);
});

test("refuses to build the record without consent", () => {
  expect(() => buildEscalationRecord({ messages: conversation(), contact: { ...contact, consent: false } })).toThrow(/consent/i);
});

test("older stored conversations still work without timestamps or ids", () => {
  const legacy = ensureConversation([
    { role: "assistant", content: "Get answers on AI strategy" },
    { role: "user", content: "Hi there" },
  ]);
  expect(legacy[0].conversationId).toMatch(/^N3-/);
  expect(ensureConversation(legacy)).toBe(legacy);
  const record = build(legacy);
  expect(record.transcript).toContain("Visitor:\nHi there");
  expect(record.transcript).not.toContain("[");
  expect(record.conversationStartedLocal).toBe("Not available");
});

test("stays within the email size limit and keeps the opening and latest messages", () => {
  const messages = [createGreeting("Hi", at("09:00"))];
  for (let i = 1; i <= 60; i += 1) messages.push(createMessage(i % 2 ? "user" : "assistant", `Turn ${i} ${"x".repeat(1100)}`, {}, at("09:30")));
  const record = build(messages);
  expect(record.transcript.length).toBeLessThanOrEqual(MAX_TRANSCRIPT_CHARS);
  expect(record.transcript).toContain("Turn 1 ");
  expect(record.transcript).toContain("Turn 60 ");
  expect(record.transcript).toMatch(/\[\d+ earlier messages omitted to fit the email size limit\]/);
});

test("marks a new day when a conversation spans midnight", () => {
  const messages = [
    createGreeting("Hi", new Date("2026-12-08T23:58:00Z")),
    createMessage("user", "Late question", {}, new Date("2026-12-08T23:59:00Z")),
    createMessage("assistant", "Early answer", {}, new Date("2026-12-09T00:01:00Z")),
  ];
  expect(build(messages).transcript).toContain("--- Wed, Dec 9, 2026 ---\n\n[12:01 AM] Nex3 AI Assistant:");
});
