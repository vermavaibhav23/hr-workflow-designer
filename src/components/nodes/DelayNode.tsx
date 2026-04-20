import { memo } from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';
import type { DelayNodeData } from '../../types';
import { NODE_CONFIG } from './nodeConfig';
import { useWorkflowStore } from '../../store/workflowStore';

const DelayNode = memo(({ id, data, selected }: NodeProps<DelayNodeData>) => {
  const cfg = NODE_CONFIG.delay;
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
          <span className="node-field-key">Wait</span>
          <span className="node-field-value">
            {data.duration} {data.unit}
          </span>
        </div>
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
});

DelayNode.displayName = 'DelayNode';
export default DelayNode;
