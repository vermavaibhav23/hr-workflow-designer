import { memo } from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';
import type { ActionNodeData } from '../../types';
import { NODE_CONFIG } from './nodeConfig';
import { useWorkflowStore } from '../../store/workflowStore';

const PRIORITY_DOT: Record<string, string> = {
  low: '#5a5f73',
  medium: 'var(--node-condition)',
  high: 'var(--error)',
  critical: '#ff3860',
};

const ActionNode = memo(({ id, data, selected }: NodeProps<ActionNodeData>) => {
  const cfg = NODE_CONFIG.action;
  const simulationSteps = useWorkflowStore(s => s.simulationSteps);
  const step = simulationSteps.find(s => s.nodeId === id);
  const simClass = step ? ` sim-${step.status}` : '';

  return (
    <div className={`workflow-node${selected ? ' selected' : ''}${simClass}`}>
      <Handle type="target" position={Position.Left} />
      <div className="node-header">
        <div className="node-icon" style={{ background: cfg.bg, color: cfg.color }}>
          <span style={{ fontSize: 14 }}>{cfg.emoji}</span>
        </div>
        <div className="node-header-info">
          <div className="node-type-badge" style={{ color: cfg.color }}>{cfg.label}</div>
          <div className="node-label">{data.label}</div>
        </div>
      </div>
      <div className="node-body">
        <div className="node-field">
          <span className="node-field-key">Type</span>
          <span className="node-field-value">{data.actionType.replace(/_/g, ' ')}</span>
        </div>
        {data.assignee && (
          <div className="node-field">
            <span className="node-field-key">To</span>
            <span className="node-field-value">{data.assignee}</span>
          </div>
        )}
        <div className="node-field">
          <span className="node-field-key">Priority</span>
          <span className="node-field-value" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: PRIORITY_DOT[data.priority] ?? '#888', display: 'inline-block' }} />
            {data.priority}
          </span>
        </div>
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
});

ActionNode.displayName = 'ActionNode';
export default ActionNode;
