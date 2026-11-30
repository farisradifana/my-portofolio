import { describe, expect, it } from 'vitest';
import { formatRate, outreachTiles, parseOutreach, tierLabel } from '../src/lib/outreach';
import data from '../src/data/outreach.public.json';

const sample = {
  generated_at: '2026-11-30T02:00:00+00:00',
  queued: 1, approved: 0, sent: 3, sent_24h: 1, followups_sent: 1, replied: 2, replied_24h: 0,
  positive: 1, negative: 1, no_reply: 0, open_threads: 1, reply_rate: 2 / 3,
  by_tier: [{ tier: 1, sent: 2, replied: 1, positive: 1, reply_rate: 0.5 }, { tier: 4, sent: 1, replied: 1, positive: 0, reply_rate: 1 }],
  schema_version: 1,
};

describe('outreach metrics', () => {
  it('parses the committed data file', () => {
    expect(parseOutreach(data)).not.toBeNull();
  });

  it('keeps only the known numeric fields', () => {
    const m = parseOutreach({ ...sample, person: 'someone' });
    expect(m).not.toBeNull();
    expect(Object.keys(m!)).not.toContain('person');
    expect(Object.keys(m!)).not.toContain('schema_version');
    expect(m!.by_tier).toHaveLength(2);
  });

  it('rejects malformed input', () => {
    expect(parseOutreach(null)).toBeNull();
    expect(parseOutreach({ ...sample, sent: -1 })).toBeNull();
    expect(parseOutreach({ ...sample, sent: '3' })).toBeNull();
    expect(parseOutreach({ ...sample, reply_rate: 1.5 })).toBeNull();
    expect(parseOutreach({ ...sample, by_tier: [{ tier: 1 }] })).toBeNull();
    expect(parseOutreach({ ...sample, generated_at: undefined })).toBeNull();
  });

  it('formats rates and tiles', () => {
    expect(formatRate(null)).toBe('–');
    expect(formatRate(2 / 3)).toBe('67%');
    const tiles = Object.fromEntries(outreachTiles(parseOutreach(sample)!));
    expect(tiles['Messages sent']).toBe('3');
    expect(tiles['Reply rate']).toBe('67%');
    expect(tiles['Awaiting reply']).toBe('1');
  });

  it('labels tiers', () => {
    expect(tierLabel(4)).toBe('Recruiter');
    expect(tierLabel(9)).toBe('Tier 9');
  });
});
