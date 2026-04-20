import { memo } from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';
import type { TriggerNodeData } from '../../types';
import { NODE_CONFIG } from './nodeConfig';
import { useWorkflowStore } from '../../store/workflowStore';

const TriggerNode = memo(({ id, data, selected }: NodeProps<TriggerNodeData>) => {
  const cfg = NODE_CONFIG.trigger;
  const simulationSteps = useWorkflowStore(s => s.simulationSteps);
  const step = simulationSteps.find(s => s.nodeId === id);

  const simClass = step ? ` sim-${step.status}` : '';

  return (
    <div className={`workflow-node${selected ? ' selected' : ''}${simClass}`}>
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
          <span className="node-field-key">Event</span>
          <span className="node-field-value">{data.event}</span>
        </div>
        {data.department && (
          <div className="node-field">
            <span className="node-field-key">Dept</span>
            <span className="node-field-value">{data.department}</span>
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
});

TriggerNode.displayName = 'TriggerNode';
export default TriggerNode;
