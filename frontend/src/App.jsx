import { useState } from 'react';
import Sidebar from './components/Sidebar';
import KnowledgePage from './pages/KnowledgePage';
import WorkflowsPage from './pages/WorkflowsPage';
import MemoryPage from './pages/MemoryPage';
import { KnowledgeIcon, WorkflowsIcon, MemoryIcon } from './components/icons';
import { INITIAL_REPORTS } from './data/reports';
import { generateReport } from './services/reportService';

const NAV_ITEMS = [
  { id: 'knowledge', label: 'Knowledge', icon: <KnowledgeIcon /> },
  { id: 'workflows', label: 'Workflows', icon: <WorkflowsIcon /> },
  { id: 'memory', label: 'Memory', icon: <MemoryIcon /> },
];

// Mock signed-in user.
const USER = { name: 'Aman Bhardwaj', role: 'Operations' };

export default function App() {
  const [view, setView] = useState('knowledge');
  const [reports, setReports] = useState(INITIAL_REPORTS);

  const handleGenerate = () => {
    setReports((prev) => [generateReport(prev), ...prev]);
  };

  return (
    <div className="shell">
      <Sidebar items={NAV_ITEMS} activeId={view} onSelect={setView} user={USER} />
      <main className="main">
        {view === 'knowledge' && <KnowledgePage />}
        {view === 'workflows' && <WorkflowsPage reports={reports} onGenerate={handleGenerate} />}
        {view === 'memory' && <MemoryPage />}
      </main>
    </div>
  );
}
