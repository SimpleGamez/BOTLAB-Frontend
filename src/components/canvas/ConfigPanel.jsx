import { useFlowStore } from '../../store/flowStore';
import { nodeDefinitions } from '../nodes/nodeTypes';
import { X, Trash2 } from 'lucide-react';

export default function ConfigPanel() {
  const selectedNode = useFlowStore((s) => s.selectedNode);
  const updateNodeData = useFlowStore((s) => s.updateNodeData);
  const deleteNode = useFlowStore((s) => s.deleteNode);
  const deselectNode = useFlowStore((s) => s.deselectNode);

  if (!selectedNode) return null;

  const def = nodeDefinitions[selectedNode.data?.nodeSubtype] || {};
  const config = selectedNode.data?.config || {};
  const Icon = def.icon;

  const updateConfig = (key, value) => {
    updateNodeData(selectedNode.id, {
      config: { ...config, [key]: value },
    });
  };

  const handleDelete = () => {
    deleteNode(selectedNode.id);
  };

  return (
    <div className="w-72 bg-app-panel border-l border-app-border flex flex-col h-full animate-slide-in-right">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-app-border">
        <div className="flex items-center gap-2.5">
          {Icon && (
            <div className={`w-7 h-7 rounded-lg flex items-center justify-center bg-node-${def.color}/20`}>
              <Icon className={`w-3.5 h-3.5 text-node-${def.color}-light`} />
            </div>
          )}
          <div>
            <p className="text-sm font-semibold text-app-text">{def.label}</p>
            <p className="text-[10px] text-app-muted capitalize">{def.category}</p>
          </div>
        </div>
        <button
          onClick={deselectNode}
          className="p-1 rounded hover:bg-app-card text-app-muted hover:text-app-text"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Config form */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {/* Label */}
        <Field label="Label">
          <input
            type="text"
            value={selectedNode.data?.label || ''}
            onChange={(e) => updateNodeData(selectedNode.id, { label: e.target.value })}
            className="input-field"
          />
        </Field>

        {/* Dynamic config fields */}
        {renderConfigFields(selectedNode.data?.nodeSubtype, config, updateConfig)}

        {/* Hint */}
        <p className="text-[10px] text-app-muted leading-relaxed">
          💡 Use <code className="font-mono text-accent-secondary text-[10px]">{'{{event.content}}'}</code> or{' '}
          <code className="font-mono text-accent-secondary text-[10px]">{'{{variable.name}}'}</code> for dynamic values.
        </p>
      </div>

      {/* Delete */}
      <div className="px-4 py-3 border-t border-app-border">
        <button
          onClick={handleDelete}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-colors text-xs font-medium"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Delete Node
        </button>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-[11px] font-medium text-app-muted mb-1.5">{label}</label>
      {children}
    </div>
  );
}

function renderConfigFields(nodeSubtype, config, updateConfig) {
  switch (nodeSubtype) {
    case 'MessageReceived':
      return (
        <>
          <Field label="Channel ID (optional)">
            <input
              type="text"
              value={config.channelId || ''}
              onChange={(e) => updateConfig('channelId', e.target.value)}
              placeholder="Leave empty for any channel"
              className="input-field"
            />
          </Field>
          <label className="flex items-center gap-2 text-xs text-app-muted cursor-pointer mt-3">
            <input
              type="checkbox"
              checked={config.processOutgoing || false}
              onChange={(e) => updateConfig('processOutgoing', e.target.checked)}
              className="rounded border-app-border bg-app-card accent-accent-primary"
            />
            Process Outgoing Messages (fromMe)
          </label>
        </>
      );

    case 'CommandTrigger':
      return (
        <>
          <Field label="Command">
            <div className="flex items-center gap-1">
              <span className="text-app-muted text-sm">/</span>
              <input
                type="text"
                value={config.command || ''}
                onChange={(e) => updateConfig('command', e.target.value)}
                placeholder="help"
                className="input-field"
              />
            </div>
          </Field>
          <label className="flex items-center gap-2 text-xs text-app-muted cursor-pointer mt-3">
            <input
              type="checkbox"
              checked={config.processOutgoing || false}
              onChange={(e) => updateConfig('processOutgoing', e.target.checked)}
              className="rounded border-app-border bg-app-card accent-accent-primary"
            />
            Process Outgoing Messages (fromMe)
          </label>
        </>
      );

    case 'KeywordMatch':
      return (
        <>
          <Field label="Keywords (comma separated)">
            <input
              type="text"
              value={(config.keywords || []).join(', ')}
              onChange={(e) =>
                updateConfig(
                  'keywords',
                  e.target.value.split(',').map((k) => k.trim()).filter(Boolean)
                )
              }
              placeholder="hello, hi, hey"
              className="input-field"
            />
          </Field>
          <Field label="Match Type">
            <select
              value={config.matchType || 'any'}
              onChange={(e) => updateConfig('matchType', e.target.value)}
              className="input-field"
            >
              <option value="any">Match Any</option>
              <option value="all">Match All</option>
            </select>
          </Field>
          <label className="flex items-center gap-2 text-xs text-app-muted cursor-pointer mt-3">
            <input
              type="checkbox"
              checked={config.processOutgoing || false}
              onChange={(e) => updateConfig('processOutgoing', e.target.checked)}
              className="rounded border-app-border bg-app-card accent-accent-primary"
            />
            Process Outgoing Messages (fromMe)
          </label>
        </>
      );

    case 'ReactionAdded':
      return (
        <Field label="Emoji (optional)">
          <input
            type="text"
            value={config.emoji || ''}
            onChange={(e) => updateConfig('emoji', e.target.value)}
            placeholder="👍 or leave empty for any"
            className="input-field"
          />
        </Field>
      );

    case 'ScheduleTrigger':
      return (
        <Field label="Cron Expression">
          <input
            type="text"
            value={config.cron || ''}
            onChange={(e) => updateConfig('cron', e.target.value)}
            placeholder="*/5 * * * *"
            className="input-field font-mono"
          />
        </Field>
      );

    case 'IfElse':
      return (
        <>
          <Field label="Field">
            <input
              type="text"
              value={config.field || ''}
              onChange={(e) => updateConfig('field', e.target.value)}
              placeholder="{{event.content}}"
              className="input-field font-mono text-xs"
            />
          </Field>
          <Field label="Operator">
            <select
              value={config.operator || 'contains'}
              onChange={(e) => updateConfig('operator', e.target.value)}
              className="input-field"
            >
              <option value="contains">Contains</option>
              <option value="equals">Equals</option>
              <option value="startsWith">Starts With</option>
              <option value="gt">Greater Than</option>
              <option value="lt">Less Than</option>
            </select>
          </Field>
          <Field label="Value">
            <input
              type="text"
              value={config.value || ''}
              onChange={(e) => updateConfig('value', e.target.value)}
              placeholder="hello"
              className="input-field"
            />
          </Field>
        </>
      );

    case 'HasRole':
      return (
        <Field label="Role Name">
          <input
            type="text"
            value={config.role || ''}
            onChange={(e) => updateConfig('role', e.target.value)}
            placeholder="Admin"
            className="input-field"
          />
        </Field>
      );

    case 'UserCooldown':
      return (
        <Field label="Cooldown (seconds)">
          <input
            type="number"
            value={config.seconds || 30}
            onChange={(e) => updateConfig('seconds', parseInt(e.target.value) || 30)}
            min="1"
            max="3600"
            className="input-field"
          />
        </Field>
      );

    case 'SendMessage':
      return (
        <>
          <Field label="Message Text">
            <textarea
              value={config.text || ''}
              onChange={(e) => updateConfig('text', e.target.value)}
              placeholder="Hello {{event.username}}!"
              rows={4}
              className="input-field resize-none font-mono text-xs"
            />
          </Field>
          <label className="flex items-center gap-2 text-xs text-app-muted cursor-pointer">
            <input
              type="checkbox"
              checked={config.useMarkdown || false}
              onChange={(e) => updateConfig('useMarkdown', e.target.checked)}
              className="rounded border-app-border bg-app-card accent-accent-primary"
            />
            Use Markdown
          </label>
        </>
      );

    case 'SendEmbed':
      return (
        <>
          <Field label="Title">
            <input
              type="text"
              value={config.title || ''}
              onChange={(e) => updateConfig('title', e.target.value)}
              placeholder="Embed Title"
              className="input-field"
            />
          </Field>
          <Field label="Description">
            <textarea
              value={config.description || ''}
              onChange={(e) => updateConfig('description', e.target.value)}
              placeholder="Embed description..."
              rows={3}
              className="input-field resize-none"
            />
          </Field>
          <Field label="Color">
            <input
              type="color"
              value={config.color || '#7c3aed'}
              onChange={(e) => updateConfig('color', e.target.value)}
              className="w-full h-8 rounded border border-app-border bg-app-card cursor-pointer"
            />
          </Field>
        </>
      );

    case 'Wait':
      return (
        <Field label="Duration (ms, max 5000)">
          <input
            type="number"
            value={config.ms || 1000}
            onChange={(e) => updateConfig('ms', Math.min(parseInt(e.target.value) || 1000, 5000))}
            min="100"
            max="5000"
            step="100"
            className="input-field"
          />
        </Field>
      );

    case 'SetVariable':
      return (
        <>
          <Field label="Variable Name">
            <input
              type="text"
              value={config.key || ''}
              onChange={(e) => updateConfig('key', e.target.value)}
              placeholder="userName"
              className="input-field font-mono text-xs"
            />
          </Field>
          <Field label="Value">
            <input
              type="text"
              value={config.value || ''}
              onChange={(e) => updateConfig('value', e.target.value)}
              placeholder="{{event.username}}"
              className="input-field font-mono text-xs"
            />
          </Field>
        </>
      );

    case 'ReadVariable':
      return (
        <Field label="Variable Name">
          <input
            type="text"
            value={config.key || ''}
            onChange={(e) => updateConfig('key', e.target.value)}
            placeholder="userName"
            className="input-field font-mono text-xs"
          />
        </Field>
      );

    case 'HTTPRequest':
      return (
        <>
          <Field label="URL">
            <input
              type="text"
              value={config.url || ''}
              onChange={(e) => updateConfig('url', e.target.value)}
              placeholder="https://api.example.com/data"
              className="input-field font-mono text-xs"
            />
          </Field>
          <Field label="Method">
            <select
              value={config.method || 'GET'}
              onChange={(e) => updateConfig('method', e.target.value)}
              className="input-field"
            >
              <option>GET</option>
              <option>POST</option>
              <option>PUT</option>
              <option>DELETE</option>
              <option>PATCH</option>
            </select>
          </Field>
          <Field label="Headers (JSON)">
            <textarea
              value={config.headers || ''}
              onChange={(e) => updateConfig('headers', e.target.value)}
              placeholder='{"Authorization": "Bearer ..."}'
              rows={2}
              className="input-field resize-none font-mono text-xs"
            />
          </Field>
          <Field label="Body (JSON)">
            <textarea
              value={config.body || ''}
              onChange={(e) => updateConfig('body', e.target.value)}
              placeholder='{"key": "value"}'
              rows={3}
              className="input-field resize-none font-mono text-xs"
            />
          </Field>
          <Field label="Save Response As">
            <input
              type="text"
              value={config.saveResponseAs || ''}
              onChange={(e) => updateConfig('saveResponseAs', e.target.value)}
              placeholder="apiResult"
              className="input-field font-mono text-xs"
            />
          </Field>
        </>
      );

    case 'ClaudeAI':
      return (
        <>
          <Field label="System Prompt">
            <textarea
              value={config.systemPrompt || ''}
              onChange={(e) => updateConfig('systemPrompt', e.target.value)}
              placeholder="You are a helpful assistant."
              rows={3}
              className="input-field resize-none text-xs"
            />
          </Field>
          <Field label="User Message">
            <textarea
              value={config.userMessage || ''}
              onChange={(e) => updateConfig('userMessage', e.target.value)}
              placeholder="{{event.content}}"
              rows={2}
              className="input-field resize-none font-mono text-xs"
            />
          </Field>
          <Field label="Model">
            <select
              value={config.model || 'claude-4-6-sonnet'}
              onChange={(e) => updateConfig('model', e.target.value)}
              className="input-field"
            >
              <option value="claude-4-6-opus">Claude 4.6 Opus</option>
              <option value="claude-4-6-sonnet">Claude 4.6 Sonnet</option>
              <option value="claude-4-6-haiku">Claude 4.6 Haiku</option>
              <option value="claude-4-5-sonnet">Claude 4.5 Sonnet</option>
              <option value="claude-4-0-opus">Claude 4.0 Opus</option>
              <option value="claude-3-7-opus-latest">Claude 3.7 Opus</option>
              <option value="claude-3-7-sonnet-20250219">Claude 3.7 Sonnet</option>
              <option value="claude-3-7-haiku-latest">Claude 3.7 Haiku</option>
              <option value="claude-3-5-sonnet-20241022">Claude 3.5 Sonnet</option>
              <option value="claude-3-5-haiku-20241022">Claude 3.5 Haiku</option>
              <option value="claude-3-opus-20240229">Claude 3 Opus</option>
              <option value="claude-3-sonnet-20240229">Claude 3 Sonnet</option>
              <option value="claude-3-haiku-20240307">Claude 3 Haiku</option>
            </select>
          </Field>
          <Field label="Save Response As">
            <input
              type="text"
              value={config.saveResponseAs || ''}
              onChange={(e) => updateConfig('saveResponseAs', e.target.value)}
              placeholder="aiResponse"
              className="input-field font-mono text-xs"
            />
          </Field>
        </>
      );

    case 'OpenAI':
      return (
        <>
          <Field label="Prompt">
            <textarea
              value={config.prompt || ''}
              onChange={(e) => updateConfig('prompt', e.target.value)}
              placeholder="{{event.content}}"
              rows={3}
              className="input-field resize-none font-mono text-xs"
            />
          </Field>
          <Field label="Model">
            <select
              value={config.model || 'gpt-5.5'}
              onChange={(e) => updateConfig('model', e.target.value)}
              className="input-field"
            >
              <option value="gpt-5.5">GPT-5.5</option>
              <option value="gpt-5.5-turbo">GPT-5.5 Turbo</option>
              <option value="gpt-5">GPT-5</option>
              <option value="gpt-5-turbo">GPT-5 Turbo</option>
              <option value="gpt-4.5-turbo">GPT-4.5 Turbo</option>
              <option value="chatgpt-4o-latest">ChatGPT-4o Latest</option>
              <option value="o1">o1</option>
              <option value="o3-mini">o3-mini</option>
              <option value="o1-preview">o1-preview</option>
              <option value="o1-mini">o1-mini</option>
              <option value="gpt-4o">GPT-4o</option>
              <option value="gpt-4o-mini">GPT-4o Mini</option>
              <option value="gpt-4-turbo">GPT-4 Turbo</option>
              <option value="gpt-4">GPT-4</option>
              <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
            </select>
          </Field>
          <Field label="Save Response As">
            <input
              type="text"
              value={config.saveResponseAs || ''}
              onChange={(e) => updateConfig('saveResponseAs', e.target.value)}
              placeholder="aiResponse"
              className="input-field font-mono text-xs"
            />
          </Field>
        </>
      );

    case 'GeminiAI':
      return (
        <>
          <Field label="Prompt">
            <textarea
              value={config.prompt || ''}
              onChange={(e) => updateConfig('prompt', e.target.value)}
              placeholder="{{event.content}}"
              rows={3}
              className="input-field resize-none font-mono text-xs"
            />
          </Field>
          <Field label="Model">
            <select
              value={config.model || 'gemini-3.5-flash'}
              onChange={(e) => updateConfig('model', e.target.value)}
              className="input-field"
            >
              <option value="gemini-3.5-pro">Gemini 3.5 Pro</option>
              <option value="gemini-3.5-flash">Gemini 3.5 Flash</option>
              <option value="gemini-3.0-pro">Gemini 3.0 Pro</option>
              <option value="gemini-3.0-flash">Gemini 3.0 Flash</option>
              <option value="gemini-2.5-pro">Gemini 2.5 Pro</option>
              <option value="gemini-2.5-flash">Gemini 2.5 Flash</option>
              <option value="gemini-2.0-flash">Gemini 2.0 Flash</option>
              <option value="gemini-2.0-flash-lite-preview-02-05">Gemini 2.0 Flash Lite</option>
              <option value="gemini-2.0-pro-exp-02-05">Gemini 2.0 Pro (Exp)</option>
              <option value="gemini-1.5-pro">Gemini 1.5 Pro</option>
              <option value="gemini-1.5-flash">Gemini 1.5 Flash</option>
              <option value="gemini-1.5-flash-8b">Gemini 1.5 Flash-8B</option>
              <option value="gemini-1.0-pro">Gemini 1.0 Pro</option>
            </select>
          </Field>
          <Field label="Save Response As">
            <input
              type="text"
              value={config.saveResponseAs || ''}
              onChange={(e) => updateConfig('saveResponseAs', e.target.value)}
              placeholder="aiResponse"
              className="input-field font-mono text-xs"
            />
          </Field>
        </>
      );

    default:
      return <p className="text-xs text-app-muted">No configuration available</p>;
  }
}
