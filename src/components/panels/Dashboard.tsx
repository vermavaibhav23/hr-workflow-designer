import { useEffect, useState } from 'react';
import { useWorkflowStore } from '../../store/workflowStore';
import type { Workflow } from '../../types';

const formatDate = (iso: string) => {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

// ---- Create Workflow Modal ----
const CreateModal = ({ onClose }: { onClose: () => void }) => {
  const { createWorkflow } = useWorkflowStore();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (!name.trim()) return;
    setLoading(true);
    await createWorkflow(name.trim(), description.trim());
    setLoading(false);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-title">New Workflow</div>

        <div className="form-group">
          <label className="form-label">Workflow Name</label>
          <input
            className="form-input"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="e.g. Offboarding Process"
            autoFocus
            onKeyDown={e => e.key === 'Enter' && handleCreate()}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Description</label>
          <textarea
            className="form-textarea"
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="What does this workflow automate?"
          />
        </div>

        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button
            className="btn btn-primary"
            onClick={handleCreate}
            disabled={!name.trim() || loading}
          >
            {loading ? <><span className="loading-spinner" style={{ width: 12, height: 12 }} /> Creating…</> : 'Create Workflow'}
          </button>
        </div>
      </div>
    </div>
  );
};

// ---- Workflow Card ----
const WorkflowCard = ({ workflow }: { workflow: Workflow }) => {
  const { openWorkflow, deleteWorkflow } = useWorkflowStore();

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm(`Delete "${workflow.name}"? This cannot be undone.`)) {
      deleteWorkflow(workflow.id);
    }
  };

  return (
    <div className="workflow-card" onClick={() => openWorkflow(workflow.id)}>
      <div className="wf-card-header">
        <div className="wf-card-title">{workflow.name}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          <span className={`tag tag-${workflow.status}`}>{workflow.status}</span>
          <div className="wf-card-actions">
            <button
              className="btn btn-ghost btn-icon btn-sm"
              onClick={handleDelete}
              title="Delete workflow"
              style={{ color: 'var(--error)', fontSize: 13 }}
            >
              ✕
            </button>
          </div>
        </div>
      </div>

      <div className="wf-card-desc">{workflow.description || 'No description'}</div>

      <div className="wf-card-meta">
        <div className="wf-card-counts">
          <div className="wf-count">
            <span style={{ color: 'var(--text-muted)' }}>⬡</span>
            <span>{workflow.nodes.length} nodes</span>
          </div>
          <div className="wf-count">
            <span style={{ color: 'var(--text-muted)' }}>→</span>
            <span>{workflow.edges.length} edges</span>
          </div>
        </div>
        <span>Updated {formatDate(workflow.updatedAt)}</span>
      </div>
    </div>
  );
};

// ---- Dashboard ----
export const Dashboard = () => {
  const { workflows, loadWorkflows, loadingWorkflows } = useWorkflowStore();
  const [showCreate, setShowCreate] = useState(false);

  useEffect(() => {
    loadWorkflows();
  }, [loadWorkflows]);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
          <span style={{ fontSize: 32 }}>⬡</span>
          <div>
            <div className="dashboard-title">HR Workflow Designer</div>
            <div className="dashboard-subtitle">
              Build, visualize, and simulate HR automation workflows — Tredence Case Study
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-actions">
        <button className="btn btn-primary" onClick={() => setShowCreate(true)}>
          <span>+</span> New Workflow
        </button>
        <button className="btn btn-secondary" onClick={loadWorkflows} disabled={loadingWorkflows}>
          {loadingWorkflows
            ? <><span className="loading-spinner" style={{ width: 12, height: 12 }} /> Loading</>
            : '↻ Refresh'
          }
        </button>
        <span style={{ fontSize: 12, color: 'var(--text-muted)', marginLeft: 4 }}>
          {workflows.length} workflow{workflows.length !== 1 ? 's' : ''}
        </span>
      </div>

      {loadingWorkflows && workflows.length === 0 ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: 60, color: 'var(--text-muted)', gap: 10, alignItems: 'center' }}>
          <span className="loading-spinner" /> Loading workflows…
        </div>
      ) : workflows.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)' }}>
          <div style={{ fontSize: 40, marginBottom: 12, opacity: 0.3 }}>⬡</div>
          <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 6, color: 'var(--text-secondary)' }}>No workflows yet</div>
          <div style={{ fontSize: 13 }}>Create your first workflow to get started</div>
        </div>
      ) : (
        <div className="workflow-grid">
          {workflows.map(wf => (
            <WorkflowCard key={wf.id} workflow={wf} />
          ))}
        </div>
      )}

      {showCreate && <CreateModal onClose={() => setShowCreate(false)} />}
    </div>
  );
};
