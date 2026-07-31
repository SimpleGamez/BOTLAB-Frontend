import { useWorkbenchStore } from '../../store/workbenchStore';
import { Variable, Database } from 'lucide-react';

export default function VariableInspector() {
  const variables = useWorkbenchStore((s) => s.variables);
  const entries = Object.entries(variables);

  return (
    <div className="border-t border-app-border">
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-2 border-b border-app-border">
        <Database className="w-3.5 h-3.5 text-accent-secondary" />
        <h4 className="text-xs font-semibold text-app-text">Variables</h4>
        <span className="text-[9px] bg-app-card px-1.5 py-0.5 rounded-full text-app-muted font-mono">
          {entries.length}
        </span>
      </div>

      {/* Table */}
      <div className="max-h-40 overflow-y-auto">
        {entries.length === 0 ? (
          <div className="px-4 py-3 text-center">
            <p className="text-[11px] text-app-muted">No variables set</p>
          </div>
        ) : (
          <table className="w-full">
            <tbody>
              {entries.map(([key, value]) => (
                <tr key={key} className="border-b border-app-border/50 last:border-0">
                  <td className="px-4 py-1.5">
                    <div className="flex items-center gap-1.5">
                      <Variable className="w-3 h-3 text-accent-primary-light" />
                      <span className="text-[11px] font-mono font-medium text-accent-secondary">{key}</span>
                    </div>
                  </td>
                  <td className="px-4 py-1.5">
                    <span className="text-[11px] font-mono text-app-muted truncate block max-w-[200px]">
                      {typeof value === 'string'
                        ? value.length > 50 ? value.slice(0, 50) + '…' : value
                        : JSON.stringify(value)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
