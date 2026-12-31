#!/usr/bin/env node
// Pushes applied jobs from the apply-job-daily tracker CSV to the portfolio
// dashboard (POST /api/applications). Safe to run after every apply-job-daily
// run: rows are upserted by id, and a row's id is derived from its content.
//
//   INGEST_TOKEN=... PORTFOLIO_URL=https://farisradifana.my.id \
//     node scripts/sync-tracker.mjs "F:\apply-job\ai-job-apply\data\tracker.csv"
//
// Add --dry-run to print what would be sent without sending it.
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const BATCH = 200;
const MAX_ATTEMPTS = 3;
const TIMEOUT_MS = 15_000;
// Same value as OUTCOME_PREFIX in ai-job-apply's models.py.
const OUTCOME_PREFIX = 'OUTCOME:';
// Reply classes from ai-job-apply's inbox.py that move an application to another status.
// OFFER is not one of them: it is recorded by hand once the employer selects the candidate.
const REPLY_STATUS = new Map([
  ['INTERVIEW_INVITE', 'Interview'],
  ['ASSESSMENT', 'Assessment'],
  ['OFFER', 'Offer'],
  ['REJECTION', 'Rejected'],
]);
// An UNCLEAR reply whose text starts with this means the posting expired or was
// closed. It ends an open application but never hides an employer's real reply.
const JOB_CLOSED = /^job closed\b/i;
const OPEN = new Set(['Applied', 'Viewed']);

/**
 * Id derived from a row's content. Two separate applications with the same date,
 * company, role and link would collide, so the second and later ones add their
 * occurrence number. The first keeps the plain hash, so existing ids do not change.
 */
function applicationId(content, counts) {
  const hash = (v) => createHash('sha256').update(v).digest('hex').slice(0, 24);
  const base = hash(content);
  const n = (counts.get(base) ?? 0) + 1;
  counts.set(base, n);
  return n === 1 ? base : hash(`${content}|#${n}`);
}

/** RFC 4180 parser: quoted fields, doubled quotes, CRLF or LF. Returns rows of cells. */
export function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;
  const src = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (quoted) {
      if (c === '"' && src[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') {
      row.push(cell);
      cell = '';
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && src[i + 1] === '\n') i++;
      row.push(cell);
      cell = '';
      if (row.some((v) => v !== '')) rows.push(row);
      row = [];
    } else cell += c;
  }
  row.push(cell);
  if (row.some((v) => v !== '')) rows.push(row);
  return rows;
}

/**
 * Tracker rows -> dashboard applications. Only rows with status APPLIED count:
 * QUEUED, SKIPPED, BLOCKED and FOUND are not applications, and neither are the
 * reply rows the mail scan appends (status APPLIED, notes "OUTCOME:..."). The
 * latest such reply sets the status and last update of the application it answers:
 * the newest one with the same job_url (else company and role) sent by that date.
 * Returns { applications, skipped } where skipped lists rows that could not be mapped.
 */
export function mapTracker(rows) {
  const [header, ...body] = rows;
  if (!header) return { applications: [], skipped: [] };
  const col = Object.fromEntries(header.map((name, i) => [name.trim().toLowerCase(), i]));
  for (const required of ['date', 'company', 'role', 'status']) {
    if (!(required in col)) throw new Error(`Tracker CSV has no "${required}" column.`);
  }
  const get = (row, name) => (col[name] === undefined ? '' : (row[col[name]] ?? '').trim());

  const applications = [];
  const replies = [];
  const byJob = new Map(); // job key -> its applications
  const idCount = new Map(); // base id -> rows that produced it
  const skipped = [];
  body.forEach((row, i) => {
    if (get(row, 'status').toUpperCase() !== 'APPLIED') return;
    const date = get(row, 'date').slice(0, 10);
    const company = get(row, 'company');
    const role = get(row, 'role');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !company || !role) {
      skipped.push({ line: i + 2, reason: 'missing date, company or role' });
      return;
    }
    const key = get(row, 'job_url') || `${company}|${role}`;
    const note = get(row, 'notes');
    if (note.startsWith(OUTCOME_PREFIX)) {
      const body = note.slice(OUTCOME_PREFIX.length);
      const cls = body.split(' ', 1)[0];
      const text = body.slice(cls.length).replace(/^\s*[—-]\s*/, '');
      const status = REPLY_STATUS.get(cls) ?? (cls === 'UNCLEAR' && JOB_CLOSED.test(text) ? 'Closed' : undefined);
      if (status) replies.push({ key, date, status, line: i + 2 });
      return;
    }
    const url = get(row, 'job_url') || get(row, 'ats_url');
    const application = {
      id: applicationId([date, company, role, url].join('|').toLowerCase(), idCount),
      applied_at: date,
      company,
      role,
      platform: get(row, 'source'),
      location: '',
      work_type: '',
      seniority: '',
      source_url: /^https?:\/\//i.test(url) ? url : '',
      status: 'Applied',
      last_update: date,
      notes: note,
    };
    applications.push(application);
    byJob.set(key, [...(byJob.get(key) ?? []), application]);
  });

  for (const reply of replies.sort((a, b) => a.date.localeCompare(b.date))) {
    const sent = (byJob.get(reply.key) ?? []).filter((a) => a.applied_at <= reply.date);
    const target = sent.sort((a, b) => a.applied_at.localeCompare(b.applied_at)).at(-1);
    if (!target) {
      skipped.push({ line: reply.line, reason: 'reply matches no application' });
      continue;
    }
    if (reply.status !== 'Closed' || OPEN.has(target.status)) Object.assign(target, { status: reply.status, last_update: reply.date });
  }
  return { applications, skipped };
}

async function post(url, token, applications) {
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
        body: JSON.stringify({ applications }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (res.ok) return;
      const detail = (await res.text()).slice(0, 200);
      // 4xx will not get better on retry, except 429.
      if (res.status < 500 && res.status !== 429) throw Object.assign(new Error(`HTTP ${res.status}: ${detail}`), { fatal: true });
      throw new Error(`HTTP ${res.status}: ${detail}`);
    } catch (err) {
      if (err.fatal || attempt === MAX_ATTEMPTS) throw err;
      await new Promise((r) => setTimeout(r, attempt * 2000));
    }
  }
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const file = args.find((a) => !a.startsWith('--')) ?? process.env.TRACKER_CSV;
  if (!file) throw new Error('Pass the tracker CSV path as an argument or set TRACKER_CSV.');

  const { applications, skipped } = mapTracker(parseCsv(await readFile(file, 'utf8')));
  for (const s of skipped) console.warn(`skipped line ${s.line}: ${s.reason}`);
  if (applications.length === 0) {
    console.log('No APPLIED rows in the tracker. Nothing to send.');
    return;
  }
  if (dryRun) {
    console.log(`Dry run: ${applications.length} application(s) would be sent.`);
    return;
  }

  const base = process.env.PORTFOLIO_URL;
  const token = process.env.INGEST_TOKEN;
  if (!base || !token) throw new Error('Set PORTFOLIO_URL and INGEST_TOKEN in the environment.');
  const url = new URL('/api/applications', base).href;
  for (let i = 0; i < applications.length; i += BATCH) {
    await post(url, token, applications.slice(i, i + BATCH));
  }
  console.log(`Sent ${applications.length} application(s) to ${new URL(base).host}.`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  main().catch((err) => {
    console.error(`sync-tracker failed: ${err.message}`);
    process.exit(1);
  });
}
