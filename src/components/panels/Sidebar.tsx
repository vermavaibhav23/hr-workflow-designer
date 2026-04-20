import type { DragEvent } from 'react';
import { useWorkflowStore } from '../../store/workflowStore';
import { NODE_CONFIG } from '../nodes/nodeConfig';
import { NodeForm } from '../forms/NodeForms';
import type { NodeType } from '../../types';

// ==================== PALETTE PANEL ====================
const NodePaletteItem = ({ type }: { type: NodeType }) => {
  const cfg = NODE_CONFIG[type];

  const onDragStart = (e: DragEvent<HTMLDivElement>) => {
    e.dataTransfer.setData('application/reactflow-type', type);
    e.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="palette-item" draggable onDragStart={onDragStart}>
      <div className="palette-item-icon" style={{ background: cfg.bg, color: cfg.color }}>
        <span style={{ fontSize: 16 }}>{cfg.emoji}</span>
      </div>
      <div className="palette-item-info">
        <div className="palette-item-name">{cfg.label}</div>
        <div className="palette-item-desc">{cfg.description}</div>
      </div>
    </div>
  );
};

const PalettePanel = () => (
  <div className="sidebar-content">
    <div className="sidebar-section">
      <div className="sidebar-section-title">Drag to Canvas</div>
      {(Object.keys(NODE_CONFIG) as NodeType[]).map(type => (
        <NodePaletteItem key={type} type={type} />
      ))}
    </div>
    <div className="sidebar-section">
      <div className="sidebar-section-title">Tips</div>
      <div style={{ padding: '4px 4px', fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.6 }}>
        • Drag nodes from above onto the canvas<br />
        • Click a node to edit its properties<br />
        • Drag from a node handle to connect<br />
        • Delete key removes selected items
      </div>
    </div>
  </div>
);

// ==================== PROPERTIES PANEL ====================
const PropertiesPanel = () => {
  const { selectedNodeId, nodes, deleteNode } = useWorkflowStore();

  const selectedNode = nodes.find(n => n.id === selectedNodeId);

  if (!selectedNode) {
    return (
      <div className="sidebar-content">
        <div className="properties-empty">
          <div className="properties-empty-icon" style={{ fontSize: 32 }}>⚙</div>
          <p>Select a node on the canvas to edit its properties</p>
        </div>
      </div>
    );
  }

  const cfg = NODE_CONFIG[selectedNode.type as NodeType];

  return (
    <div className="sidebar-content">
      <div className="properties-panel">
        <div className="prop-header" style={{ background: cfg.bg, border: `1px solid ${cfg.color}33` }}>
          <div style={{ fontSize: 24 }}>{cfg.emoji}</div>
          <div className="prop-header-info">
            <div className="prop-header-type" style={{ color: cfg.color }}>{cfg.label} Node</div>
            <div className="prop-header-label">{selectedNode.data.label}</div>
          </div>
        </div>

        <NodeForm
          nodeId={selectedNode.id}
          nodeType={selectedNode.type as NodeType}
          data={selectedNode.data}
        />

        <button className="delete-node-btn" onClick={() => deleteNode(selectedNode.id)}>
          <span>✕</span> Delete Node
        </button>
      </div>
    </div>
  );
};

// ==================== SIMULATION PANEL ====================
const SimulationPanel = () => {
  const {
    simulation,
    simulationRunning,
    simulationSteps,
    runSimulation,
    clearSimulation,
    activeWorkflow,
    nodes,
  } = useWorkflowStore();

  const statusText = simulationRunning
    ? 'Running…'
    : simulation?.status === 'completed'
    ? 'Completed'
    : simulation?.status === 'failed'
    ? 'Failed'
    : 'Idle';

  const statusClass = simulationRunning
    ? 'running'
    : simulation?.status ?? 'idle';

  const successCount = simulationSteps.filter(s => s.status === 'success').length;
  const failCount = simulationSteps.filter(s => s.status === 'failed').length;
  const totalMs = simulation?.endTime && simulation?.startTime
    ? simulation.endTime - simulation.startTime
    : null;

  const STEP_ICON: Record<string, string> = {
    pending: '○',
    running: '◌',
    success: '●',
    failed: '✕',
    skipped: '—',
  };

  const STEP_COLOR: Record<string, string> = {
    pending: 'var(--text-muted)',
    running: 'var(--warning)',
    success: 'var(--success)',
    failed: 'var(--error)',
    skipped: 'var(--text-muted)',
  };

  return (
    <div className="sidebar-content">
      <div className="simulation-panel">
        <div className="simulation-header">
          <div className="sim-status-bar">
            <div className={`sim-status-indicator ${statusClass}`} />
            <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>Status:</span>
            <span style={{ color: 'var(--text-primary)', flex: 1 }}>{statusText}</span>
            {simulation && (
              <button
                className="btn btn-ghost btn-sm"
                onClick={clearSimulation}
                style={{ padding: '2px 6px', fontSize: 11 }}
              >
                Clear
              </button>
            )}
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <button
              className="btn btn-primary"
              style={{ flex: 1, justifyContent: 'center' }}
              onClick={runSimulation}
              disabled={simulationRunning || !activeWorkflow || nodes.length === 0}
            >
              {simulationRunning ? (
                <><span className="loading-spinner" style={{ width: 12, height: 12 }} /> Running…</>
              ) : (
                '▶ Run Simulation'
              )}
            </button>
          </div>
        </div>

        {simulationSteps.length > 0 && (
          <div className="sim-steps">
            <div className="sidebar-section-title" style={{ padding: 0 }}>Execution Trace</div>
            {simulationSteps.map((step, i) => (
              <div key={`${step.nodeId}-${i}`} className={`sim-step ${step.status}`}>
                <div className="sim-step-icon" style={{ color: STEP_COLOR[step.status], fontFamily: 'var(--font-mono)', fontSize: 13 }}>
                  {STEP_ICON[step.status]}
                </div>
                <div className="sim-step-content">
                  <div className="sim-step-label">{step.nodeLabel}</div>
                  <div className="sim-step-message">{step.message}</div>
                  {step.duration && (
                    <div className="sim-step-duration">{step.duration}ms</div>
                  )}
                </div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  {NODE_CONFIG[step.nodeType]?.emoji}
                </div>
              </div>
            ))}
          </div>
        )}

        {simulation && !simulationRunning && (
          <div className={`sim-summary ${simulation.status}`}>
            <div className="sim-summary-title">
              {simulation.status === 'completed' ? '✓ Simulation Complete' : '✕ Simulation Failed'}
            </div>
            <div className="sim-summary-stats">
              <div className="sim-stat">
                <div className="sim-stat-value" style={{ color: 'var(--success)' }}>{successCount}</div>
                <div className="sim-stat-label">Passed</div>
              </div>
              <div className="sim-stat">
                <div className="sim-stat-value" style={{ color: 'var(--error)' }}>{failCount}</div>
                <div className="sim-stat-label">Failed</div>
              </div>
              {totalMs && (
                <div className="sim-stat">
                  <div className="sim-stat-value" style={{ color: 'var(--accent)' }}>{(totalMs / 1000).toFixed(1)}s</div>
                  <div className="sim-stat-label">Duration</div>
                </div>
              )}
            </div>
          </div>
        )}

        {!simulationRunning && simulationSteps.length === 0 && (
          <div className="properties-empty">
            <div style={{ fontSize: 28, opacity: 0.3 }}>▶</div>
            <p>Run a simulation to trace workflow execution step by step</p>
          </div>
        )}
      </div>
    </div>
  );
};

// ==================== MAIN SIDEBAR ====================
export const Sidebar = () => {
  const { sidebarOpen, activePanel, setActivePanel } = useWorkflowStore();

  const TABS: Array<{ id: 'palette' | 'properties' | 'simulation'; label: string }> = [
    { id: 'palette', label: 'Palette' },
    { id: 'properties', label: 'Properties' },
    { id: 'simulation', label: 'Simulate' },
  ];

  return (
    <aside className={`sidebar${sidebarOpen ? '' : ' collapsed'}`}>
      <div className="sidebar-tabs">
        {TABS.map(t => (
          <div
            key={t.id}
            className={`sidebar-tab${activePanel === t.id ? ' active' : ''}`}
            onClick={() => setActivePanel(t.id)}
          >
            {t.label}
          </div>
        ))}
      </div>

      {activePanel === 'palette' && <PalettePanel />}
      {activePanel === 'properties' && <PropertiesPanel />}
      {activePanel === 'simulation' && <SimulationPanel />}
    </aside>
  );
};
