import { MiniMap as FlowMiniMap } from '@xyflow/react';

export default function CanvasMiniMap() {
  return (
    <FlowMiniMap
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
  );
}
