import { useCallback, useRef } from 'react';
import {
  ReactFlow,
  Controls,
  Background,
  BackgroundVariant,
  MiniMap,
  useReactFlow,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useFlowStore } from '../../store/flowStore';
import { nodeTypes, nodeDefinitions } from '../nodes/nodeTypes';
import CustomEdge from './CustomEdge';

const edgeTypes = {
  custom: CustomEdge,
};

export default function FlowCanvas() {
  const reactFlowWrapper = useRef(null);
  const { screenToFlowPosition } = useReactFlow();
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    selectNode,
    deselectNode,
    addNode,
  } = useFlowStore();

  const onNodeClick = useCallback(
    (_, node) => selectNode(node),
    [selectNode]
  );

  const onPaneClick = useCallback(() => deselectNode(), [deselectNode]);

  const onDragOver = useCallback((e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (e) => {
      e.preventDefault();

      const nodeSubtype = e.dataTransfer.getData('application/botbuilder-node');
      if (!nodeSubtype || !nodeDefinitions[nodeSubtype]) return;

      const def = nodeDefinitions[nodeSubtype];

      // Get position relative to the React Flow canvas properly handling zoom and pan
      const position = screenToFlowPosition({
        x: e.clientX,
        y: e.clientY,
      });

      // Shift the drop slightly so it centers around the cursor (approx 180x60 node)
      position.x -= 90;
      position.y -= 30;

      const newNode = {
        id: `${nodeSubtype}_${Date.now()}`,
        type: def.type,
        position,
        data: {
          label: def.label,
          nodeSubtype: def.nodeSubtype,
          config: { ...def.config },
        },
      };

      addNode(newNode);
    },
    [addNode]
  );

  return (
    <div ref={reactFlowWrapper} className="w-full h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        onDragOver={onDragOver}
        onDrop={onDrop}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        proOptions={{ hideAttribution: true }}
        deleteKeyCode={['Backspace', 'Delete']}
        defaultEdgeOptions={{
          type: 'custom',
          animated: true,
          style: { stroke: '#4a4a6a', strokeWidth: 2 },
        }}
        className="bg-app-canvas"
      >
        <Controls
          position="bottom-left"
          showInteractive={false}
        />
        <Background
          variant={BackgroundVariant.Dots}
          color="#2a2a3a"
          gap={20}
          size={1}
        />
        <MiniMap
          nodeStrokeWidth={3}
          nodeColor={(node) => {
            switch (node.type) {
              case 'trigger': return '#16a34a';
              case 'condition': return '#d97706';
              case 'action': return '#2563eb';
              case 'integration': return '#7c3aed';
              default: return '#4a4a6a';
            }
          }}
          maskColor="rgba(10, 10, 15, 0.7)"
          style={{ background: '#13131a', border: '1px solid #2a2a3a', borderRadius: 8 }}
          position="bottom-right"
        />
      </ReactFlow>
    </div>
  );
}
