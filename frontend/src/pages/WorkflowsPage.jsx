import ReportList from '../components/ReportList';

export default function WorkflowsPage({ reports, onGenerate }) {
  return (
    <div className="page wide">
      <header className="page-header">
        <div>
          <h1 className="page-title">Workflows</h1>
          <p className="muted">Changes to the knowledge base since the previous report.</p>
        </div>
        <button className="btn-primary" onClick={onGenerate}>
          Generate Report
        </button>
      </header>
      <ReportList reports={reports} />
    </div>
  );
}
