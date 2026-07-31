import { Handle, Position } from '@xyflow/react';
import { useWorkbenchStore } from '../../store/workbenchStore';
import { nodeDefinitions } from './nodeTypes';

export default function IntegrationNode({ id, data, selected }) {
  const activeNodeIds = useWorkbenchStore((s) => s.activeNodeIds);
  const isActive = activeNodeIds.has(id);
  const def = nodeDefinitions[data.nodeSubtype] || {};
  const Icon = def.icon;

  return (
    <div
      className={`relative min-w-[180px] rounded-xl border-2 transition-all duration-200 ${
        selected ? 'border-node-integration shadow-lg shadow-node-integration/20' : 'border-node-integration/40'
      } ${isActive ? 'node-executing glow-violet' : ''} bg-app-card`}
    >
      {/* Input handle */}
      <Handle
        type="target"
        position={Position.Top}
        className="!w-3 !h-3 !bg-node-integration !border-2 !border-node-integration-light"
      />

      {/* Header */}
      <div className="flex items-center gap-2.5 px-3.5 py-2.5 border-b border-node-integration/20 bg-node-integration/5 rounded-t-[10px]">
        <div className="w-7 h-7 rounded-lg bg-node-integration/20 flex items-center justify-center shrink-0">
          {Icon && <Icon className="w-3.5 h-3.5 text-node-integration-light" />}
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold text-node-integration-light truncate">{data.label || def.label}</p>
          <p className="text-[10px] text-app-muted">Integration</p>
        </div>
      </div>

      {/* Config preview */}
      <div className="px-3.5 py-2 min-h-[28px]">
        <p className="text-[11px] text-app-muted truncate">
          {getConfigPreview(data)}
        </p>
      </div>

      {/* Output handle */}
      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-3 !h-3 !bg-node-integration !border-2 !border-node-integration-light"
      />
    </div>
  );
}

function getConfigPreview(data) {
  const config = data.config || {};
  switch (data.nodeSubtype) {
    case 'HTTPRequest':
      return config.url
        ? `${config.method || 'GET'} ${config.url.length > 30 ? config.url.slice(0, 30) + '…' : config.url}`
        : 'No URL set';
    case 'ClaudeAI':
      return config.model || 'claude-sonnet-4-20250514';
    case 'OpenAI':
      return config.model || 'gpt-4o-mini';
    default:
      return '';
  }
}
