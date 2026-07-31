import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { workflowsAPI, settingsAPI } from "../api/client";
import Modal from "../components/ui/Modal";
import { Plus, Search, MoreVertical, Pencil, Trash2, FlaskConical, Loader2, Eye, EyeOff, Key, Bot, Zap, ArrowRight, Upload } from "lucide-react";

const platformConfig = {
  discord: { label: "Discord", icon: "🎮", bg: "from-indigo-500/10 to-indigo-600/5", border: "border-indigo-500/15", badge: "bg-indigo-500/15 text-indigo-300 border-indigo-500/20", tokenLabel: "Bot Token", tokenPlaceholder: "Enter Discord Bot Token", tokenHelp: "Create a bot at discord.com/developers" },
  whatsapp: { label: "WhatsApp", icon: "💬", bg: "from-emerald-500/10 to-emerald-600/5", border: "border-emerald-500/15", badge: "bg-emerald-500/15 text-emerald-300 border-emerald-500/20", isQR: true },
  telegram: { label: "Telegram", icon: "✈️", bg: "from-sky-500/10 to-sky-600/5", border: "border-sky-500/15", badge: "bg-sky-500/15 text-sky-300 border-sky-500/20", tokenLabel: "Bot Token", tokenPlaceholder: "Enter Telegram Bot Token", tokenHelp: "Message @BotFather on Telegram to get your token" },
};

export default function Dashboard() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [filterPlatform, setFilterPlatform] = useState("all");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPlatform, setNewPlatform] = useState("discord");
  const [newToken, setNewToken] = useState("");
  const [showToken, setShowToken] = useState(false);
  const [tokenError, setTokenError] = useState("");
  const [openMenu, setOpenMenu] = useState(null);
  const [importFlowData, setImportFlowData] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target.result);
        const flowJson = json.flowJson || json; // Support both full export format and raw flowJson
        
        if (!flowJson.nodes || !flowJson.edges) {
          throw new Error("Invalid format: Missing nodes or edges");
        }

        setImportFlowData(flowJson);
        setNewName(json.name || "Imported Bot");
        if (json.platform && platformConfig[json.platform]) {
          setNewPlatform(json.platform);
        }
        setShowCreateModal(true);
      } catch (err) {
        alert("Failed to parse JSON file: " + err.message);
      }
      e.target.value = ''; // Reset input
    };
    reader.readAsText(file);
  };

  const { data, isLoading } = useQuery({ queryKey: ["workflows"], queryFn: () => workflowsAPI.list().then((r) => r.data.workflows) });

  const createMutation = useMutation({
    mutationFn: async () => {
      const pCfg = platformConfig[newPlatform];
      if (pCfg.tokenLabel && newToken.trim()) await settingsAPI.saveCredential(newPlatform, newToken.trim());
      return workflowsAPI.create(newName, newPlatform, importFlowData);
    },
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ["workflows"] });
      setShowCreateModal(false); setNewName(""); setNewToken(""); setShowToken(false); setTokenError(""); setImportFlowData(null);
      navigate(`/editor/${res.data.workflow.id}`);
    },
    onError: (err) => setTokenError(err.response?.data?.error || "Failed to create workflow"),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => workflowsAPI.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["workflows"] }),
  });

  const workflows = (data || []).filter((w) => {
    if (filterPlatform !== "all" && w.platform !== filterPlatform) return false;
    if (search && !w.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="p-8 max-w-7xl mx-auto min-h-screen">
      {/* Bento Header Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12 animate-slide-up stagger-1">
        
        {/* Main Title Card */}
        <div className="lg:col-span-2 bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 relative overflow-hidden flex flex-col justify-center min-h-[200px] shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent-violet/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />
          <div className="relative z-10">
            <h1 className="text-4xl font-bold text-white tracking-tight mb-2">Workflows</h1>
            <p className="text-base text-slate-400 max-w-md">Design, test, and deploy intelligent chatbot flows with a visual editor.</p>
          </div>
        </div>

        {/* Quick Actions Card */}
        <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 relative overflow-hidden flex flex-col justify-center min-h-[200px] shadow-2xl">
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-cyan/10 rounded-full blur-[80px] translate-y-1/3 -translate-x-1/4 pointer-events-none" />
          <div className="relative z-10 space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Quick Actions</h3>
            <input type="file" accept=".json" ref={fileInputRef} onChange={handleFileUpload} className="hidden" />
            <button onClick={() => setShowCreateModal(true)} className="w-full py-3 rounded-xl font-bold bg-white text-black hover:bg-slate-200 flex items-center justify-center gap-2 text-sm transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)]">
              <Plus className="w-4 h-4" /> New Workflow
            </button>
            <button onClick={() => fileInputRef.current?.click()} className="w-full py-3 rounded-xl font-semibold text-slate-300 bg-[#0d1117] border border-white/10 hover:bg-white/5 hover:text-white flex items-center justify-center gap-2 text-sm transition-all">
              <Upload className="w-4 h-4" /> Import JSON
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-8 animate-fade-in stagger-2">
        <div className="flex flex-wrap gap-2">
          {["all", ...Object.keys(platformConfig)].map((p) => (
            <button
              key={p}
              onClick={() => setFilterPlatform(p)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                filterPlatform === p
                  ? "bg-white/10 text-white border border-white/20 shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                  : "text-slate-400 hover:text-white bg-[#0a0a0a] border border-white/5 hover:border-white/10"
              }`}
            >
              {p === "all" ? "All Platforms" : platformConfig[p]?.icon + " " + platformConfig[p]?.label}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-[280px]">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search workflows..."
            className="w-full pl-10 pr-4 py-2.5 bg-[#0d1117] border border-white/10 rounded-xl text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-accent-violet focus:ring-1 focus:ring-accent-violet transition-all"
          />
        </div>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="flex items-center justify-center py-32">
          <Loader2 className="w-8 h-8 text-accent-violet animate-spin" />
        </div>
      ) : workflows.length === 0 ? (
        <div className="text-center py-32 animate-fade-in stagger-3">
          <div className="w-20 h-20 rounded-2xl bg-[#0a0a0a] border border-white/10 flex items-center justify-center mx-auto mb-6 shadow-xl relative overflow-hidden">
            <Bot className="w-9 h-9 text-slate-600 relative z-10" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">No workflows yet</h3>
          <p className="text-sm text-slate-400 mb-8 max-w-sm mx-auto">Create your first chatbot workflow to get started building bots visually.</p>
          <button
            onClick={() => setShowCreateModal(true)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-bold rounded-xl text-sm hover:bg-slate-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] group"
          >
            <Plus className="w-4 h-4" />
            Create your first workflow
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 animate-fade-in stagger-3">
          {workflows.map((w) => {
            const pCfg = platformConfig[w.platform] || {};
            return (
              <div
                key={w.id}
                className="group bg-[#0a0a0a] border border-white/5 hover:border-white/20 rounded-2xl p-6 cursor-pointer relative overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.1)]"
                onClick={() => navigate(`/editor/${w.id}`)}
              >
                <div className="flex items-start justify-between mb-6">
                  <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg border text-xs font-semibold ${pCfg.badge}`}>
                    <span className="text-sm">{pCfg.icon}</span> {pCfg.label}
                  </span>

                  <div className="relative" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={(e) => { e.stopPropagation(); setOpenMenu(openMenu === w.id ? null : w.id); }}
                      className="p-2 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-white/10 text-slate-400 hover:text-white transition-all"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>
                    {openMenu === w.id && (
                      <div className="absolute right-0 top-10 w-44 bg-[#111] border border-white/10 rounded-xl shadow-2xl z-20 overflow-hidden">
                        <button onClick={(e) => { e.stopPropagation(); navigate(`/editor/${w.id}`); }} className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-semibold text-slate-300 hover:bg-white/5 hover:text-white transition-colors">
                          <Pencil className="w-3.5 h-3.5 text-slate-400" /> Edit Flow
                        </button>
                        <button onClick={(e) => { e.stopPropagation(); navigate(`/workbench/${w.id}`); }} className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-semibold text-slate-300 hover:bg-white/5 hover:text-white transition-colors">
                          <FlaskConical className="w-3.5 h-3.5 text-slate-400" /> Workbench
                        </button>
                        <div className="h-px bg-white/5 mx-2" />
                        <button onClick={(e) => { e.stopPropagation(); if (confirm("Delete this workflow?")) deleteMutation.mutate(w.id); setOpenMenu(null); }} className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition-colors">
                          <Trash2 className="w-3.5 h-3.5" /> Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <h3 className="text-lg font-bold text-white mb-1.5 group-hover:text-accent-violet-light transition-colors tracking-tight">
                  {w.name}
                </h3>
                <p className="text-xs text-slate-500 font-medium">Updated {new Date(w.updatedAt).toLocaleDateString()}</p>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-1 group-hover:translate-y-0">
                  <span className="text-xs font-bold text-accent-violet-light">Open Editor</span>
                  <ArrowRight className="w-3.5 h-3.5 text-accent-violet-light group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Create Modal */}
      <Modal isOpen={showCreateModal} onClose={() => { setShowCreateModal(false); setTokenError(""); setImportFlowData(null); }} title={importFlowData ? "Import Workflow" : "New Workflow"}>
        <div className="space-y-5">
          {tokenError && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-medium">{tokenError}</div>
          )}

          <div>
            <label className="block text-[11px] font-bold text-slate-400 mb-2 uppercase tracking-widest">Workflow Name</label>
            <input type="text" value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="My awesome bot" className="w-full px-4 py-2.5 rounded-xl bg-[#0d1117] border border-white/10 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-accent-violet focus:ring-1 focus:ring-accent-violet transition-all" autoFocus />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-400 mb-2 uppercase tracking-widest">Platform</label>
            <div className="grid grid-cols-3 gap-2">
              {Object.entries(platformConfig).map(([key, cfg]) => (
                <button
                  key={key}
                  onClick={() => { setNewPlatform(key); setNewToken(""); }}
                  className={`flex flex-col items-center gap-1.5 px-3 py-3 rounded-xl border text-sm font-medium transition-all ${
                    newPlatform === key
                      ? "bg-accent-violet/15 border-accent-violet/40 text-white shadow-[0_0_15px_rgba(139,92,246,0.15)]"
                      : "bg-[#0d1117] border-white/5 text-slate-400 hover:text-white hover:border-white/10"
                  }`}
                >
                  <span className="text-xl">{cfg.icon}</span>
                  <span className="text-xs font-semibold">{cfg.label}</span>
                </button>
              ))}
            </div>
          </div>

          {(() => {
            const pCfg = platformConfig[newPlatform];
            if (!pCfg.tokenLabel) return (
              <div className="bg-emerald-500/5 border border-emerald-500/15 rounded-xl px-4 py-3">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm">💬</span>
                  <span className="text-xs font-bold text-emerald-400">WhatsApp — QR Code Login</span>
                </div>
                <p className="text-xs text-slate-400">{pCfg.tokenHelp}</p>
              </div>
            );
            return (
              <div>
                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 mb-2 uppercase tracking-widest">
                  <Key className="w-3 h-3" /> {pCfg.tokenLabel}
                </label>
                <div className="relative">
                  <input type={showToken ? "text" : "password"} value={newToken} onChange={(e) => setNewToken(e.target.value)} placeholder={pCfg.tokenPlaceholder} className="w-full px-4 py-2.5 rounded-xl bg-[#0d1117] border border-white/10 text-white placeholder-slate-600 text-xs font-mono focus:outline-none focus:border-accent-violet focus:ring-1 focus:ring-accent-violet transition-all pr-10" />
                  <button type="button" onClick={() => setShowToken(!showToken)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors">
                    {showToken ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
                <p className="text-xs text-slate-500 mt-1.5">💡 {pCfg.tokenHelp}</p>
              </div>
            );
          })()}

          <button
            onClick={() => createMutation.mutate()}
            disabled={!newName.trim() || (platformConfig[newPlatform].tokenLabel && !newToken.trim()) || createMutation.isPending}
            className="w-full py-3 rounded-xl font-bold bg-white text-black hover:bg-slate-200 flex items-center justify-center gap-2 text-sm transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] disabled:opacity-50"
          >
            {createMutation.isPending && <Loader2 className="w-4 h-4 animate-spin" />}
            Create Workflow
          </button>

          <div className="bg-[#0d1117] border border-white/5 rounded-xl px-3.5 py-2.5">
            <p className="text-xs text-slate-500">🔒 Tokens encrypted with AES-256 — never stored in plain text.</p>
          </div>
        </div>
      </Modal>
    </div>
  );
}
