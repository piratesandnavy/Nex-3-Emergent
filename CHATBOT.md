# Nex3 AI Assistant

The site now has a floating, responsive AI assistant on every React route, including `/audit`. Before a successful website inquiry it answers FAQs. After the existing “Send it over” request receives a successful FormSubmit response, it switches to post-submission mode and shows a personalized confirmation.

Chat messages and the minimum submission context (first name, email, and company/project) use `sessionStorage`; they are removed when the browser session ends. Responses render as text, never HTML or Markdown.

## Architecture

- `src/components/site/Chatbot.jsx`: launcher, accessible dialog, session state, API client, contact link, and post-submission experience.
- `src/components/site/ContactCTA.jsx`: dispatches `nex3:inquiry-submitted` only after the existing FormSubmit request succeeds. Existing fields and delivery are unchanged.
- `server/services/ChatService.js`: trusted Nex3 instructions and Google Gemini API call.
- `server/app.js`: validated, rate-limited `POST /api/chat` with bounded history and safe errors.
- `api/chat.js`: serverless adapter matching the existing API pattern.
- `src/index.css`: native Nex3 styling, focus states, responsive behavior, and reduced motion.
- `src/components/site/EscalationForm.jsx`: inline “Connect with our team” form opened by “Message the team” in the “Escalate to human” card. It renders below that card inside the scrolling conversation, so the original messages, card, sidebar and composer never change. It keeps its draft when collapsed, validates name, email, optional phone (with country code) and message, requires consent, shows a spinner while sending, and shows “Thank you, [First Name]! …” only after EmailJS accepts the email (HTTP 200). Any failure shows “We couldn't send your message right now. Please try again or email us directly at nex3info@gmail.com.” and keeps the visitor’s details for a retry.
- `src/components/site/chatTranscript.js`: gives every chat message an id and timestamp and every conversation an id (`N3-YYYYMMDD-XXXXXXXX`, reset by “New Chat”). When the visitor consents and submits the form, it builds the transcript from the conversation they can see: chronological, labelled “Visitor” / “Nex3 AI Assistant”, de-duplicated, and limited to message text (no prompts, keys, internal ids or UI flags). The record also includes conversation start time, submission time, visitor time zone, source page (no query string or fragment) and the visitor’s additional message. Long chats keep the opening and latest messages within a 30,000-character limit (EmailJS rejects requests over roughly 50 KB). The chat API still receives only `role` and `content`.
- `src/components/site/emailDelivery.js`: sends the consented record to EmailJS (`POST https://api.emailjs.com/api/v1.0/email/send`) with a 20-second timeout, plus client-side spam checks: a hidden honeypot field, a 3-second minimum fill time, and at most 3 sends per browser session with 30 seconds between them. Failures are logged to the console as a reason code and EmailJS’s own error text only, never visitor details.
- `docs/emailjs-chatbot-template.html`: the EmailJS email template (content and settings).

Career submissions and the `/audit` free-tool form do not activate post-submission chat.

## “Message the team” email setup (EmailJS)

The site is static (GitHub Pages), so the form sends from the visitor’s browser through EmailJS. No backend, n8n, Gmail password or EmailJS private key is involved.

1. In the EmailJS dashboard (Email Services), connect the nex3info@gmail.com Gmail account and note the **Service ID**.
2. In Email Templates, create a template and note the **Template ID**. Settings: Subject `New Nex3 Chatbot Inquiry – {{customer_name}}`; To Email `nex3info@gmail.com` (typed in, not a variable, so visitors cannot change it); From Name `Nex3 Website Chatbot`; Reply To `{{reply_to}}`. Paste `docs/emailjs-chatbot-template.html` into the content code editor.
3. In Account, copy the **Public Key**. Under Security, restrict allowed origins to `https://nex3.xyz` and `https://www.nex3.xyz` (add `http://localhost:3000` only while testing locally). Optional: turn on reCAPTCHA in the template settings; that also needs a reCAPTCHA widget added to the form.
4. In GitHub (Settings → Secrets and variables → Actions → **Variables**), add `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID` and `EMAILJS_PUBLIC_KEY`. These values are public by design. The deploy workflow passes them to the build and prints a warning if any is missing; without them, the form shows its error message instead of sending.
5. For local development, put the same values in `.env.local` as `REACT_APP_EMAILJS_SERVICE_ID`, `REACT_APP_EMAILJS_TEMPLATE_ID` and `REACT_APP_EMAILJS_PUBLIC_KEY`.
6. Send a test with fictional details and confirm it arrives in nex3info@gmail.com with the full conversation and a working Reply-To.

If sending fails, the browser console shows `[Nex3 chat] Message the team: email not sent.` with a reason (`not-configured`, `rejected` plus EmailJS’s status and message, `network`, `timeout`, or a spam-check code).

## Local setup

Copy `.env.example` to `.env.local` and configure real values locally. Never commit them. Create a free-tier key at [Google AI Studio](https://aistudio.google.com/api-keys). Required chat variables are `GEMINI_API_KEY`, optional `GEMINI_MODEL` (default `gemini-3.1-flash-lite`) and `CHAT_TIMEOUT_MS`, `REACT_APP_BACKEND_URL` for the frontend build, and `CLIENT_ORIGIN` for backend CORS. The existing SMTP variables remain required by `npm run start:server`.

Run in two terminals:

```bash
npm ci
npm run start:server
```

```bash
npm run dev
```

## Testing

FAQ mode: open “Chat with AI,” ask a service question, refresh, and confirm history remains in the session. Empty sends are disabled and input is limited to 1,200 characters.

Post-submission mode: submit the main inquiry form and wait for success. Chat opens only after FormSubmit succeeds. Invalid or failed submissions remain in FAQ mode. Test missing company/project fallback, Tab/Shift+Tab, Escape, narrow mobile view, and reduced motion.

Pull requests to `main` run `.github/workflows/ci.yml` (lint, frontend tests, server tests and build).

Automated checks:

```bash
npm run test:server
npm test -- --watchAll=false
npm run lint
npm run build
```

## Deployment, security, and privacy

Deploy the Express/serverless API with `GEMINI_API_KEY` and production `CLIENT_ORIGIN`; build the frontend with its API origin. Ensure both `/api/chat` and `/api/free-tools` route to Express. Google controls free-tier quotas and availability; if the quota is exhausted, the UI returns a temporary-unavailable message without breaking the site.

Controls include server-only credentials/instructions, body limits, 30 requests per 10 minutes per client, 1,200-character messages, ten-message history, 500-token responses, temperature 0.3, 15-second timeout, one provider retry, context sanitization, generic errors, text-only output, duplicate-send prevention, abort handling, and session-only storage. No chat analytics or permanent chat storage were added.

Because the existing inquiry uses browser-to-FormSubmit delivery, post-submission state is session UI personalization based on FormSubmit’s successful response—not a server-verifiable status system. No form message is stored in chat context or exposed in URLs or logs.
