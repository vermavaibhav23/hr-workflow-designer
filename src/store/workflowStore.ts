import { create } from 'zustand';
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  type Node,
  type Edge,
  type Connection,
  type NodeChange,
  type EdgeChange,
} from 'reactflow';
import type { Workflow, WorkflowNode, SimulationResult, SimulationStep, NodeType, WorkflowNodeData } from '../types';
import * as api from '../api/mockApi';

export type RFNode = Node<WorkflowNodeData>;
export type RFEdge = Edge;

interface WorkflowState {
  // Workflow list
  workflows: Workflow[];
  loadingWorkflows: boolean;

  // Active workflow
  activeWorkflow: Workflow | null;
  nodes: RFNode[];
  edges: RFEdge[];
  isDirty: boolean;
  saving: boolean;
  saveError: string | null;

  // Selected node for editing
  selectedNodeId: string | null;

  // Simulation
  simulation: SimulationResult | null;
  simulationRunning: boolean;
  simulationSteps: SimulationStep[];

  // UI
  sidebarOpen: boolean;
  activePanel: 'palette' | 'properties' | 'simulation';

  // Actions
  loadWorkflows: () => Promise<void>;
  openWorkflow: (id: string) => Promise<void>;
  createWorkflow: (name: string, description: string) => Promise<void>;
  deleteWorkflow: (id: string) => Promise<void>;
  closeWorkflow: () => void;

  saveWorkflow: () => Promise<void>;

  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;

  addNode: (type: NodeType, position: { x: number; y: number }) => void;
  updateNodeData: (nodeId: string, data: Partial<WorkflowNodeData>) => void;
  deleteNode: (nodeId: string) => void;

  selectNode: (id: string | null) => void;

  runSimulation: () => Promise<void>;
  clearSimulation: () => void;

  setSidebarOpen: (open: boolean) => void;
  setActivePanel: (panel: 'palette' | 'properties' | 'simulation') => void;
}

const defaultNodeData: Record<NodeType, WorkflowNodeData> = {
  trigger: { label: 'New Trigger', event: 'employee_hired', department: 'All', description: '' },
  condition: { label: 'New Condition', field: 'department', operator: 'equals', value: '', description: '' },
  action: { label: 'New Action', actionType: 'approval_request', assignee: '', priority: 'medium', description: '' },
  notification: { label: 'New Notification', channel: 'email', recipients: '', template: 'default', subject: '', description: '' },
  delay: { label: 'New Delay', duration: 1, unit: 'days', description: '' },
};

const workflowToRF = (wf: Workflow): { nodes: RFNode[]; edges: RFEdge[] } => ({
  nodes: wf.nodes.map(n => ({ id: n.id, type: n.type, position: n.position, data: n.data })),
  edges: wf.edges.map(e => ({ id: e.id, source: e.source, target: e.target, label: e.label, animated: e.animated ?? false, type: 'smoothstep' })),
});

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  workflows: [],
  loadingWorkflows: false,
  activeWorkflow: null,
  nodes: [],
  edges: [],
  isDirty: false,
  saving: false,
  saveError: null,
  selectedNodeId: null,
  simulation: null,
  simulationRunning: false,
  simulationSteps: [],
  sidebarOpen: true,
  activePanel: 'palette',

  loadWorkflows: async () => {
    set({ loadingWorkflows: true });
    const res = await api.apiGetWorkflows();
    set({ workflows: res.data, loadingWorkflows: false });
  },

  openWorkflow: async (id) => {
    const res = await api.apiGetWorkflow(id);
    const { nodes, edges } = workflowToRF(res.data);
    set({ activeWorkflow: res.data, nodes, edges, isDirty: false, selectedNodeId: null, simulation: null, simulationSteps: [] });
  },

  createWorkflow: async (name, description) => {
    const res = await api.apiCreateWorkflow(name, description);
    set(s => ({ workflows: [...s.workflows, res.data], activeWorkflow: res.data, nodes: [], edges: [], isDirty: false }));
  },

  deleteWorkflow: async (id) => {
    await api.apiDeleteWorkflow(id);
    set(s => ({
      workflows: s.workflows.filter(w => w.id !== id),
      ...(s.activeWorkflow?.id === id ? { activeWorkflow: null, nodes: [], edges: [] } : {}),
    }));
  },

  closeWorkflow: () => set({ activeWorkflow: null, nodes: [], edges: [], isDirty: false, selectedNodeId: null }),

  saveWorkflow: async () => {
    const { activeWorkflow, nodes, edges } = get();
    if (!activeWorkflow) return;
    set({ saving: true, saveError: null });
    try {
      const updated: Workflow = {
        ...activeWorkflow,
        nodes: nodes.map(n => ({ id: n.id, type: n.type as NodeType, position: n.position, data: n.data })),
        edges: edges.map(e => ({ id: e.id, source: e.source, target: e.target, label: e.label as string | undefined, animated: e.animated })),
      };
      const res = await api.apiSaveWorkflow(updated);
      set(s => ({
        activeWorkflow: res.data,
        saving: false,
        isDirty: false,
        workflows: s.workflows.map(w => w.id === res.data.id ? res.data : w),
      }));
    } catch (e) {
      set({ saving: false, saveError: String(e) });
    }
  },

  onNodesChange: (changes) => {
    set(s => ({ nodes: applyNodeChanges(changes, s.nodes), isDirty: true }));
  },

  onEdgesChange: (changes) => {
    set(s => ({ edges: applyEdgeChanges(changes, s.edges), isDirty: true }));
  },

  onConnect: (connection) => {
    set(s => ({
      edges: addEdge({ ...connection, type: 'smoothstep', animated: false }, s.edges),
      isDirty: true,
    }));
  },

  addNode: (type, position) => {
    const id = `node-${Date.now()}`;
    const newNode: RFNode = {
      id,
      type,
      position,
      data: { ...defaultNodeData[type] },
    };
    set(s => ({ nodes: [...s.nodes, newNode], isDirty: true, selectedNodeId: id, activePanel: 'properties' }));
  },

  updateNodeData: (nodeId, data) => {
    set(s => ({
      nodes: s.nodes.map(n => n.id === nodeId ? { ...n, data: { ...n.data, ...data } } : n),
      isDirty: true,
    }));
  },

  deleteNode: (nodeId) => {
    set(s => ({
      nodes: s.nodes.filter(n => n.id !== nodeId),
      edges: s.edges.filter(e => e.source !== nodeId && e.target !== nodeId),
      selectedNodeId: s.selectedNodeId === nodeId ? null : s.selectedNodeId,
      isDirty: true,
    }));
  },

  selectNode: (id) => {
    set({ selectedNodeId: id, activePanel: id ? 'properties' : 'palette' });
  },

  runSimulation: async () => {
    const { activeWorkflow, nodes, edges } = get();
    if (!activeWorkflow) return;
    const wf: Workflow = {
      ...activeWorkflow,
      nodes: nodes.map(n => ({ id: n.id, type: n.type as NodeType, position: n.position, data: n.data })),
      edges: edges.map(e => ({ id: e.id, source: e.source, target: e.target })),
    };
    set({ simulationRunning: true, simulationSteps: [], simulation: null, activePanel: 'simulation' });

    const result = await api.apiRunSimulation(wf, (step) => {
      set(s => ({
        simulationSteps: [...s.simulationSteps.filter(x => x.nodeId !== step.nodeId), step],
      }));
    });

    set({ simulationRunning: false, simulation: result });
  },

  clearSimulation: () => set({ simulation: null, simulationSteps: [], simulationRunning: false }),

  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setActivePanel: (panel) => set({ activePanel: panel }),
}));
