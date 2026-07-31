import { Handle, Position } from '@xyflow/react';
import { useWorkbenchStore } from '../../store/workbenchStore';
import { nodeDefinitions } from './nodeTypes';

export default function ActionNode({ id, data, selected }) {
  const activeNodeIds = useWorkbenchStore((s) => s.activeNodeIds);
  const isActive = activeNodeIds.has(id);
  const def = nodeDefinitions[data.nodeSubtype] || {};
  const Icon = def.icon;

  const isEndFlow = data.nodeSubtype === 'EndFlow';

  return (
    <div
      className={`relative min-w-[180px] rounded-xl border-2 transition-all duration-200 ${
        selected ? 'border-node-action shadow-lg shadow-node-action/20' : 'border-node-action/40'
      } ${isActive ? 'node-executing glow-violet' : ''} bg-app-card`}
    >
      {/* Input handle */}
      <Handle
        type="target"
        position={Position.Top}
        className="!w-3 !h-3 !bg-node-action !border-2 !border-node-action-light"
      />

      {/* Header */}
      <div className="flex items-center gap-2.5 px-3.5 py-2.5 border-b border-node-action/20 bg-node-action/5 rounded-t-[10px]">
        <div className="w-7 h-7 rounded-lg bg-node-action/20 flex items-center justify-center shrink-0">
          {Icon && <Icon className="w-3.5 h-3.5 text-node-action-light" />}
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold text-node-action-light truncate">{data.label || def.label}</p>
          <p className="text-[10px] text-app-muted">Action</p>
        </div>
      </div>

      {/* Config preview */}
      <div className="px-3.5 py-2 min-h-[28px]">
        <p className="text-[11px] text-app-muted truncate">
          {getConfigPreview(data)}
        </p>
      </div>

      {/* Output handle (not for EndFlow) */}
      {!isEndFlow && (
        <Handle
          type="source"
          position={Position.Bottom}
          className="!w-3 !h-3 !bg-node-action !border-2 !border-node-action-light"
        />
      )}
    </div>
  );
}

function getConfigPreview(data) {
  const config = data.config || {};
  switch (data.nodeSubtype) {
    case 'SendMessage':
      return config.text
        ? config.text.length > 40 ? config.text.slice(0, 40) + '…' : config.text
        : 'No message set';
    case 'SendEmbed':
      return config.title || 'No title set';
    case 'Wait':
      return `Wait ${config.ms || 1000}ms`;
    case 'SetVariable':
      return config.key ? `${config.key} = ${config.value || '…'}` : 'No variable set';
    case 'ReadVariable':
      return config.key ? `Read: ${config.key}` : 'No variable set';
    case 'EndFlow':
      return 'Stop execution';
    default:
      return '';
  }
}
