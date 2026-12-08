// Builds the chat transcript that is shared with the Nex3 team when a visitor
// escalates to a human. Everything here runs in the visitor's own browser and
// only reads the conversation already shown to them.

export const VISITOR_LABEL = "Visitor";
export const ASSISTANT_LABEL = "Nex3 AI Assistant";
// Keeps the whole EmailJS request well under its ~50 KB template-parameter limit.
export const MAX_TRANSCRIPT_CHARS = 30000;
const MAX_ENTRY_CHARS = 4000;
const ID_ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";

function randomToken(length) {
  const bytes = new Uint8Array(length);
  const cryptoApi = typeof globalThis !== "undefined" ? globalThis.crypto : undefined;
  if (cryptoApi?.getRandomValues) cryptoApi.getRandomValues(bytes);
  else for (let i = 0; i < length; i += 1) bytes[i] = Math.floor(Math.random() * 256);
  return Array.from(bytes, (byte) => ID_ALPHABET[byte % ID_ALPHABET.length]).join("");
}

const pad = (value) => String(value).padStart(2, "0");

/** Human-readable, unique conversation reference, e.g. N3-20261208-7KQ4M2XA. */
export function createConversationId(now = new Date()) {
  return `N3-${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${randomToken(8)}`;
}

/** Every new chat message gets a stable id (for de-duplication) and a timestamp. */
export function createMessage(role, content, extra = {}, now = new Date()) {
  return { id: `m-${randomToken(10)}`, at: now.toISOString(), role, content, ...extra };
}

/** Opening assistant message of a conversation; it carries the conversation id. */
export function createGreeting(content, now = new Date()) {
  return createMessage("assistant", content, { conversationId: createConversationId(now) }, now);
}

/**
 * Adds a conversation id to a thread restored from an older session that did
 * not have one yet. Returns the same array when nothing needs to change.
 */
export function ensureConversation(messages, now = new Date()) {
  if (!Array.isArray(messages) || !messages.length) return messages;
  if (messages[0]?.conversationId) return messages;
  return [{ ...messages[0], conversationId: createConversationId(now) }, ...messages.slice(1)];
}

/** Strips anything but the fields the chat API needs. */
export const toApiMessages = (messages) => messages.map(({ role, content }) => ({ role, content }));

function validDate(value) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function cleanText(value, maxLength = MAX_ENTRY_CHARS) {
  if (typeof value !== "string") return "";
  const cleaned = value
    .replace(/\r\n?/g, "\n")
    // Control and zero-width characters (keeps tabs and new lines).
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u2028\u2029\u2060\uFEFF]/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return cleaned.length > maxLength ? `${cleaned.slice(0, maxLength - 1)}…` : cleaned;
}

function safeLink(href) {
  if (typeof href !== "string") return "";
  if (/^https?:\/\//i.test(href)) return href;
  if (href.startsWith("/")) return `https://nex3.xyz${href}`;
  return "";
}

/**
 * Turns the visible messages into transcript entries: chronological (as shown),
 * visitor/assistant only, de-duplicated, with no hidden or technical fields.
 */
export function collectEntries(messages) {
  const entries = [];
  const seenIds = new Set();
  for (const message of Array.isArray(messages) ? messages : []) {
    if (!message || (message.role !== "user" && message.role !== "assistant")) continue;
    const content = cleanText(message.content);
    if (!content) continue;
    if (message.id) {
      if (seenIds.has(message.id)) continue;
      seenIds.add(message.id);
    }
    const at = validDate(message.at);
    const previous = entries[entries.length - 1];
    // Older messages have no id: drop exact repeats of the message just before.
    if (!message.id && previous && previous.role === message.role && previous.content === content
      && (previous.at?.getTime() ?? null) === (at?.getTime() ?? null)) continue;
    const link = message.cta?.label && safeLink(message.cta.href) ? { label: cleanText(message.cta.label, 120), href: safeLink(message.cta.href) } : null;
    entries.push({ role: message.role, content, at, link });
  }
  return entries;
}

export function visitorTimeZone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "";
  } catch {
    return "";
  }
}

const formatTime = (date, timeZone) =>
  date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", ...(timeZone ? { timeZone } : {}) });
const formatDay = (date, timeZone) =>
  date.toLocaleDateString("en-US", { weekday: "short", year: "numeric", month: "short", day: "numeric", ...(timeZone ? { timeZone } : {}) });
const formatDateTime = (date, timeZone) => (date ? `${formatDay(date, timeZone)}, ${formatTime(date, timeZone)}` : "Not available");

function renderEntries(entries, timeZone) {
  const blocks = [];
  let lastDay = null;
  for (const entry of entries) {
    if (entry.at) {
      const day = formatDay(entry.at, timeZone);
      if (lastDay && day !== lastDay) blocks.push(`--- ${day} ---`);
      lastDay = day;
    }
    const speaker = entry.role === "user" ? VISITOR_LABEL : ASSISTANT_LABEL;
    const stamp = entry.at ? `[${formatTime(entry.at, timeZone)}] ` : "";
    const link = entry.link ? `\n(Link shown: ${entry.link.label} - ${entry.link.href})` : "";
    blocks.push(`${stamp}${speaker}:\n${entry.content}${link}`);
  }
  return blocks;
}

/** Keeps the start of the conversation and as many of the latest messages as fit. */
function fitBlocks(blocks, limit) {
  const size = (list) => list.reduce((total, block) => total + block.length + 2, 0);
  if (size(blocks) <= limit) return blocks;
  const head = blocks.slice(0, 2);
  const tail = [];
  let budget = limit - size(head) - 80;
  for (let i = blocks.length - 1; i >= head.length; i -= 1) {
    if (blocks[i].length + 2 > budget) break;
    tail.unshift(blocks[i]);
    budget -= blocks[i].length + 2;
  }
  const omitted = blocks.length - head.length - tail.length;
  return [...head, `[${omitted} earlier message${omitted === 1 ? "" : "s"} omitted to fit the email size limit]`, ...tail];
}

/** Page the visitor submitted from, without query string or fragment. */
export function sourcePageUrl(location = typeof window !== "undefined" ? window.location : null) {
  if (!location?.origin) return "";
  return `${location.origin}${location.pathname || "/"}`;
}

/**
 * Builds everything the team needs about the escalation. Only call this after
 * the visitor has ticked the consent box and submitted the form.
 */
export function buildEscalationRecord({ messages, contact, submittedAt = new Date(), sourceUrl = sourcePageUrl(), timeZone = visitorTimeZone() }) {
  if (!contact?.consent) throw new Error("Visitor consent is required before the conversation can be shared.");
  const entries = collectEntries(messages);
  const conversationId = (Array.isArray(messages) && messages[0]?.conversationId) || createConversationId(submittedAt);
  const firstVisitor = entries.find((entry) => entry.role === "user" && entry.at);
  const startedAt = firstVisitor?.at || entries.find((entry) => entry.at)?.at || null;
  const visitorMessage = cleanText(contact.message || "", 1000);
  const blocks = fitBlocks(renderEntries(entries, timeZone), MAX_TRANSCRIPT_CHARS);
  const header = [
    `Conversation ID: ${conversationId}`,
    `Conversation started: ${formatDateTime(startedAt, timeZone)}`,
    `Form submitted: ${formatDateTime(submittedAt, timeZone)}`,
    `Visitor time zone: ${timeZone || "Not available"}`,
    `Source page: ${sourceUrl || "Not available"}`,
    `Messages: ${entries.length} (${entries.filter((entry) => entry.role === "user").length} from the visitor)`,
  ].join("\n");
  const transcript = blocks.length ? blocks.join("\n\n") : "(No chat messages yet.)";
  return {
    conversationId,
    conversationStartedAt: startedAt ? startedAt.toISOString() : "",
    conversationStartedLocal: startedAt ? formatDateTime(startedAt, timeZone) : "Not available",
    submittedAt: submittedAt.toISOString(),
    submittedLocal: formatDateTime(submittedAt, timeZone),
    timeZone,
    sourceUrl,
    messageCount: entries.length,
    visitorMessage,
    contact: {
      fullName: cleanText(contact.fullName || "", 100),
      email: cleanText(contact.email || "", 254),
      phone: contact.phone ? `${contact.countryDial || ""} ${cleanText(contact.phone, 25)}`.trim() : "",
      country: contact.countryIso || "",
    },
    transcript,
    summaryText: `${header}\n\nAdditional message from the visitor:\n${visitorMessage || "(none)"}\n\nChat transcript:\n\n${transcript}`,
  };
}
