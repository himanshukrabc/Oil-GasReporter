import { CHANGE_FEED } from '../data/reports';

const MAX_CHANGES_PER_REPORT = 4;

const fmt = (d) =>
  new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

// Mock generation. Builds a report from feed items not yet included in any
// existing report. Replace with a real backend call later.
export function generateReport(existingReports) {
  const seen = new Set(existingReports.flatMap((r) => r.changes.map((c) => c.id)));
  const changes = CHANGE_FEED.filter((c) => !seen.has(c.id)).slice(0, MAX_CHANGES_PER_REPORT);

  const now = new Date();
  const last = existingReports[0];
  const from = last ? fmt(last.createdAt) : 'the beginning';

  return {
    id: `r${Date.now()}`,
    title: `Knowledge Base Changes: ${from} to ${fmt(now)}`,
    createdAt: now.toISOString(),
    author: 'You',
    changes,
  };
}
