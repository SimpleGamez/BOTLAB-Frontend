import React from 'react';
import { BaseEdge, EdgeLabelRenderer, getBezierPath } from '@xyflow/react';
import { useFlowStore } from '../../store/flowStore';
import { X } from 'lucide-react';

export default function CustomEdge({ id, ...props }) {
  const [edgePath, labelX, labelY] = getBezierPath(props);
  const deleteEdge = useFlowStore((s) => s.deleteEdge);

  const onEdgeClick = (evt) => {
    evt.stopPropagation();
    deleteEdge(id);
  };

  return (
    <>
      <BaseEdge path={edgePath} {...props} />
      
      {/* Animated layer if props.animated is true */}
      {props.animated && (
        <BaseEdge 
          path={edgePath} 
          {...props} 
          className="react-flow__edge-path animate-pulse opacity-50" 
        />
      )}
      
      <EdgeLabelRenderer>
        <div
          style={{
            position: 'absolute',
            transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            pointerEvents: 'all',
          }}
          className="nodrag nopan"
        >
          <button
            onClick={onEdgeClick}
            title="Remove connection"
            className="w-5 h-5 bg-app-panel border border-app-border rounded-full flex items-center justify-center text-app-muted hover:text-red-400 hover:border-red-400 hover:bg-red-500/10 transition-colors cursor-pointer group shadow-[0_0_8px_rgba(0,0,0,0.5)]"
          >
            <X className="w-3 h-3 group-hover:scale-110 transition-transform" />
          </button>
        </div>
      </EdgeLabelRenderer>
    </>
  );
}
