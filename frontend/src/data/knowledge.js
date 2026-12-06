// Mock knowledge documents. Replace with a real retrieval backend later.
export const KNOWLEDGE_DOCS = [
  {
    id: 'k1',
    title: 'Permian Basin Q3 Production Review',
    type: 'Report',
    source: 'Operations',
    updated: '2025-10-14',
    tags: ['permian', 'production', 'q3'],
    snippet:
      'Permian Basin output averaged 412 kboe/d in Q3, up 6% quarter over quarter, driven by 38 new wells brought online across the Midland and Delaware sub-basins.',
  },
  {
    id: 'k2',
    title: 'Well Integrity Management Standard (WIM-204)',
    type: 'Standard',
    source: 'HSE',
    updated: '2025-08-02',
    tags: ['well integrity', 'barriers', 'safety', 'compliance'],
    snippet:
      'Defines requirements for maintaining two independent well barriers throughout the well lifecycle, including testing frequency, acceptance criteria, and escalation paths.',
  },
  {
    id: 'k3',
    title: 'Offshore Platform Corrosion Inspection Procedure',
    type: 'Procedure',
    source: 'Asset Integrity',
    updated: '2025-09-21',
    tags: ['corrosion', 'inspection', 'offshore', 'maintenance'],
    snippet:
      'Step-by-step guidance for ultrasonic thickness testing on topside piping and risers, with recommended inspection intervals based on corrosion rate and consequence class.',
  },
  {
    id: 'k4',
    title: 'Methane Emissions Monitoring Guidelines',
    type: 'Guideline',
    source: 'Environment',
    updated: '2025-10-01',
    tags: ['methane', 'emissions', 'flaring', 'regulatory'],
    snippet:
      'Outlines leak detection and repair (LDAR) cadence, optical gas imaging requirements, and reporting thresholds aligned with current EPA OOOOb rules.',
  },
  {
    id: 'k5',
    title: 'Gulf of Mexico Lease Block Summary',
    type: 'Summary',
    source: 'Subsurface',
    updated: '2025-07-18',
    tags: ['gulf of mexico', 'lease', 'reserves', 'offshore'],
    snippet:
      'Summarises working interests, estimated proved reserves, and drilling schedules for 14 active lease blocks in the deepwater Gulf of Mexico.',
  },
  {
    id: 'k6',
    title: 'Artificial Lift Selection Guide',
    type: 'Guideline',
    source: 'Production Engineering',
    updated: '2025-06-09',
    tags: ['artificial lift', 'esp', 'rod pump', 'gas lift', 'production'],
    snippet:
      'Compares rod pumps, ESPs, and gas lift across rate, depth, GOR, and solids tolerance, with a decision matrix for unconventional wells.',
  },
  {
    id: 'k7',
    title: 'Hydrogen Sulfide (H2S) Emergency Response Plan',
    type: 'Procedure',
    source: 'HSE',
    updated: '2025-09-05',
    tags: ['h2s', 'emergency', 'safety', 'response'],
    snippet:
      'Details alarm setpoints, muster procedures, breathing apparatus requirements, and communication protocols for sour gas incidents at gathering and processing sites.',
  },
  {
    id: 'k8',
    title: 'Pipeline Pressure Anomaly Review: Eagle Ford Gathering',
    type: 'Incident',
    source: 'Midstream',
    updated: '2025-10-09',
    tags: ['pipeline', 'pressure', 'eagle ford', 'midstream', 'incident'],
    snippet:
      'Root cause analysis of a transient pressure excursion on the 16-inch gathering line, attributed to a failed check valve. Corrective actions are scheduled for Q4.',
  },
  {
    id: 'k9',
    title: 'Drilling Cost Benchmarking 2025',
    type: 'Report',
    source: 'Finance',
    updated: '2025-08-27',
    tags: ['drilling', 'cost', 'benchmark', 'capex'],
    snippet:
      'Average drilled and completed cost per lateral foot fell 4% year over year, with the largest savings from simul-frac and reduced non-productive time.',
  },
  {
    id: 'k10',
    title: 'Enhanced Oil Recovery Screening Criteria',
    type: 'Guideline',
    source: 'Reservoir Engineering',
    updated: '2025-05-23',
    tags: ['eor', 'co2', 'reservoir', 'recovery'],
    snippet:
      'Screening criteria for CO2, polymer, and surfactant flooding based on reservoir temperature, permeability, oil gravity, and salinity.',
  },
];

export const SUGGESTED_QUERIES = [
  'Methane emissions requirements',
  'Well barrier testing',
  'Permian production',
  'H2S response',
];
