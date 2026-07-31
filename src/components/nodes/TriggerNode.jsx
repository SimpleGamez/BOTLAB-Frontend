import { Handle, Position } from '@xyflow/react';
import { useWorkbenchStore } from '../../store/workbenchStore';
import { nodeDefinitions } from './nodeTypes';

export default function TriggerNode({ id, data, selected }) {
  const activeNodeIds = useWorkbenchStore((s) => s.activeNodeIds);
  const isActive = activeNodeIds.has(id);
  const def = nodeDefinitions[data.nodeSubtype] || {};
  const Icon = def.icon;

  return (
    <div
      className={`relative min-w-[180px] rounded-xl border-2 transition-all duration-200 ${
        selected ? 'border-node-trigger shadow-lg shadow-node-trigger/20' : 'border-node-trigger/40'
      } ${isActive ? 'node-executing glow-green' : ''} bg-app-card`}
    >
      {/* Header */}
      <div className="flex items-center gap-2.5 px-3.5 py-2.5 border-b border-node-trigger/20 bg-node-trigger/5 rounded-t-[10px]">
        <div className="w-7 h-7 rounded-lg bg-node-trigger/20 flex items-center justify-center shrink-0">
          {Icon && <Icon className="w-3.5 h-3.5 text-node-trigger-light" />}
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold text-node-trigger-light truncate">{data.label || def.label}</p>
          <p className="text-[10px] text-app-muted">Trigger</p>
        </div>
      </div>

      {/* Config preview */}
      <div className="px-3.5 py-2 min-h-[28px]">
        <p className="text-[11px] text-app-muted truncate">
          {getConfigPreview(data)}
        </p>
      </div>

      {/* Output handle only (triggers have no input) */}
      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-3 !h-3 !bg-node-trigger !border-2 !border-node-trigger-light"
      />
    </div>
  );
}

function getConfigPreview(data) {
  const config = data.config || {};
  switch (data.nodeSubtype) {
    case 'MessageReceived':
      return config.channelId ? `Channel: ${config.channelId}` : 'Any channel';
    case 'CommandTrigger':
      return config.command ? `/${config.command}` : 'No command set';
    case 'KeywordMatch':
      return config.keywords?.length
        ? `${config.keywords.join(', ')} (${config.matchType})`
        : 'No keywords';
    case 'ReactionAdded':
      return config.emoji ? `Emoji: ${config.emoji}` : 'Any reaction';
    case 'ScheduleTrigger':
      return config.cron || 'No schedule';
    default:
      return '';
  }
}
