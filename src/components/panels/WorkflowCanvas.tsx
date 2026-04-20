import { useCallback, useRef, type DragEvent } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
  type ReactFlowInstance,
} from 'reactflow';
import 'reactflow/dist/style.css';

import { useWorkflowStore } from '../../store/workflowStore';
import TriggerNode from '../nodes/TriggerNode';
import ConditionNode from '../nodes/ConditionNode';
import ActionNode from '../nodes/ActionNode';
import NotificationNode from '../nodes/NotificationNode';
import DelayNode from '../nodes/DelayNode';
import type { NodeType } from '../../types';
import { NODE_CONFIG } from '../nodes/nodeConfig';

const nodeTypes = {
  trigger: TriggerNode,
  condition: ConditionNode,
  action: ActionNode,
  notification: NotificationNode,
  delay: DelayNode,
};

const minimapNodeColor = (node: { type?: string }) => {
  const cfg = NODE_CONFIG[node.type as NodeType];
  return cfg?.color ?? '#444';
};

export const WorkflowCanvas = () => {
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    selectNode,
    selectedNodeId,
  } = useWorkflowStore();

  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const rfInstanceRef = useRef<ReactFlowInstance | null>(null);

  const onInit = useCallback((instance: ReactFlowInstance) => {
    rfInstanceRef.current = instance;
  }, []);

  const onDragOver = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (e: DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      const type = e.dataTransfer.getData('application/reactflow-type') as NodeType;
      if (!type || !rfInstanceRef.current || !reactFlowWrapper.current) return;

      const bounds = reactFlowWrapper.current.getBoundingClientRect();
      const position = rfInstanceRef.current.project({
        x: e.clientX - bounds.left,
        y: e.clientY - bounds.top,
      });

      addNode(type, position);
    },
    [addNode]
  );

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: { id: string }) => {
      selectNode(node.id);
    },
    [selectNode]
  );

  const onPaneClick = useCallback(() => {
    selectNode(null);
  }, [selectNode]);

  const nodesWithSelection = nodes.map(n => ({
    ...n,
    selected: n.id === selectedNodeId,
  }));

  return (
    <div
      ref={reactFlowWrapper}
      style={{ width: '100%', height: '100%' }}
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      <ReactFlow
        nodes={nodesWithSelection}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onInit={onInit}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        deleteKeyCode="Delete"
        snapToGrid
        snapGrid={[16, 16]}
        defaultEdgeOptions={{ type: 'smoothstep', animated: false }}
        proOptions={{ hideAttribution: true }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={24}
          size={1}
          color="var(--border)"
        />
        <Controls />
        <MiniMap
          nodeColor={minimapNodeColor}
          maskColor="rgba(13,15,20,0.7)"
          style={{ bottom: 16, right: 16 }}
        />
      </ReactFlow>

      {nodes.length === 0 && (
        <div className="canvas-empty" style={{ pointerEvents: 'none' }}>
          <div style={{ fontSize: 48, opacity: 0.15 }}>⬡</div>
          <div className="canvas-empty-title">Canvas is empty</div>
          <div className="canvas-empty-sub">Drag nodes from the Palette panel to get started</div>
        </div>
      )}
    </div>
  );
};
