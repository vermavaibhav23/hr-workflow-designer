import { useWorkflowStore } from '../../store/workflowStore';

export const Topbar = () => {
  const {
    activeWorkflow,
    isDirty,
    saving,
    sidebarOpen,
    setSidebarOpen,
    saveWorkflow,
    closeWorkflow,
    runSimulation,
    simulationRunning,
    nodes,
    setActivePanel,
  } = useWorkflowStore();

  if (!activeWorkflow) {
    return (
      <header className="topbar">
        <div className="topbar-logo">
          <span style={{ fontSize: 18 }}>⬡</span>
          <span>HR Workflow <span className="accent">Designer</span></span>
        </div>
        <div className="topbar-spacer" />
        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Tredence Case Study</span>
      </header>
    );
  }

  return (
    <header className="topbar">
      <button
        className="btn btn-ghost btn-icon"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        title="Toggle sidebar"
      >
        <span style={{ fontSize: 16 }}>{sidebarOpen ? '◧' : '□'}</span>
      </button>

      <div className="topbar-logo">
        <span style={{ fontSize: 18 }}>⬡</span>
        <span>HR<span className="accent">WD</span></span>
      </div>

      <div className="topbar-divider" />

      <div className="topbar-workflow-name">{activeWorkflow.name}</div>

      <span className={`topbar-badge ${isDirty ? 'dirty' : activeWorkflow.status}`}>
        {isDirty ? 'Unsaved' : activeWorkflow.status}
      </span>

      <div className="topbar-spacer" />

      <div className="topbar-actions">
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => { setActivePanel('simulation'); runSimulation(); }}
          disabled={simulationRunning || nodes.length === 0}
        >
          {simulationRunning ? (
            <><span className="loading-spinner" style={{ width: 12, height: 12 }} /> Running</>
          ) : (
            <><span>▶</span> Simulate</>
          )}
        </button>

        <button
          className="btn btn-secondary btn-sm"
          onClick={saveWorkflow}
          disabled={saving || !isDirty}
        >
          {saving ? (
            <><span className="loading-spinner" style={{ width: 12, height: 12 }} /> Saving</>
          ) : (
            <><span>↓</span> Save</>
          )}
        </button>

        <button
          className="btn btn-ghost btn-sm"
          onClick={closeWorkflow}
          title="Back to dashboard"
        >
          ← Back
        </button>
      </div>
    </header>
  );
};
