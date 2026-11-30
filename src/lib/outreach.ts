// LinkedIn outreach metrics, written by `ai-job-apply outreach digest` into
// src/data/outreach.public.json. The file holds counts and rates only: no names,
// companies, links or message text. Anything malformed is treated as "no data".

export interface OutreachTier {
  tier: number;
  sent: number;
  replied: number;
  positive: number;
  reply_rate: number | null;
}

export interface OutreachMetrics {
  generated_at: string;
  queued: number;
  approved: number;
  sent: number;
  sent_24h: number;
  followups_sent: number;
  replied: number;
  replied_24h: number;
  positive: number;
  negative: number;
  no_reply: number;
  open_threads: number;
  reply_rate: number | null;
  by_tier: OutreachTier[];
}

export const TIER_LABELS: Record<number, string> = {
  1: 'Data lead / engineering manager',
  2: 'CTO / VP engineering',
  3: 'Founder',
  4: 'Recruiter',
};

const COUNTS = [
  'queued', 'approved', 'sent', 'sent_24h', 'followups_sent', 'replied', 'replied_24h',
  'positive', 'negative', 'no_reply', 'open_threads',
] as const;

const isCount = (v: unknown): v is number => typeof v === 'number' && Number.isInteger(v) && v >= 0;
const isRate = (v: unknown): v is number | null => v === null || (typeof v === 'number' && v >= 0 && v <= 1);

export function parseOutreach(raw: unknown): OutreachMetrics | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  if (typeof r.generated_at !== 'string' || !isRate(r.reply_rate) || !Array.isArray(r.by_tier)) return null;
  if (!COUNTS.every((k) => isCount(r[k]))) return null;
  const tiers: OutreachTier[] = [];
  for (const t of r.by_tier) {
    if (!t || typeof t !== 'object') return null;
    const x = t as Record<string, unknown>;
    if (![x.tier, x.sent, x.replied, x.positive].every(isCount) || !isRate(x.reply_rate)) return null;
    tiers.push({
      tier: x.tier as number,
      sent: x.sent as number,
      replied: x.replied as number,
      positive: x.positive as number,
      reply_rate: x.reply_rate as number | null,
    });
  }
  const out = { generated_at: r.generated_at, reply_rate: r.reply_rate, by_tier: tiers } as OutreachMetrics;
  for (const k of COUNTS) out[k] = r[k] as number;
  return out;
}

export function formatRate(rate: number | null): string {
  return rate === null ? '–' : `${Math.round(rate * 100)}%`;
}

export function outreachTiles(m: OutreachMetrics): [string, string][] {
  return [
    ['Messages sent', m.sent.toLocaleString('en-GB')],
    ['Replies', m.replied.toLocaleString('en-GB')],
    ['Reply rate', formatRate(m.reply_rate)],
    ['Positive replies', m.positive.toLocaleString('en-GB')],
    ['Follow-ups sent', m.followups_sent.toLocaleString('en-GB')],
    ['Awaiting reply', m.open_threads.toLocaleString('en-GB')],
  ];
}

export function tierLabel(tier: number): string {
  return TIER_LABELS[tier] ?? `Tier ${tier}`;
}
