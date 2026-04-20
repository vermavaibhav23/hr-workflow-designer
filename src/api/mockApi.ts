import type { Workflow, SimulationResult, SimulationStep, ApiResponse } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const mockWorkflows: Workflow[] = [
  {
    id: 'wf-001',
    name: 'New Employee Onboarding',
    description: 'End-to-end onboarding process for new hires across all departments',
    status: 'active',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-03-01T14:30:00Z',
    nodes: [
      { id: 'n1', type: 'trigger', position: { x: 80, y: 200 }, data: { label: 'New Hire Event', event: 'employee_hired', department: 'All', description: 'Fires when a new employee is added to HRIS' } },
      { id: 'n2', type: 'condition', position: { x: 320, y: 200 }, data: { label: 'Check Department', field: 'department', operator: 'equals', value: 'Engineering', description: 'Route based on department' } },
      { id: 'n3', type: 'action', position: { x: 560, y: 120 }, data: { label: 'Provision Dev Tools', actionType: 'provision_access', assignee: 'IT Team', priority: 'high', description: 'Setup GitHub, Jira, AWS access' } },
      { id: 'n4', type: 'action', position: { x: 560, y: 300 }, data: { label: 'Provision Office Tools', actionType: 'provision_access', assignee: 'IT Team', priority: 'medium', description: 'Setup email, Slack, Office 365' } },
      { id: 'n5', type: 'delay', position: { x: 800, y: 200 }, data: { label: 'Wait 2 Days', duration: 2, unit: 'days', description: 'Allow time for tool provisioning' } },
      { id: 'n6', type: 'notification', position: { x: 1040, y: 200 }, data: { label: 'Welcome Email', channel: 'email', recipients: 'new_employee', template: 'welcome_onboard', subject: 'Welcome to Tredence!', description: 'Send welcome package to new hire' } },
    ],
    edges: [
      { id: 'e1', source: 'n1', target: 'n2' },
      { id: 'e2', source: 'n2', target: 'n3', label: 'Engineering' },
      { id: 'e3', source: 'n2', target: 'n4', label: 'Other' },
      { id: 'e4', source: 'n3', target: 'n5' },
      { id: 'e5', source: 'n4', target: 'n5' },
      { id: 'e6', source: 'n5', target: 'n6' },
    ],
  },
  {
    id: 'wf-002',
    name: 'Leave Approval Process',
    description: 'Automated leave request routing and approval workflow',
    status: 'active',
    createdAt: '2024-02-10T09:00:00Z',
    updatedAt: '2024-03-05T11:00:00Z',
    nodes: [
      { id: 'n1', type: 'trigger', position: { x: 80, y: 200 }, data: { label: 'Leave Request', event: 'leave_requested', department: 'All', description: 'Employee submits leave request' } },
      { id: 'n2', type: 'condition', position: { x: 320, y: 200 }, data: { label: 'Days > 5?', field: 'leave_days', operator: 'greater_than', value: '5', description: 'Check if extended leave' } },
      { id: 'n3', type: 'action', position: { x: 560, y: 120 }, data: { label: 'Manager + HR Approval', actionType: 'approval_request', assignee: 'HR Manager', priority: 'high', description: 'Requires dual approval for extended leave' } },
      { id: 'n4', type: 'action', position: { x: 560, y: 300 }, data: { label: 'Manager Approval', actionType: 'approval_request', assignee: 'Direct Manager', priority: 'medium', description: 'Standard manager approval' } },
      { id: 'n5', type: 'notification', position: { x: 800, y: 200 }, data: { label: 'Notify Employee', channel: 'email', recipients: 'requester', template: 'leave_decision', subject: 'Leave Request Update', description: 'Inform employee of decision' } },
    ],
    edges: [
      { id: 'e1', source: 'n1', target: 'n2' },
      { id: 'e2', source: 'n2', target: 'n3', label: 'Yes' },
      { id: 'e3', source: 'n2', target: 'n4', label: 'No' },
      { id: 'e4', source: 'n3', target: 'n5' },
      { id: 'e5', source: 'n4', target: 'n5' },
    ],
  },
  {
    id: 'wf-003',
    name: 'Performance Review Cycle',
    description: 'Quarterly performance review initiation and completion tracking',
    status: 'draft',
    createdAt: '2024-03-01T08:00:00Z',
    updatedAt: '2024-03-10T16:00:00Z',
    nodes: [
      { id: 'n1', type: 'trigger', position: { x: 80, y: 200 }, data: { label: 'Review Cycle Start', event: 'review_cycle_start', department: 'All', description: 'Quarterly review period begins' } },
      { id: 'n2', type: 'action', position: { x: 320, y: 200 }, data: { label: 'Create Review Forms', actionType: 'create_document', assignee: 'HR Team', priority: 'high', description: 'Generate performance review templates' } },
      { id: 'n3', type: 'notification', position: { x: 560, y: 200 }, data: { label: 'Notify Managers', channel: 'slack', recipients: 'all_managers', template: 'review_kickoff', subject: 'Q1 Review Season Open', description: 'Alert managers to begin reviews' } },
      { id: 'n4', type: 'delay', position: { x: 800, y: 200 }, data: { label: 'Wait 14 Days', duration: 14, unit: 'days', description: 'Review completion window' } },
      { id: 'n5', type: 'condition', position: { x: 1040, y: 200 }, data: { label: 'All Submitted?', field: 'completion_rate', operator: 'greater_than', value: '90', description: 'Check submission threshold' } },
      { id: 'n6', type: 'notification', position: { x: 1280, y: 120 }, data: { label: 'Cycle Complete', channel: 'email', recipients: 'hr_team', template: 'review_complete', subject: 'Review Cycle Closed', description: 'Inform HR of completion' } },
      { id: 'n7', type: 'action', position: { x: 1280, y: 300 }, data: { label: 'Escalate Incomplete', actionType: 'escalation', assignee: 'HR Director', priority: 'high', description: 'Escalate missing reviews' } },
    ],
    edges: [
      { id: 'e1', source: 'n1', target: 'n2' },
      { id: 'e2', source: 'n2', target: 'n3' },
      { id: 'e3', source: 'n3', target: 'n4' },
      { id: 'e4', source: 'n4', target: 'n5' },
      { id: 'e5', source: 'n5', target: 'n6', label: 'Yes' },
      { id: 'e6', source: 'n5', target: 'n7', label: 'No' },
    ],
  },
];

// --- Workflows ---
export const apiGetWorkflows = async (): Promise<ApiResponse<Workflow[]>> => {
  await delay(400);
  return { data: mockWorkflows, success: true, timestamp: new Date().toISOString() };
};

export const apiGetWorkflow = async (id: string): Promise<ApiResponse<Workflow>> => {
  await delay(300);
  const wf = mockWorkflows.find(w => w.id === id);
  if (!wf) throw new Error(`Workflow ${id} not found`);
  return { data: wf, success: true, timestamp: new Date().toISOString() };
};

export const apiSaveWorkflow = async (workflow: Workflow): Promise<ApiResponse<Workflow>> => {
  await delay(600);
  const idx = mockWorkflows.findIndex(w => w.id === workflow.id);
  const updated = { ...workflow, updatedAt: new Date().toISOString() };
  if (idx >= 0) mockWorkflows[idx] = updated;
  else mockWorkflows.push(updated);
  return { data: updated, success: true, message: 'Workflow saved successfully', timestamp: new Date().toISOString() };
};

export const apiDeleteWorkflow = async (id: string): Promise<ApiResponse<boolean>> => {
  await delay(400);
  const idx = mockWorkflows.findIndex(w => w.id === id);
  if (idx >= 0) mockWorkflows.splice(idx, 1);
  return { data: true, success: true, message: 'Workflow deleted', timestamp: new Date().toISOString() };
};

export const apiCreateWorkflow = async (name: string, description: string): Promise<ApiResponse<Workflow>> => {
  await delay(500);
  const newWf: Workflow = {
    id: `wf-${Date.now()}`,
    name,
    description,
    status: 'draft',
    nodes: [],
    edges: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  mockWorkflows.push(newWf);
  return { data: newWf, success: true, message: 'Workflow created', timestamp: new Date().toISOString() };
};

// --- Simulation ---
const simulationMessages: Record<string, string[]> = {
  trigger: ['Listening for event...', 'Event received!', 'Payload validated', 'Trigger fired successfully'],
  condition: ['Evaluating condition...', 'Fetching field data...', 'Applying operator...', 'Condition evaluated'],
  action: ['Queuing action...', 'Dispatching to assignee...', 'Awaiting acknowledgment...', 'Action completed'],
  notification: ['Building notification payload...', 'Connecting to channel...', 'Message delivered', 'Receipt confirmed'],
  delay: ['Starting timer...', 'Waiting...', 'Timer elapsed', 'Proceeding to next step'],
};

export const apiRunSimulation = async (
  workflow: Workflow,
  onStep: (step: SimulationStep) => void
): Promise<SimulationResult> => {
  const result: SimulationResult = {
    workflowId: workflow.id,
    status: 'running',
    steps: [],
    startTime: Date.now(),
    triggeredBy: 'Manual Simulation',
  };

  // BFS traversal of workflow nodes
  const nodeMap = new Map(workflow.nodes.map(n => [n.id, n]));
  const edgeMap = new Map<string, string[]>();
  for (const edge of workflow.edges) {
    if (!edgeMap.has(edge.source)) edgeMap.set(edge.source, []);
    edgeMap.get(edge.source)!.push(edge.target);
  }

  // Find start nodes (no incoming edges)
  const hasIncoming = new Set(workflow.edges.map(e => e.target));
  const queue = workflow.nodes.filter(n => !hasIncoming.has(n.id)).map(n => n.id);
  const visited = new Set<string>();

  for (const nodeId of queue) {
    if (visited.has(nodeId)) continue;
    visited.add(nodeId);

    const node = nodeMap.get(nodeId);
    if (!node) continue;

    const step: SimulationStep = {
      nodeId,
      nodeLabel: node.data.label,
      nodeType: node.type,
      status: 'running',
      message: simulationMessages[node.type][0],
      timestamp: Date.now(),
    };

    onStep({ ...step });
    await delay(400);

    const msgs = simulationMessages[node.type];
    for (let i = 1; i < msgs.length - 1; i++) {
      step.message = msgs[i];
      onStep({ ...step });
      await delay(300);
    }

    const failed = Math.random() < 0.08; // 8% failure rate
    step.status = failed ? 'failed' : 'success';
    step.message = failed ? 'Step failed: timeout or error' : msgs[msgs.length - 1];
    step.duration = Date.now() - step.timestamp;
    onStep({ ...step });
    result.steps.push({ ...step });

    await delay(200);

    if (!failed) {
      const nexts = edgeMap.get(nodeId) || [];
      // For conditions, pick one branch randomly
      if (node.type === 'condition' && nexts.length > 1) {
        const chosen = nexts[Math.floor(Math.random() * nexts.length)];
        queue.push(chosen);
      } else {
        queue.push(...nexts.filter(id => !visited.has(id)));
      }
    }
  }

  result.status = result.steps.some(s => s.status === 'failed') ? 'failed' : 'completed';
  result.endTime = Date.now();
  return result;
};
