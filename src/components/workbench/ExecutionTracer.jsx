import { useState } from 'react';
import { useWorkbenchStore } from '../../store/workbenchStore';
import { Activity, ChevronDown, ChevronRight, CheckCircle, XCircle, Loader2, Clock } from 'lucide-react';
import { nodeDefinitions } from '../nodes/nodeTypes';

export default function ExecutionTracer() {
  const executions = useWorkbenchStore((s) => s.executions);
  const [expandedIds, setExpandedIds] = useState(new Set());

  const toggleExpand = (id) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // Group executions by trigger (consecutive nodes starting from a trigger)
  const grouped = groupExecutions(executions);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-app-border">
        <Activity className="w-4 h-4 text-accent-primary" />
        <h3 className="text-sm font-semibold text-app-text">Execution Tracer</h3>
        <span className="text-[10px] bg-app-card px-2 py-0.5 rounded-full text-app-muted font-mono">
          {grouped.length}
        </span>
      </div>

      {/* Executions */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {grouped.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center py-12">
            <div className="w-12 h-12 rounded-full bg-app-card border border-app-border flex items-center justify-center mb-3">
              <Activity className="w-5 h-5 text-app-muted" />
            </div>
            <p className="text-sm text-app-muted">No executions yet</p>
            <p className="text-xs text-app-muted mt-1">
              Workflow executions will be traced here
            </p>
          </div>
        ) : (
          grouped.map((group, gi) => (
            <div
              key={gi}
              className="rounded-xl border border-app-border bg-app-card overflow-hidden animate-slide-in"
            >
              {/* Group header — clickable */}
              <button
                onClick={() => toggleExpand(gi)}
                className="w-full flex items-center gap-2 px-3.5 py-2.5 hover:bg-app-border/20 transition-colors text-left"
              >
                {expandedIds.has(gi) ? (
                  <ChevronDown className="w-3.5 h-3.5 text-app-muted shrink-0" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5 text-app-muted shrink-0" />
                )}

                <StatusIcon status={group.status} />

                <span className="text-[11px] font-medium text-app-text truncate">
                  {group.triggerLabel || 'Execution'}
                </span>

                <span className="text-[9px] text-app-muted ml-auto font-mono shrink-0">
                  {group.totalDuration}ms
                </span>
              </button>

              {/* Expanded — per-node steps */}
              {expandedIds.has(gi) && (
                <div className="border-t border-app-border px-3 py-2 space-y-1.5">
                  {group.nodes.map((node, ni) => {
                    const def = nodeDefinitions[node.nodeType] || {};
                    const Icon = def.icon;

                    return (
                      <div
                        key={ni}
                        className="flex items-start gap-2.5 px-2 py-1.5 rounded-lg hover:bg-app-bg/50"
                      >
                        <div className="mt-0.5 shrink-0">
                          <StatusIcon status={node.status} size="sm" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            {Icon && <Icon className="w-3 h-3 text-app-muted" />}
                            <span className="text-[11px] font-medium text-app-text">
                              {node.label || node.nodeType}
                            </span>
                            <span className="text-[9px] text-app-muted font-mono ml-auto">
                              {node.durationMs || 0}ms
                            </span>
                          </div>

                          {/* Output preview */}
                          {node.output && (
                            <pre className="mt-1 text-[10px] text-app-muted font-mono bg-app-bg/80 rounded px-2 py-1 overflow-x-auto max-h-20">
                              {typeof node.output === 'string'
                                ? node.output
                                : JSON.stringify(node.output, null, 2).slice(0, 200)}
                            </pre>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function StatusIcon({ status, size = 'md' }) {
  const s = size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5';

  switch (status) {
    case 'running':
      return <Loader2 className={`${s} text-accent-secondary animate-spin`} />;
    case 'done':
      return <CheckCircle className={`${s} text-status-live`} />;
    case 'error':
      return <XCircle className={`${s} text-status-error`} />;
    default:
      return <Clock className={`${s} text-app-muted`} />;
  }
}

function groupExecutions(executions) {
  const groups = [];
  let current = null;

  for (const exec of executions) {
    const isTrigger = ['MessageReceived', 'CommandTrigger', 'KeywordMatch', 'ReactionAdded', 'ScheduleTrigger'].includes(exec.nodeType);

    if (isTrigger) {
      if (current) groups.push(current);
      current = {
        triggerLabel: exec.label || exec.nodeType,
        status: exec.status,
        nodes: [exec],
        totalDuration: exec.durationMs || 0,
      };
    } else if (current) {
      current.nodes.push(exec);
      current.totalDuration += exec.durationMs || 0;
      if (exec.status === 'error') current.status = 'error';
      else if (exec.status === 'running') current.status = 'running';
    }
  }

  if (current) groups.push(current);
  return groups;
}
