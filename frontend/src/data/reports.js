// Mock change feed. Each item is a change to the knowledge base that
// a generated report can include. Replace with real change detection later.
export const CHANGE_FEED = [
  { id: 'c1', kind: 'Updated', title: 'Well Integrity Management Standard (WIM-204)', detail: 'Barrier test interval reduced from 12 to 6 months for HPHT wells.', date: '2025-08-02' },
  { id: 'c2', kind: 'Added', title: 'Gulf of Mexico Lease Block Summary', detail: 'New summary covering 14 deepwater lease blocks.', date: '2025-07-18' },
  { id: 'c3', kind: 'Updated', title: 'Artificial Lift Selection Guide', detail: 'Added gas lift decision criteria for high-GOR wells.', date: '2025-06-09' },
  { id: 'c4', kind: 'Added', title: 'Drilling Cost Benchmarking 2025', detail: 'Annual benchmark published by Finance.', date: '2025-08-27' },
  { id: 'c5', kind: 'Updated', title: 'H2S Emergency Response Plan', detail: 'Revised muster point locations for Site 4 and Site 7.', date: '2025-09-05' },
  { id: 'c6', kind: 'Added', title: 'Offshore Corrosion Inspection Procedure', detail: 'New UT inspection steps for risers.', date: '2025-09-21' },
  { id: 'c7', kind: 'Added', title: 'Methane Emissions Monitoring Guidelines', detail: 'New guideline aligned with EPA OOOOb requirements.', date: '2025-10-01' },
  { id: 'c8', kind: 'Added', title: 'Pipeline Pressure Anomaly Review: Eagle Ford', detail: 'Incident RCA attributing the excursion to a failed check valve.', date: '2025-10-09' },
  { id: 'c9', kind: 'Updated', title: 'Permian Basin Q3 Production Review', detail: 'Corrected Delaware sub-basin well count from 34 to 38.', date: '2025-10-14' },
  { id: 'c10', kind: 'Updated', title: 'EOR Screening Criteria', detail: 'Added surfactant flooding salinity limits.', date: '2025-10-20' },
  { id: 'c11', kind: 'Added', title: 'Produced Water Reuse Policy', detail: 'New policy for recycling produced water in completions.', date: '2025-10-27' },
  { id: 'c12', kind: 'Updated', title: 'Methane Emissions Monitoring Guidelines', detail: 'LDAR survey frequency changed to quarterly for compressor stations.', date: '2025-11-03' },
  { id: 'c13', kind: 'Removed', title: 'Legacy Flaring Procedure (2019)', detail: 'Archived after replacement by the 2025 flaring standard.', date: '2025-11-10' },
  { id: 'c14', kind: 'Added', title: 'Subsea Tieback Design Basis', detail: 'New design basis document for the Mars-Ursa tieback project.', date: '2025-11-17' },
];

const byId = (ids) => CHANGE_FEED.filter((c) => ids.includes(c.id));

export const INITIAL_REPORTS = [
  {
    id: 'r2',
    title: 'Knowledge Base Changes: Oct 1 to Oct 20',
    createdAt: '2025-10-20T09:00:00Z',
    author: 'System',
    changes: byId(['c7', 'c8', 'c9', 'c10']),
  },
  {
    id: 'r1',
    title: 'Knowledge Base Changes: Jun 1 to Sep 30',
    createdAt: '2025-09-30T09:00:00Z',
    author: 'System',
    changes: byId(['c1', 'c2', 'c3', 'c4', 'c5', 'c6']),
  },
];
