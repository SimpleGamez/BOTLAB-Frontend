import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { settingsAPI } from "../api/client";
import { Shield, Eye, EyeOff, Trash2, Save, Loader2, Check, Key, Sparkles, Brain, Zap } from "lucide-react";

const tabs = [
  { id: "platform", label: "Platform Tokens", icon: Key },
  { id: "ai", label: "AI Keys", icon: Sparkles },
];

const platformSections = [
  { key: "discord", name: "Discord", icon: "🎮", description: "Bot Token from Discord Developer Portal", placeholder: "Enter Discord Bot Token", helpText: "Create a bot at discord.com/developers → Applications → Bot → Copy Token" },
  { key: "whatsapp", name: "WhatsApp", icon: "💬", description: "QR scan flow — connect via Workbench", placeholder: "WhatsApp uses QR code scanning in the Workbench", helpText: "Start a test session and scan the QR code from your phone", qrBased: true },
  { key: "telegram", name: "Telegram", icon: "✈️", description: "Bot Token from @BotFather", placeholder: "Enter Telegram Bot Token", helpText: "Message @BotFather on Telegram → /newbot → Copy the token" },
];

const aiSections = [
  { key: "anthropic", name: "Anthropic (Claude)", Icon: Sparkles, placeholder: "sk-ant-...", helpText: "Get your key at console.anthropic.com" },
  { key: "openai", name: "OpenAI (GPT)", Icon: Brain, placeholder: "sk-...", helpText: "Get your key at platform.openai.com" },
  { key: "gemini", name: "Google Gemini", Icon: Zap, placeholder: "AIza...", helpText: "Get your key at aistudio.google.com" },
];

export default function Settings() {
  const [activeTab, setActiveTab] = useState("platform");
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["credentials"], queryFn: () => settingsAPI.getCredentials().then((r) => r.data.credentials) });
  const credentials = data || [];

  return (
    <div className="p-8 max-w-7xl mx-auto min-h-screen flex flex-col md:flex-row gap-10">
      {/* Sidebar (Master) */}
      <div className="w-full md:w-64 shrink-0 animate-slide-in">
        <div className="mb-8">
          <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-accent-primary/10 border border-accent-primary/20 flex items-center justify-center shadow-glow-violet">
              <Shield className="w-5 h-5 text-accent-primary-light" />
            </div>
            Settings
          </h1>
          <p className="text-sm text-slate-500 mt-2 font-light">Manage platform credentials and AI configuration.</p>
        </div>

        <div className="flex flex-col gap-2">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all duration-300 ${
                activeTab === id 
                  ? "bg-app-card border border-white/10 text-white shadow-inner" 
                  : "text-slate-500 hover:text-white hover:bg-white/5 border border-transparent"
              }`}
            >
              <Icon className={`w-5 h-5 ${activeTab === id ? "text-accent-primary-light" : ""}`} />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Content (Detail) */}
      <div className="flex-1 animate-slide-up stagger-1">
        {isLoading ? (
          <div className="flex items-center justify-center py-20"><Loader2 className="w-8 h-8 text-accent-primary animate-spin" /></div>
        ) : (
          <div className="space-y-6">
            {activeTab === "platform" && platformSections.map((p) => (
              <CredentialCard key={p.key} section={p} credential={credentials.find((c) => c.platform === p.key)} queryClient={queryClient} />
            ))}
            {activeTab === "ai" && aiSections.map((ai) => (
              <CredentialCard key={ai.key} section={ai} credential={credentials.find((c) => c.platform === ai.key)} queryClient={queryClient} isAI />
            ))}

            {/* Security note */}
            <div className="flex items-start gap-4 p-5 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl mt-8">
              <Shield className="w-6 h-6 text-emerald-500/60 mt-0.5 shrink-0" />
              <div>
                <h4 className="text-sm font-bold text-emerald-400 mb-1">Bank-grade Encryption</h4>
                <p className="text-xs text-emerald-500/70 leading-relaxed font-light">All credentials are encrypted with AES-256 before storage. Tokens are never returned in full via the API.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function CredentialCard({ section, credential, queryClient, isAI }) {
  const [token, setToken] = useState("");
  const [showToken, setShowToken] = useState(false);
  const [saved, setSaved] = useState(false);
  const isConfigured = credential?.configured;
  const Icon = section.Icon;

  const saveMutation = useMutation({
    mutationFn: () => settingsAPI.saveCredential(section.key, token),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["credentials"] });
      setToken("");
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => settingsAPI.deleteCredential(section.key),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["credentials"] }),
  });

  return (
    <div className={`bg-[#0a0a0a] rounded-2xl p-6 transition-all duration-300 relative overflow-hidden border ${isConfigured ? "border-white/10 shadow-2xl" : "border-white/5 opacity-90"}`}>
      {isConfigured && <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-[50px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />}
      
      <div className="flex items-center justify-between mb-6 relative z-10">
        <div className="flex items-center gap-4">
          {typeof section.icon === "string" ? (
            <div className="w-11 h-11 rounded-xl bg-[#0d1117] flex items-center justify-center text-xl border border-white/10">{section.icon}</div>
          ) : Icon ? (
            <div className="w-11 h-11 rounded-xl bg-accent-violet/10 border border-accent-violet/20 flex items-center justify-center">
              <Icon className="w-5 h-5 text-accent-violet-light" />
            </div>
          ) : null}
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">{section.name}</h3>
            <p className="text-[11px] font-medium text-slate-400">{section.description}</p>
          </div>
        </div>
        <span className={`text-[10px] font-bold px-3 py-1 rounded-lg tracking-wider uppercase ${isConfigured ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-white/5 text-slate-500 border border-white/5"}`}>
          {isConfigured ? "✓ Connected" : "Not set"}
        </span>
      </div>

      <div className="relative z-10">
        {isConfigured && (
          <div className="flex items-center gap-3 mb-4 p-3 bg-[#0d1117] rounded-xl border border-white/5">
            <code className="text-xs font-mono text-slate-400 flex-1 pl-2 tracking-widest">{credential.tokenPreview}</code>
            <button
              onClick={() => { if (confirm(`Remove ${section.name} credential?`)) deleteMutation.mutate(); }}
              className="text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-all p-1.5 rounded-lg"
              title="Remove"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}

        {!section.qrBased && (
          <div className="flex gap-3">
            <div className="relative flex-1">
              <input
                type={showToken ? "text" : "password"}
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder={isConfigured ? "Enter new token to replace..." : section.placeholder}
                className="w-full px-4 py-2.5 rounded-xl bg-[#0d1117] border border-white/10 text-white placeholder-slate-600 text-xs font-mono focus:outline-none focus:border-accent-violet focus:ring-1 focus:ring-accent-violet transition-all pr-10"
              />
              <button type="button" onClick={() => setShowToken(!showToken)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors">
                {showToken ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <button
              onClick={() => { if (!token.trim()) return; saveMutation.mutate(); }}
              disabled={!token.trim() || saveMutation.isPending}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all disabled:opacity-50 ${
                saved ? "bg-emerald-500/20 border border-emerald-500/30 text-emerald-400" : "bg-white text-black hover:bg-slate-200 shadow-[0_0_15px_rgba(255,255,255,0.1)]"
              }`}
            >
              {saveMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
              {saved ? "Saved!" : "Save"}
            </button>
          </div>
        )}

        <p className="text-[11px] text-slate-500 mt-3 leading-relaxed">💡 {section.helpText}</p>
      </div>
    </div>
  );
}
