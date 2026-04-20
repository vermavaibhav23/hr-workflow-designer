import { memo } from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';
import type { NotificationNodeData } from '../../types';
import { NODE_CONFIG } from './nodeConfig';
import { useWorkflowStore } from '../../store/workflowStore';

const CHANNEL_ICON: Record<string, string> = {
  email: '✉',
  slack: '#',
  sms: '✆',
  teams: 'T',
  webhook: '⇒',
};

const NotificationNode = memo(({ id, data, selected }: NodeProps<NotificationNodeData>) => {
  const cfg = NODE_CONFIG.notification;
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
          <span className="node-field-key">Via</span>
          <span className="node-field-value">
            {CHANNEL_ICON[data.channel] ?? '◉'} {data.channel}
          </span>
        </div>
        {data.recipients && (
          <div className="node-field">
            <span className="node-field-key">To</span>
            <span className="node-field-value">{data.recipients}</span>
          </div>
        )}
        {data.subject && (
          <div className="node-field">
            <span className="node-field-key">Subj</span>
            <span className="node-field-value">{data.subject}</span>
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
});

NotificationNode.displayName = 'NotificationNode';
export default NotificationNode;
