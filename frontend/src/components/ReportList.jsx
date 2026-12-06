import { useState } from 'react';
import { formatDateTime, formatDate } from '../utils/format';

function ReportItem({ report }) {
  const [open, setOpen] = useState(false);
  const count = report.changes.length;

  return (
    <li className="report">
      <button className="report-row" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span className={`chevron ${open ? 'open' : ''}`} aria-hidden="true">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M4 2.5l3.5 3.5L4 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="col-title">{report.title}</span>
        <span className="col-date">{formatDateTime(report.createdAt)}</span>
        <span className="col-author">{report.author}</span>
        <span className="col-count">{count} {count === 1 ? 'change' : 'changes'}</span>
      </button>

      {open && (
        <div className="report-body">
          {count === 0 ? (
            <p className="muted">No changes since the previous report.</p>
          ) : (
            <ul className="changes">
              {report.changes.map((c) => (
                <li key={c.id}>
                  <span className={`kind kind-${c.kind.toLowerCase()}`}>{c.kind}</span>
                  <div>
                    <div className="change-title">{c.title}</div>
                    <div className="change-detail">{c.detail}</div>
                  </div>
                  <span className="change-date">{formatDate(c.date)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </li>
  );
}

export default function ReportList({ reports }) {
  return (
    <div className="reports">
      <div className="reports-head">
        <span className="col-title">Report</span>
        <span className="col-date">Generated</span>
        <span className="col-author">By</span>
        <span className="col-count">Changes</span>
      </div>
      <ul>
        {reports.map((r) => (
          <ReportItem key={r.id} report={r} />
        ))}
      </ul>
    </div>
  );
}
