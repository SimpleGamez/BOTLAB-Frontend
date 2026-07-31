import { useState } from 'react';
import { Search } from 'lucide-react';
import { nodesByCategory, categoryColors, nodeDefinitions } from '../nodes/nodeTypes';

const categories = [
  { key: 'trigger', label: 'Triggers', color: 'text-node-trigger-light' },
  { key: 'condition', label: 'Conditions', color: 'text-node-condition-light' },
  { key: 'action', label: 'Actions', color: 'text-node-action-light' },
  { key: 'integration', label: 'Integrations', color: 'text-node-integration-light' },
];

export default function NodePalette() {
  const [search, setSearch] = useState('');

  const onDragStart = (e, nodeSubtype) => {
    e.dataTransfer.setData('application/botbuilder-node', nodeSubtype);
    e.dataTransfer.effectAllowed = 'move';
  };

  const filteredCategories = categories.map((cat) => ({
    ...cat,
    nodes: nodesByCategory[cat.key].filter((n) =>
      n.label.toLowerCase().includes(search.toLowerCase()) ||
      n.description.toLowerCase().includes(search.toLowerCase())
    ),
  }));

  return (
    <div className="w-60 bg-app-panel border-r border-app-border flex flex-col h-full">
      {/* Header */}
      <div className="px-4 py-3 border-b border-app-border">
        <h3 className="text-sm font-semibold text-app-text mb-2.5">Nodes</h3>
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-app-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search nodes..."
            className="w-full pl-8 pr-3 py-1.5 bg-app-card border border-app-border rounded-lg text-xs text-app-text placeholder:text-app-muted focus:outline-none focus:border-accent-primary/50"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-4">
        {filteredCategories.map(
          (cat) =>
            cat.nodes.length > 0 && (
              <div key={cat.key}>
                <h4 className={`text-[10px] font-bold uppercase tracking-wider ${cat.color} mb-2 px-1`}>
                  {cat.label}
                </h4>
                <div className="space-y-1">
                  {cat.nodes.map((node) => {
                    const colors = categoryColors[cat.key];
                    const Icon = node.icon;
                    return (
                      <div
                        key={node.nodeSubtype}
                        draggable
                        onDragStart={(e) => onDragStart(e, node.nodeSubtype)}
                        className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg border cursor-grab active:cursor-grabbing transition-all hover:scale-[1.02] ${colors.bg} ${colors.border} hover:border-opacity-60`}
                      >
                        <div className={`w-6 h-6 rounded-md ${colors.bg} flex items-center justify-center shrink-0`}>
                          <Icon className={`w-3.5 h-3.5 ${colors.text}`} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] font-medium text-app-text truncate">{node.label}</p>
                          <p className="text-[9px] text-app-muted truncate">{node.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )
        )}
      </div>
    </div>
  );
}
