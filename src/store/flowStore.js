import { create } from 'zustand';
import {
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
} from '@xyflow/react';

export const useFlowStore = create((set, get) => ({
  nodes: [],
  edges: [],
  selectedNode: null,
  flowName: '',
  flowPlatform: 'discord',
  flowId: null,
  hasUnsavedChanges: false,

  setFlow: (flowId, name, platform, flowJson) => {
    const parsed = typeof flowJson === 'string' ? JSON.parse(flowJson) : flowJson;
    set({
      flowId,
      flowName: name,
      flowPlatform: platform,
      nodes: parsed?.nodes || [],
      edges: parsed?.edges || [],
      hasUnsavedChanges: false,
    });
  },

  onNodesChange: (changes) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes),
      hasUnsavedChanges: true,
    });
  },

  onEdgesChange: (changes) => {
    set({
      edges: applyEdgeChanges(changes, get().edges),
      hasUnsavedChanges: true,
    });
  },

  onConnect: (connection) => {
    set({
      edges: addEdge(
        { ...connection, type: 'custom', animated: true, style: { stroke: '#4a4a6a', strokeWidth: 2 } },
        get().edges
      ),
      hasUnsavedChanges: true,
    });
  },

  addNode: (node) => {
    set({
      nodes: [...get().nodes, node],
      hasUnsavedChanges: true,
    });
  },

  updateNodeData: (nodeId, data) => {
    set((state) => {
      const nextNodes = state.nodes.map((n) =>
        n.id === nodeId ? { ...n, data: { ...n.data, ...data } } : n
      );
      
      let nextSelected = state.selectedNode;
      if (state.selectedNode?.id === nodeId) {
        nextSelected = nextNodes.find((n) => n.id === nodeId);
      }

      return {
        nodes: nextNodes,
        selectedNode: nextSelected,
        hasUnsavedChanges: true,
      };
    });
  },

  deleteNode: (nodeId) => {
    set({
      nodes: get().nodes.filter((n) => n.id !== nodeId),
      edges: get().edges.filter((e) => e.source !== nodeId && e.target !== nodeId),
      selectedNode: get().selectedNode?.id === nodeId ? null : get().selectedNode,
      hasUnsavedChanges: true,
    });
  },

  deleteEdge: (edgeId) => {
    set({
      edges: get().edges.filter((e) => e.id !== edgeId),
      hasUnsavedChanges: true,
    });
  },

  selectNode: (node) => set({ selectedNode: node }),
  deselectNode: () => set({ selectedNode: null }),

  setFlowName: (name) => set({ flowName: name, hasUnsavedChanges: true }),

  getFlowJson: () => ({
    nodes: get().nodes,
    edges: get().edges,
  }),

  markSaved: () => set({ hasUnsavedChanges: false }),

  resetFlow: () =>
    set({
      nodes: [],
      edges: [],
      selectedNode: null,
      flowName: '',
      flowPlatform: 'discord',
      flowId: null,
      hasUnsavedChanges: false,
    }),
}));
