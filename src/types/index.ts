export type NodeType = 'trigger' | 'condition' | 'action' | 'notification' | 'delay';

export interface TriggerNodeData {
  label: string;
  event: string;
  department: string;
  description: string;
}

export interface ConditionNodeData {
  label: string;
  field: string;
  operator: string;
  value: string;
  description: string;
}

export interface ActionNodeData {
  label: string;
  actionType: string;
  assignee: string;
  priority: string;
  description: string;
}

export interface NotificationNodeData {
  label: string;
  channel: string;
  recipients: string;
  template: string;
  subject: string;
  description: string;
}

export interface DelayNodeData {
  label: string;
  duration: number;
  unit: string;
  description: string;
}

export type WorkflowNodeData =
  | TriggerNodeData
  | ConditionNodeData
  | ActionNodeData
  | NotificationNodeData
  | DelayNodeData;

export interface WorkflowNode {
  id: string;
  type: NodeType;
  position: { x: number; y: number };
  data: WorkflowNodeData;
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
  animated?: boolean;
}

export interface Workflow {
  id: string;
  name: string;
  description: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  createdAt: string;
  updatedAt: string;
  status: 'draft' | 'active' | 'archived';
}

export interface SimulationStep {
  nodeId: string;
  nodeLabel: string;
  nodeType: NodeType;
  status: 'pending' | 'running' | 'success' | 'failed' | 'skipped';
  message: string;
  timestamp: number;
  duration?: number;
}

export interface SimulationResult {
  workflowId: string;
  status: 'running' | 'completed' | 'failed';
  steps: SimulationStep[];
  startTime: number;
  endTime?: number;
  triggeredBy?: string;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  timestamp: string;
}
