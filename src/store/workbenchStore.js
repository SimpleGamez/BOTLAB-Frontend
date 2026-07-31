import { create } from 'zustand';

export const useWorkbenchStore = create((set, get) => ({
  sessionId: null,
  status: 'disconnected', // disconnected | connecting | connected | running | stopped | error
  platform: null,
  workflowName: '',
  messages: [],
  executions: [],
  variables: {},
  activeNodeIds: new Set(),
  startedAt: null,
  error: null,
  qrCode: null,
  cooldownRemainingMs: 0,

  setCooldown: (ms) => set({ cooldownRemainingMs: ms }),

  setSession: (sessionId, platform, workflowName, startedAt = null) =>
    set({
      sessionId,
      platform,
      workflowName,
      status: 'connecting',
      messages: [],
      executions: [],
      variables: {},
      activeNodeIds: new Set(),
      startedAt: startedAt ? new Date(startedAt).getTime() : Date.now(),
      error: null,
      qrCode: null,
    }),

  setStatus: (status, error = null) => 
    set((state) => ({ 
      status, 
      error,
      qrCode: status !== 'connecting' ? null : state.qrCode
    })),

  setQrCode: (qrCode) => set({ qrCode }),

  addMessage: (msg) =>
    set((s) => ({
      messages: [...s.messages, { ...msg, id: Date.now() + Math.random() }],
    })),

  clearMessages: () => set({ messages: [] }),

  addExecution: (exec) =>
    set((s) => {
      const existing = s.executions.find(
        (e) => e.nodeId === exec.nodeId && e.status === 'running'
      );
      if (existing && exec.status !== 'running') {
        return {
          executions: s.executions.map((e) =>
            e === existing ? { ...e, ...exec } : e
          ),
        };
      }
      return { executions: [...s.executions, { ...exec, id: Date.now() + Math.random() }] };
    }),

  setVariable: (key, value) =>
    set((s) => ({
      variables: { ...s.variables, [key]: value },
    })),

  setActiveNode: (nodeId) =>
    set((s) => {
      const next = new Set(s.activeNodeIds);
      next.add(nodeId);
      return { activeNodeIds: next };
    }),

  clearActiveNode: (nodeId) =>
    set((s) => {
      const next = new Set(s.activeNodeIds);
      next.delete(nodeId);
      return { activeNodeIds: next };
    }),

  clearActiveNodes: () => set({ activeNodeIds: new Set() }),

  resetWorkbench: () =>
    set({
      sessionId: null,
      status: 'disconnected',
      platform: null,
      workflowName: '',
      messages: [],
      executions: [],
      variables: {},
      activeNodeIds: new Set(),
      startedAt: null,
      error: null,
    }),
}));
