import { useWorkflowStore } from './store/workflowStore';
import { Topbar } from './components/panels/Topbar';
import { Sidebar } from './components/panels/Sidebar';
import { WorkflowCanvas } from './components/panels/WorkflowCanvas';
import { Dashboard } from './components/panels/Dashboard';
import './styles/global.css';

function App() {
  const activeWorkflow = useWorkflowStore(s => s.activeWorkflow);

  return (
    <div className="app">
      <Topbar />
      <div className="app-body">
        {activeWorkflow ? (
          <>
            <Sidebar />
            <div className="canvas-wrapper">
              <WorkflowCanvas />
            </div>
          </>
        ) : (
          <Dashboard />
        )}
      </div>
    </div>
  );
}

export default App;
