import { memo } from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';
import type { ConditionNodeData } from '../../types';
import { NODE_CONFIG } from './nodeConfig';
import { useWorkflowStore } from '../../store/workflowStore';

const OPERATOR_LABELS: Record<string, string> = {
  equals: '=',
  not_equals: '≠',
  greater_than: '>',
  less_than: '<',
  contains: '∋',
  not_contains: '∌',
};

const ConditionNode = memo(({ id, data, selected }: NodeProps<ConditionNodeData>) => {
  const cfg = NODE_CONFIG.condition;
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
          <span className="node-field-key">If</span>
          <span className="node-field-value">
            {data.field} {OPERATOR_LABELS[data.operator] ?? data.operator} {data.value || '…'}
          </span>
        </div>
      </div>
      <Handle type="source" position={Position.Right} id="true" style={{ top: '35%' }} />
      <Handle type="source" position={Position.Right} id="false" style={{ top: '65%' }} />
    </div>
  );
});

ConditionNode.displayName = 'ConditionNode';
export default ConditionNode;
