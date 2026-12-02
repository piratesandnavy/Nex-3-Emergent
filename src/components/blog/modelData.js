// Source: https://artificialanalysis.ai/models — retrieved 2 Dec 2026.
// intel = Artificial Analysis Intelligence Index v5.0.2
// time  = minutes per Intelligence Index task
// cost  = USD per Intelligence Index task
// null  = not published by Artificial Analysis
//
// To refresh the article, update these numbers. The model chooser picks its stops
// from this list automatically (see pickStops below).

// Official logos as served by Artificial Analysis. For full independence from a
// third-party site, download these files into /public/images/blog/logos/ and set
// LOGO_BASE = "/images/blog/logos/". A coloured monogram shows if a logo fails to load.
export const LOGO_BASE = "https://artificialanalysis.ai/img/logos/";

export const LABS = {
  anthropic: { label: "Anthropic", file: "anthropic.svg", color: "#d97757", mono: "A" },
  openai: { label: "OpenAI", file: "openai.svg", color: "#111111", mono: "O" },
  google: { label: "Google", file: "google.svg", color: "#4285f4", mono: "G" },
  meta: { label: "Meta", file: "meta.svg", color: "#0866ff", mono: "M" },
  kimi: { label: "Kimi", file: "kimi.jpg", color: "#111111", mono: "K" },
  alibaba: { label: "Alibaba", file: "alibaba.svg", color: "#ff6a00", mono: "Q" },
  stepfun: { label: "StepFun", file: "stepfun.svg", color: "#2ad4c4", mono: "S" },
  amazon: { label: "Amazon", file: "amazon.svg", color: "#ff9900", mono: "Am" },
  spacexai: { label: "SpaceXAI", file: "spacexai.svg", color: "#111111", mono: "X" },
  tencent: { label: "Tencent", file: "tencent-hy.svg", color: "#1f8ef1", mono: "T" },
  deepseek: { label: "DeepSeek", file: "deepseek.svg", color: "#4d6bfe", mono: "D" },
  baidu: { label: "Baidu", file: "baidu.svg", color: "#2932e1", mono: "B" },
  thinking: { label: "Thinking Machines", file: "thinking-machines.svg", color: "#555555", mono: "TM" },
  xiaomi: { label: "Xiaomi", file: "xiaomi.svg", color: "#ff6900", mono: "Mi" },
  mistral: { label: "Mistral", file: "mistral.svg", color: "#fa520f", mono: "Mi" },
  ifm: { label: "IFM", file: "ifm.svg", color: "#1d3fbb", mono: "K2" },
  reflection: { label: "Reflection", file: "reflection.svg", color: "#1f4d2b", mono: "R" },
  nvidia: { label: "NVIDIA", file: "nvidia.svg", color: "#76b900", mono: "N" },
};

export const ALL_MODELS = [
  { lab: "anthropic", name: "Claude Fable 5.2 (max)", intel: 65, time: 41.6, cost: 26.54 },
  { lab: "openai", name: "GPT-6.2 Astra (max)", intel: 62, time: 17.2, cost: 4.0 },
  { lab: "google", name: "Gemini 4 Neon (xhigh)", intel: 62, time: 23.4, cost: 6.44 },
  { lab: "google", name: "Gemini 4 Carbon (high)", intel: 60, time: 35.6, cost: 7.76 },
  { lab: "anthropic", name: "Claude Opus 5.5 (max)", intel: 59, time: 25.1, cost: 10.04 },
  { lab: "openai", name: "GPT-6.2 Sol (max)", intel: 57, time: 10.4, cost: 1.01 },
  { lab: "anthropic", name: "Claude Sonnet 5.5 (max)", intel: 55, time: 31.2, cost: 10.02 },
  { lab: "google", name: "Gemini 4 Hydrogen (xhigh)", intel: 54, time: 15.9, cost: 3.16 },
  { lab: "openai", name: "GPT-6.1 Terra (max)", intel: 51, time: 15.6, cost: 0.96 },
  { lab: "meta", name: "Muse Wonder Full (max)", intel: 50, time: null, cost: null },
  { lab: "kimi", name: "Kimi K3.1 Pro", intel: 47, time: 35.3, cost: 3.68 },
  { lab: "meta", name: "Muse Wonder (max)", intel: 44, time: 18.8, cost: 6.95 },
  { lab: "alibaba", name: "Qwen4 Max", intel: 43, time: 20.2, cost: 3.27 },
  { lab: "stepfun", name: "Step 5", intel: 40, time: 8.3, cost: 2.53 },
  { lab: "amazon", name: "Amazon Ergo", intel: 38, time: 8.5, cost: 1.67 },
  { lab: "anthropic", name: "Claude Haiku 5.5 (max)", intel: 37, time: 15.0, cost: 0.41 },
  { lab: "meta", name: "Muse Ember (max)", intel: 36, time: 4.1, cost: 0.14 },
  { lab: "spacexai", name: "Grok 4.7 (xhigh)", intel: 35, time: 21.4, cost: 7.77 },
  { lab: "tencent", name: "Tencent Hy4", intel: 35, time: 13.0, cost: 1.03 },
  { lab: "deepseek", name: "DeepSeek V4.1 Flash 1017 (max)", intel: 32, time: 14.1, cost: 0.6 },
  { lab: "baidu", name: "ERNIE 5.5 Flash Preview", intel: 31, time: 13.2, cost: 1.14 },
  { lab: "thinking", name: "Inkling 2 Small", intel: 31, time: 23.8, cost: 1.18 },
  { lab: "xiaomi", name: "MiMo-V2.6-Pro", intel: 30, time: 42.0, cost: 0.26 },
  { lab: "openai", name: "GPT-6 Luna (max)", intel: 28, time: 8.8, cost: 0.15 },
  { lab: "mistral", name: "Mistral Large 4 (high)", intel: 26, time: 15.0, cost: 2.06 },
  { lab: "alibaba", name: "Qwen3.8 27B (xhigh)", intel: 20, time: 26.2, cost: 3.53 },
  { lab: "ifm", name: "K2 Horizon 375B A23B", intel: 18, time: 3.7, cost: 0.0 },
  { lab: "reflection", name: "Beam 1.0", intel: 18, time: 1.5, cost: 0.28 },
  { lab: "nvidia", name: "Nemotron 3.5 Super VL", intel: 14, time: 4.1, cost: 0.51 },
];

/**
 * Slider stops: rank by intelligence, keep only each company's best model (a second
 * model from the same company frees the spot for the next company), then take the
 * top `count`. Models without published time AND cost are skipped, because every
 * stop needs all three values.
 */
export function pickStops(models = ALL_MODELS, count = 7) {
  const seen = new Set();
  return models
    .filter((m) => m.intel != null && m.time != null && m.cost != null)
    .sort((a, b) => b.intel - a.intel)
    .filter((m) => {
      if (seen.has(m.lab)) return false;
      seen.add(m.lab);
      return true;
    })
    .slice(0, count);
}
