const ICON_PROPS = {
  width: 20, height: 20, viewBox: '0 0 20 20', fill: 'none', stroke: 'currentColor',
  strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round',
};

const SOURCES = [
  {
    id: 'pdf',
    title: 'Upload PDF',
    description: 'Add manuals, standards and reports as documents.',
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M11.5 2.5H6a1.5 1.5 0 0 0-1.5 1.5v12A1.5 1.5 0 0 0 6 17.5h8a1.5 1.5 0 0 0 1.5-1.5V6.5l-4-4z" />
        <path d="M11.5 2.5v4h4M10 9.5v5M7.8 11.7L10 9.5l2.2 2.2" />
      </svg>
    ),
  },
  {
    id: 'scada',
    title: 'Connect SCADA',
    description: 'Sync live operational data from field systems.',
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M2.5 10h3l2-5 3 10 2-5h5" />
      </svg>
    ),
  },
  {
    id: 'erp',
    title: 'Connect ERP',
    description: 'Link work orders, assets and financial records.',
    icon: (
      <svg {...ICON_PROPS}>
        <rect x="3" y="3" width="6" height="6" rx="1" />
        <rect x="11" y="3" width="6" height="6" rx="1" />
        <rect x="3" y="11" width="6" height="6" rx="1" />
        <rect x="11" y="11" width="6" height="6" rx="1" />
      </svg>
    ),
  },
];

export default function MemoryPage() {
  return (
    <div className="page wide">
      <header className="page-header">
        <div>
          <h1 className="page-title">Memory</h1>
          <p className="muted">Add sources for Oilsi to learn from.</p>
        </div>
      </header>
      <div className="memory">
        {SOURCES.map((s) => (
          <button key={s.id} className="memory-item">
            <span className="memory-icon">{s.icon}</span>
            <span className="memory-title">{s.title}</span>
            <span className="memory-desc">{s.description}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
