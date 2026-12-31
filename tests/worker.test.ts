import { describe, expect, it } from 'vitest';
import { bearer, MAX_BATCH, parseApplications, parseContact, secretsMatch } from '../worker/validate';
import { mapTracker, parseCsv } from '../scripts/sync-tracker.mjs';
import { companyInitials, toPublic } from '../scripts/export-public.mjs';

const validApp = {
  id: 'abc-123',
  applied_at: '2026-11-10',
  company: 'Telco Company A',
  role: 'Data Analyst',
  status: 'Applied',
};

describe('parseContact', () => {
  it('accepts a normal message and trims it', () => {
    const r = parseContact({ name: ' Ana ', email: 'ana@example.com', message: 'Hello, are you available?' });
    expect(r).toEqual({ ok: true, value: { name: 'Ana', email: 'ana@example.com', message: 'Hello, are you available?', bot: false } });
  });

  it('flags a filled honeypot instead of rejecting', () => {
    const r = parseContact({ name: 'Bot', email: 'b@example.com', message: 'buy my product now', website: 'http://spam' });
    expect(r.ok && r.value.bot).toBe(true);
  });

  it('removes line breaks from single-line fields so they cannot inject mail headers', () => {
    const r = parseContact({ name: 'Ana\r\nBcc: x@evil.test', email: 'ana@example.com', message: 'A real message here.' });
    expect(r.ok && r.value.name).toBe('Ana  Bcc: x@evil.test');
    expect(parseContact({ name: 'Ana', email: 'ana@example.com\nBcc: x@evil.test', message: 'A real message here.' }).ok).toBe(false);
  });

  it.each([
    [{ name: 'A', email: 'a@example.com', message: 'long enough text' }],
    [{ name: 'Ana', email: 'not-an-email', message: 'long enough text' }],
    [{ name: 'Ana', email: 'a@example.com', message: 'short' }],
    [{ name: 'Ana', email: 'a@example.com', message: 'x'.repeat(5001) }],
    ['a string'],
    [null],
    [[1, 2]],
  ])('rejects %j', (body) => {
    expect(parseContact(body).ok).toBe(false);
  });
});

describe('parseApplications', () => {
  it('fills defaults and accepts both an array and { applications }', () => {
    const r = parseApplications({ applications: [validApp] });
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.value[0]).toMatchObject({ last_update: '2026-11-10', platform: '', source_url: '', notes: '' });
    expect(parseApplications([validApp]).ok).toBe(true);
  });

  it.each([
    ['unknown status', { status: 'Hired' }],
    ['bad date', { applied_at: '10/11/2026' }],
    ['impossible date', { applied_at: '2026-13-40' }],
    ['id with spaces', { id: 'a b' }],
    ['missing company', { company: '' }],
    ['javascript url', { source_url: 'javascript:alert(1)' }],
  ])('rejects %s', (_name, patch) => {
    expect(parseApplications([{ ...validApp, ...patch }]).ok).toBe(false);
  });

  it('rejects empty and oversized batches', () => {
    expect(parseApplications([]).ok).toBe(false);
    expect(parseApplications(Array.from({ length: MAX_BATCH + 1 }, () => validApp)).ok).toBe(false);
    expect(parseApplications({ nope: true }).ok).toBe(false);
  });
});

describe('bearer tokens', () => {
  it('reads the token from the Authorization header', () => {
    expect(bearer('Bearer abc')).toBe('abc');
    expect(bearer('bearer abc')).toBe('abc');
    expect(bearer('Basic abc')).toBe('');
    expect(bearer(null)).toBe('');
  });

  it('matches only the exact secret and never an unset one', async () => {
    expect(await secretsMatch('s3cret', 's3cret')).toBe(true);
    expect(await secretsMatch('s3cret', 's3cret-longer')).toBe(false);
    expect(await secretsMatch('', '')).toBe(false);
    expect(await secretsMatch('anything', undefined)).toBe(false);
    expect(await secretsMatch('', 's3cret')).toBe(false);
  });
});

describe('sync-tracker', () => {
  const header = 'date,company,role,score,status,source,cv_used,job_url,ats_url,notes,followup_date,run_id';

  it('parses quoted cells, doubled quotes and CRLF', () => {
    expect(parseCsv('a,b\r\n"x, y","say ""hi"""\r\n')).toEqual([['a', 'b'], ['x, y', 'say "hi"']]);
  });

  it('keeps APPLIED rows only and gives each a stable id', () => {
    const csv = [
      header,
      '2026-11-10,Telco A,"Analyst, BI",88,APPLIED,LinkedIn,cv.pdf,https://example.com/j/1,,first,,r1',
      '2026-11-10,Bank B,Data Analyst,70,SKIPPED,Glints,cv.pdf,https://example.com/j/2,,,,r1',
      '2026-11-11,Retail C,Planner,75,QUEUED,JobStreet,cv.pdf,https://example.com/j/3,,,,r2',
      ',Broken D,Analyst,75,APPLIED,JobStreet,cv.pdf,,,,,r2',
    ].join('\n');
    const first = mapTracker(parseCsv(csv));
    expect(first.applications).toHaveLength(1);
    expect(first.applications[0]).toMatchObject({
      applied_at: '2026-11-10', company: 'Telco A', role: 'Analyst, BI', platform: 'LinkedIn',
      status: 'Applied', source_url: 'https://example.com/j/1', notes: 'first',
    });
    expect(first.skipped).toEqual([{ line: 5, reason: 'missing date, company or role' }]);
    expect(mapTracker(parseCsv(csv)).applications[0].id).toBe(first.applications[0].id);
    // What the script produces must pass the Worker's own validation.
    expect(parseApplications(first.applications).ok).toBe(true);
  });

  it('does not count a reply row as another application', () => {
    const csv = [
      header,
      '2026-11-10,Telco A,Analyst,88,APPLIED,LinkedIn,cv.pdf,https://example.com/j/1,,first,,r1',
      '2026-11-15,Telco A,Analyst,88,APPLIED,LinkedIn,cv.pdf,https://example.com/j/1,,OUTCOME:INTERVIEW_INVITE — Interview,,r2',
      '2026-11-16,Bank B,Analyst,70,APPLIED,Glints,cv.pdf,,,asked about OUTCOME: none yet,,r2',
    ].join('\n');
    const { applications, skipped } = mapTracker(parseCsv(csv));
    expect(applications.map((a) => [a.applied_at, a.company])).toEqual([['2026-11-10', 'Telco A'], ['2026-11-16', 'Bank B']]);
    expect(skipped).toEqual([]);
  });

  it('shows the latest reply as the status of its application', () => {
    const csv = [
      header,
      '2026-11-01,Telco A,Analyst,88,APPLIED,LinkedIn,,https://example.com/j/1,,,,',
      '2026-11-02,Bank B,Analyst,70,APPLIED,Glints,,,https://ats.example.com/2,,,',
      '2026-11-03,Retail C,Planner,70,APPLIED,Glints,,,,,,',
      '2026-11-10,Retail C,Planner,70,APPLIED,Glints,,,,,,',
      '2026-11-04,Shop D,Engineer,70,APPLIED,Glints,,,,,,',
      '2026-11-09,Telco A,Analyst,88,APPLIED,LinkedIn,,https://example.com/j/1,,OUTCOME:REJECTION — No,,',
      '2026-11-05,Telco A,Analyst,88,APPLIED,LinkedIn,,https://example.com/j/1,,OUTCOME:INTERVIEW_INVITE — Talk,,',
      '2026-11-06,Bank B,Analyst,70,APPLIED,Glints,,,,OUTCOME:ASSESSMENT — Test,,',
      '2026-11-08,Retail C,Planner,70,APPLIED,Glints,,,,OUTCOME:INTERVIEW_INVITE — Talk,,',
      '2026-11-07,Shop D,Engineer,70,APPLIED,Glints,,,,OUTCOME:RECRUITER_REPLY — Hello,,',
      '2026-11-07,Nowhere E,Engineer,70,APPLIED,Glints,,,,OUTCOME:REJECTION — No,,',
    ].join('\n');
    const { applications, skipped } = mapTracker(parseCsv(csv));
    expect(applications.map((a) => [a.company, a.status, a.last_update])).toEqual([
      ['Telco A', 'Rejected', '2026-11-09'],
      ['Bank B', 'Assessment', '2026-11-06'],
      ['Retail C', 'Interview', '2026-11-08'],
      ['Retail C', 'Applied', '2026-11-10'],
      ['Shop D', 'Applied', '2026-11-04'],
    ]);
    expect(skipped).toEqual([{ line: 12, reason: 'reply matches no application' }]);
    // A reply must not change the id, or the dashboard would store a second application.
    const unanswered = mapTracker(parseCsv(csv.split('\n').slice(0, 6).join('\n'))).applications;
    expect(applications.map((a) => a.id)).toEqual(unanswered.map((a) => a.id));
    expect(toPublic(applications).map((a) => a.status)).toContain('Rejected');
    expect(parseApplications(applications).ok).toBe(true);
  });

  it('shows an offer after an interview, and keeps it when the posting closes', () => {
    const csv = [
      header,
      '2026-11-01,Telco A,Analyst,88,APPLIED,Mokahr,,,,,,',
      '2026-11-05,Telco A,Analyst,88,APPLIED,Mokahr,,,,OUTCOME:INTERVIEW_INVITE — Talk,,',
      '2026-11-08,Telco A,Analyst,88,APPLIED,Mokahr,,,,OUTCOME:OFFER — onboarding documents requested,,',
      '2026-11-09,Telco A,Analyst,88,APPLIED,Mokahr,,,,OUTCOME:UNCLEAR — job closed: posting expired,,',
    ].join('\n');
    const { applications } = mapTracker(parseCsv(csv));
    expect(applications.map((a) => [a.company, a.status, a.last_update])).toEqual([['Telco A', 'Offer', '2026-11-08']]);
    expect(parseApplications(applications).ok).toBe(true);
  });

  it('marks an expired posting Closed without hiding a real reply', () => {
    const csv = [
      header,
      '2026-11-01,Telco A,Analyst,88,APPLIED,Jobstreet,,,,,,',
      '2026-11-02,Bank B,Analyst,70,APPLIED,Jobstreet,,,,,,',
      '2026-11-03,Shop C,Analyst,70,APPLIED,Jobstreet,,,,,,',
      '2026-11-09,Telco A,Analyst,88,APPLIED,Jobstreet,,,,OUTCOME:UNCLEAR — job closed: posting expired,,',
      '2026-11-05,Bank B,Analyst,70,APPLIED,Jobstreet,,,,OUTCOME:REJECTION — No,,',
      '2026-11-09,Bank B,Analyst,70,APPLIED,Jobstreet,,,,OUTCOME:UNCLEAR — job closed: posting expired,,',
      '2026-11-09,Shop C,Analyst,70,APPLIED,Jobstreet,,,,OUTCOME:UNCLEAR — recruiter asked a question,,',
    ].join('\n');
    const { applications } = mapTracker(parseCsv(csv));
    expect(applications.map((a) => [a.company, a.status, a.last_update])).toEqual([
      ['Telco A', 'Closed', '2026-11-09'],
      ['Bank B', 'Rejected', '2026-11-05'],
      ['Shop C', 'Applied', '2026-11-03'],
    ]);
    expect(parseApplications(applications).ok).toBe(true);
  });

  it('gives two identical-looking applications different ids', () => {
    const row = '2026-11-22,Metals Co,Junior Analyst,70,APPLIED,Jobstreet,,,,';
    const csv = [header, `${row}first email,,`, `${row}second email,,`, '2026-11-23,Other,Analyst,70,APPLIED,Jobstreet,,,,,,'].join('\n');
    const { applications } = mapTracker(parseCsv(csv));
    expect(new Set(applications.map((a) => a.id)).size).toBe(3);
    // The first copy keeps the id it had before duplicates were told apart.
    const single = mapTracker(parseCsv([header, `${row}first email,,`].join('\n'))).applications;
    expect(applications[0]!.id).toBe(single[0]!.id);
  });

  it('returns nothing for a header-only tracker', () => {
    expect(mapTracker(parseCsv(header + '\n'))).toEqual({ applications: [], skipped: [] });
  });
});

describe('export-public', () => {
  const header = 'date,company,role,score,status,source,cv_used,job_url,ats_url,notes,followup_date,run_id';

  it('cuts company names to initials and keeps the legal prefix', () => {
    expect(companyInitials('PT. Prima Sentral Distribusi')).toBe('PT. PSD');
    expect(companyInitials('PT. Metrodata')).toBe('PT. MD');
    expect(companyInitials('PT Indosat Tbk')).toBe('PT. IS');
    expect(companyInitials('NextWave Technologies')).toBe('NT');
  });

  it('exports no full company name, link or note, and keeps companies apart', () => {
    const csv = [
      header,
      '2026-11-10,PT. Prima Sentral Distribusi,Data Analyst,88,APPLIED,LinkedIn,cv.pdf,https://example.com/j/1,,private note,,r1',
      '2026-11-11,PT. Pasar Segar Depok,BI Analyst,80,APPLIED,Glints,cv.pdf,https://example.com/j/2,,,,r1',
      '2026-11-12,PT. Prima Sentral Distribusi,Planner,75,APPLIED,JobStreet,cv.pdf,https://example.com/j/3,,,,r2',
    ].join('\n');
    const rows = toPublic(mapTracker(parseCsv(csv)).applications);
    expect(rows.map((r) => r.company)).toEqual(['PT. PSD', 'PT. PSD 2', 'PT. PSD']);
    expect(rows.map((r) => r.id)).toEqual(['app-0001', 'app-0002', 'app-0003']);
    expect(rows.every((r) => r.source_url === '' && r.notes === '')).toBe(true);
    expect(JSON.stringify(rows)).not.toMatch(/Prima|Pasar|example\.com|private note/);
    expect(parseApplications(rows).ok).toBe(true);
  });
});
