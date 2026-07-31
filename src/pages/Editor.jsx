import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import { ReactFlowProvider } from '@xyflow/react';
import { useFlowStore } from '../store/flowStore';
import { workflowsAPI } from '../api/client';
import FlowCanvas from '../components/canvas/FlowCanvas';
import NodePalette from '../components/canvas/NodePalette';
import ConfigPanel from '../components/canvas/ConfigPanel';
import Modal from '../components/ui/Modal';
import {
  ArrowLeft,
  Save,
  FlaskConical,
  Download,
  Loader2,
  Check,
  Copy,
} from 'lucide-react';
import JSZip from 'jszip';

const platformBadge = {
  discord: { icon: '🎮', label: 'Discord' },
  whatsapp: { icon: '💬', label: 'WhatsApp' },
  telegram: { icon: '✈️', label: 'Telegram' },
};

export default function Editor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    setFlow,
    flowName,
    flowPlatform,
    setFlowName,
    getFlowJson,
    hasUnsavedChanges,
    markSaved,
    selectedNode,
    resetFlow,
  } = useFlowStore();

  const [showExport, setShowExport] = useState(false);
  const [exportTab, setExportTab] = useState('json');
  const [saveStatus, setSaveStatus] = useState('idle'); // idle | saving | saved
  const [copied, setCopied] = useState(false);

  // Load workflow
  const { data: workflow, isLoading } = useQuery({
    queryKey: ['workflow', id],
    queryFn: () => workflowsAPI.get(id).then((r) => r.data.workflow),
    enabled: !!id,
  });

  // Export data
  const { data: exportData } = useQuery({
    queryKey: ['export', id],
    queryFn: () => workflowsAPI.export(id).then((r) => r.data),
    enabled: showExport && !!id,
  });

  useEffect(() => {
    if (workflow) {
      setFlow(workflow.id, workflow.name, workflow.platform, workflow.flowJson);
    }
    return () => resetFlow();
  }, [workflow]);

  // Save mutation
  const saveMutation = useMutation({
    mutationFn: (data) => workflowsAPI.update(id, data),
    onSuccess: () => {
      markSaved();
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    },
  });

  const handleSave = useCallback(() => {
    setSaveStatus('saving');
    saveMutation.mutate({
      name: flowName,
      flowJson: getFlowJson(),
    });
  }, [flowName, getFlowJson, saveMutation]);

  // Auto-save debounce
  useEffect(() => {
    if (!hasUnsavedChanges || !id) return;
    const timeout = setTimeout(() => {
      handleSave();
    }, 2000);
    return () => clearTimeout(timeout);
  }, [hasUnsavedChanges]);

  // Keyboard shortcut
  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        handleSave();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [handleSave]);

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = async () => {
    const isCode = exportTab === 'code';
    
    if (!isCode) {
      // JSON download
      const content = JSON.stringify(exportData?.flowJson || getFlowJson(), null, 2);
      if (!content) return;
      const blob = new Blob([content], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'workflow.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      return;
    }

    // ZIP code download
    const content = exportData?.generatedCode || '';
    if (!content) return;

    const sanitizedName = (flowName || 'bot').toLowerCase().replace(/[^a-z0-9]/g, '_');
    
    const zip = new JSZip();
    
    // bot.js
    zip.file('bot.js', content);
    
    // .env
    const envVars = exportData?.envVariables || '';
    zip.file('.env', envVars);
    
    // package.json
    let dependencies = '"dotenv": "^16.4.5",\n    "node-fetch": "^2.7.0",\n    "node-cron": "^3.0.3"';
    if (flowPlatform === 'discord') dependencies += ',\n    "discord.js": "^14.15.3"';
    else if (flowPlatform === 'telegram') dependencies += ',\n    "node-telegram-bot-api": "^0.66.0"';
    else if (flowPlatform === 'whatsapp') dependencies += ',\n    "@wppconnect-team/wppconnect": "^1.33.0"';
    
    const pkgJson = `{
  "name": "${sanitizedName}",
  "version": "1.0.0",
  "description": "Generated bot codebase",
  "main": "bot.js",
  "scripts": {
    "start": "node bot.js"
  },
  "dependencies": {
    ${dependencies}
  }
}`;
    zip.file('package.json', pkgJson);
    
    // README.md
    const readme = `# ${flowName || 'Bot'}

## Setup Instructions

1. Make sure you have [Node.js](https://nodejs.org/) installed on your machine.
2. Open your terminal in this directory.
3. Run \`npm install\` to install the required dependencies.
4. Ensure your \`.env\` file has the correct credentials.
5. Run the bot using \`npm start\` or \`node bot.js\`.
`;
    zip.file('README.md', readme);
    
    const contentBlob = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(contentBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${sanitizedName}_bot.zip`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };


  if (isLoading) {
    return (
      <div className="min-h-screen bg-app-bg text-app-text text-app-text flex items-center justify-center">
        <Loader2 className="w-6 h-6 text-accent-primary animate-spin" />
      </div>
    );
  }

  const pBadge = platformBadge[flowPlatform] || {};

  return (
    <ReactFlowProvider>
      <div className="h-screen bg-app-bg text-app-text flex flex-col">
        {/* Top Bar */}
        <div className="h-14 bg-app-panel border-b border-app-border flex items-center justify-between px-4 shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="p-2 rounded-lg hover:bg-app-card text-app-muted hover:text-app-text transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <input
              type="text"
              value={flowName}
              onChange={(e) => setFlowName(e.target.value)}
              className="bg-transparent text-app-text font-semibold text-sm border-none outline-none focus:ring-0 w-48"
            />

            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-app-card border border-app-border rounded-lg text-xs text-app-muted">
              <span>{pBadge.icon}</span>
              {pBadge.label}
            </span>

            {/* Save status */}
            <div className="flex items-center gap-1.5 text-xs">
              {saveStatus === 'saving' && (
                <>
                  <Loader2 className="w-3 h-3 text-app-muted animate-spin" />
                  <span className="text-app-muted">Saving...</span>
                </>
              )}
              {saveStatus === 'saved' && (
                <>
                  <Check className="w-3 h-3 text-green-400" />
                  <span className="text-green-400">Saved</span>
                </>
              )}
              {saveStatus === 'idle' && hasUnsavedChanges && (
                <span className="text-amber-400 text-[10px]">● Unsaved</span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSave}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-app-card border border-app-border rounded-lg text-xs text-app-text hover:text-app-text hover:border-app-border-light transition-colors"
            >
              <Save className="w-3.5 h-3.5" />
              Save
            </button>

            <button
              onClick={() => setShowExport(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-app-card border border-app-border rounded-lg text-xs text-app-text hover:text-app-text hover:border-app-border-light transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Export
            </button>

            <button
              onClick={() => navigate(`/workbench/${id}`)}
              className="flex items-center gap-1.5 px-4 py-1.5 bg-gradient-to-r from-accent-primary to-accent-primary-light text-app-text rounded-lg text-xs font-semibold hover:shadow-lg hover:shadow-accent-primary/20 transition-all"
            >
              <FlaskConical className="w-3.5 h-3.5" />
              Test in Workbench
            </button>
          </div>
        </div>

        {/* Canvas area */}
        <div className="flex-1 flex overflow-hidden">
          <NodePalette />
          <div className="flex-1">
            <FlowCanvas />
          </div>
          {selectedNode && <ConfigPanel />}
        </div>
      </div>

      {/* Export Modal */}
      <Modal isOpen={showExport} onClose={() => setShowExport(false)} title="Export Workflow" maxWidth="max-w-2xl">
        <div>
          {/* Banner */}
          <div className="bg-accent-primary/5 border border-accent-primary/20 rounded-xl px-4 py-3 mb-4">
            <p className="text-xs text-app-text">
              💡 <strong>We provide the builder and workbench only — you own your bot.</strong>
            </p>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mb-4 bg-app-card rounded-lg p-1">
            <button
              onClick={() => setExportTab('json')}
              className={`flex-1 py-1.5 rounded-md text-xs font-medium transition-colors ${
                exportTab === 'json' ? 'bg-accent-primary/20 text-accent-primary-light' : 'text-app-muted hover:text-app-text'
              }`}
            >
              Flow JSON
            </button>
            <button
              onClick={() => setExportTab('code')}
              className={`flex-1 py-1.5 rounded-md text-xs font-medium transition-colors ${
                exportTab === 'code' ? 'bg-accent-primary/20 text-accent-primary-light' : 'text-app-muted hover:text-app-text'
              }`}
            >
              Generated Bot Code
            </button>
          </div>

          {/* Content */}
          <div className="relative pt-8">
            <div className="absolute top-0 right-0 flex items-center gap-2 z-10">
              <button
                onClick={handleDownload}
                className="flex items-center gap-1 px-2 py-1 bg-app-card border border-app-border rounded text-[10px] text-app-muted hover:text-app-text transition-colors"
              >
                <Download className="w-3 h-3" />
                Download
              </button>
              <button
                onClick={() =>
                  handleCopy(
                    exportTab === 'json'
                      ? JSON.stringify(exportData?.flowJson || getFlowJson(), null, 2)
                      : exportData?.generatedCode || ''
                  )
                }
                className="flex items-center gap-1 px-2 py-1 bg-app-card border border-app-border rounded text-[10px] text-app-muted hover:text-app-text transition-colors"
              >
                {copied ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3" />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <pre className="bg-app-bg border border-app-border rounded-xl p-4 text-xs text-app-text font-mono overflow-auto max-h-80">
              {exportTab === 'json'
                ? JSON.stringify(exportData?.flowJson || getFlowJson(), null, 2)
                : exportData?.generatedCode || 'Loading...'}
            </pre>
          </div>
        </div>
      </Modal>
    </ReactFlowProvider>
  );
}
