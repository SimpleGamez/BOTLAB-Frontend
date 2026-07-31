import { Handle, Position } from '@xyflow/react';
import { useWorkbenchStore } from '../../store/workbenchStore';
import { nodeDefinitions } from './nodeTypes';

export default function ConditionNode({ id, data, selected }) {
  const activeNodeIds = useWorkbenchStore((s) => s.activeNodeIds);
  const isActive = activeNodeIds.has(id);
  const def = nodeDefinitions[data.nodeSubtype] || {};
  const Icon = def.icon;

  return (
    <div
      className={`relative min-w-[180px] rounded-xl border-2 transition-all duration-200 ${
        selected ? 'border-node-condition shadow-lg shadow-node-condition/20' : 'border-node-condition/40'
      } ${isActive ? 'node-executing glow-amber' : ''} bg-app-card`}
    >
      {/* Input handle */}
      <Handle
        type="target"
        position={Position.Top}
        className="!w-3 !h-3 !bg-node-condition !border-2 !border-node-condition-light"
      />

      {/* Header */}
      <div className="flex items-center gap-2.5 px-3.5 py-2.5 border-b border-node-condition/20 bg-node-condition/5 rounded-t-[10px]">
        <div className="w-7 h-7 rounded-lg bg-node-condition/20 flex items-center justify-center shrink-0">
          {Icon && <Icon className="w-3.5 h-3.5 text-node-condition-light" />}
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold text-node-condition-light truncate">{data.label || def.label}</p>
          <p className="text-[10px] text-app-muted">Condition</p>
        </div>
      </div>

      {/* Config preview */}
      <div className="px-3.5 py-2 min-h-[28px]">
        <p className="text-[11px] text-app-muted truncate">
          {getConfigPreview(data)}
        </p>
      </div>

      {/* True/False output handles */}
      <div className="flex justify-between px-4 pb-2">
        <span className="text-[9px] font-mono text-green-400">✓ True</span>
        <span className="text-[9px] font-mono text-red-400">✗ False</span>
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        id="true"
        style={{ left: '30%' }}
        className="!w-3 !h-3 !bg-green-500 !border-2 !border-green-400"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="false"
        style={{ left: '70%' }}
        className="!w-3 !h-3 !bg-red-500 !border-2 !border-red-400"
      />
    </div>
  );
}

function getConfigPreview(data) {
  const config = data.config || {};
  switch (data.nodeSubtype) {
    case 'IfElse':
      return config.field && config.value
        ? `${config.field} ${config.operator} ${config.value}`
        : 'Configure condition';
    case 'HasRole':
      return config.role ? `Role: ${config.role}` : 'No role set';
    case 'IsGroupMessage':
      return 'Is group message?';
    case 'UserCooldown':
      return `${config.seconds || 30}s cooldown`;
    default:
      return '';
  }
}
