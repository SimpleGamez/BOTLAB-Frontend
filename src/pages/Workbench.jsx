import { useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { io } from "socket.io-client";
import { useWorkbenchStore } from "../store/workbenchStore";
import { workflowsAPI, workbenchAPI } from "../api/client";
import ConnectionStatus from "../components/workbench/ConnectionStatus";
import LiveChatFeed from "../components/workbench/LiveChatFeed";
import ExecutionTracer from "../components/workbench/ExecutionTracer";
import VariableInspector from "../components/workbench/VariableInspector";
import SessionControls from "../components/workbench/SessionControls";
import { ArrowLeft, Pencil, Loader2 } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

const WS_URL = import.meta.env.VITE_WS_URL || "";

const platformBadge = {
  discord: { icon: "🎮", label: "Discord", color: "bg-indigo-500/12 text-indigo-300 border-indigo-500/20" },
  whatsapp: { icon: "💬", label: "WhatsApp", color: "bg-emerald-500/12 text-emerald-300 border-emerald-500/20" },
  telegram: { icon: "✈️", label: "Telegram", color: "bg-sky-500/12 text-sky-300 border-sky-500/20" },
};

export default function Workbench() {
  const { id } = useParams();
  const navigate = useNavigate();
  const socketRef = useRef(null);
  const { sessionId, status, error, qrCode, setStatus, setSession, addMessage, addExecution, setVariable, setActiveNode, clearActiveNode, resetWorkbench, setQrCode, setCooldown } = useWorkbenchStore();

  const { data: workflow, isLoading } = useQuery({ queryKey: ["workflow", id], queryFn: () => workflowsAPI.get(id).then((r) => r.data.workflow), enabled: !!id });

  useEffect(() => {
    if (id) {
      workbenchAPI.active(id).then((res) => {
        if (res.data.session && res.data.session.workflowId === id) {
          const s = res.data.session;
          setSession(s.id, s.platform, s.workflowName, s.startedAt);
          setStatus(s.status);
          Promise.all([workbenchAPI.messages(s.id), workbenchAPI.logs(s.id), workbenchAPI.variables(s.id)]).then(([msgRes, logRes, varRes]) => {
            msgRes.data.messages.forEach((m) => addMessage(m));
            logRes.data.logs.forEach((l) => addExecution(l));
            varRes.data.variables.forEach((v) => setVariable(v.key, v.value));
          }).catch((err) => console.error("[Workbench] Failed to hydrate history", err));
        } else if (res.data.cooldownRemainingMs > 0) {
          setCooldown(res.data.cooldownRemainingMs);
        }
      }).catch((err) => console.error("[Workbench] Failed to fetch active session", err));
    }
  }, [id, setSession, setStatus, addMessage, addExecution, setVariable, setCooldown]);

  useEffect(() => {
    const socket = io(WS_URL, { transports: ["websocket", "polling"] });
    socketRef.current = socket;
    socket.on("SESSION_STATUS", (data) => {
      setStatus(data.status, data.reason);
      if (data.status === "stopped" || data.status === "error") setCooldown(2 * 60 * 1000);
      if (data.platform) useWorkbenchStore.setState({ platform: data.platform });
    });
    socket.on("CHAT_MESSAGE", addMessage);
    socket.on("NODE_EXECUTION", (data) => {
      addExecution({ nodeId: data.nodeId, nodeType: data.nodeType, label: data.label, status: data.status, input: data.input, output: data.output, durationMs: data.durationMs, timestamp: data.timestamp });
      if (data.status === "running") setActiveNode(data.nodeId);
      else setTimeout(() => clearActiveNode(data.nodeId), 500);
    });
    socket.on("VARIABLE_UPDATE", (data) => setVariable(data.key, data.value));
    socket.on("WA_QR", (data) => setQrCode(data.qr));
    socket.on("SESSION_ERROR", (data) => { setStatus("error", data.error); setCooldown(2 * 60 * 1000); });
    return () => { socket.disconnect(); resetWorkbench(); };
  }, []);

  useEffect(() => {
    if (sessionId && socketRef.current) socketRef.current.emit("JOIN_SESSION", sessionId);
  }, [sessionId]);

  if (isLoading) return (
    <div className="min-h-screen bg-app-bg flex items-center justify-center">
      <Loader2 className="w-6 h-6 text-accent-primary animate-spin" />
    </div>
  );

  const pBadge = platformBadge[workflow?.platform] || {};
  const isLive = ["queued", "connecting", "connected", "running"].includes(status);

  return (
    <div className="h-screen bg-app-bg flex flex-col overflow-hidden">
      {/* QR Modal */}
      {qrCode && status === "connecting" && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center">
          <div className="glass-panel rounded-2xl p-8 max-w-sm w-full shadow-panel flex flex-col items-center text-center animate-slide-in mx-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/12 border border-emerald-500/20 flex items-center justify-center mb-4">
              <span className="text-2xl">🤖</span>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Connect WhatsApp</h3>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">Open WhatsApp → Linked Devices → Scan this QR code to start the session.</p>
            <div className="bg-white p-4 rounded-2xl shadow-glow-green">
              {qrCode.startsWith("data:image") ? <img src={qrCode} alt="WhatsApp QR" width={200} height={200} /> : <QRCodeSVG value={qrCode} size={200} />}
            </div>
          </div>
        </div>
      )}

      {/* Top Bar */}
      <header className={`h-13 flex items-center justify-between px-4 shrink-0 border-b transition-all duration-500 ${isLive ? "bg-emerald-500/3 border-emerald-500/20" : "bg-app-panel/80 border-app-border"}`} style={{ height: "52px" }}>
        <div className="flex items-center gap-3">
          <button onClick={() => navigate("/")} className="p-1.5 rounded-lg hover:bg-app-card text-slate-600 hover:text-white transition-all">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="w-px h-5 bg-app-border" />
          <div className="flex items-center gap-2.5">
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-md border ${pBadge.color}`}>{pBadge.icon} {pBadge.label}</span>
            <h2 className="text-sm font-semibold text-white">{workflow?.name || "Workbench"}</h2>
          </div>
          <ConnectionStatus status={status} />
        </div>

        <div className="flex items-center gap-2">
          <button onClick={() => navigate(`/editor/${id}`)} className="flex items-center gap-1.5 px-3 py-1.5 bg-app-card border border-app-border rounded-lg text-xs text-slate-400 hover:text-white hover:border-app-border-light transition-all">
            <Pencil className="w-3 h-3" /> Edit Flow
          </button>
          <SessionControls workflowId={id} />
        </div>
      </header>

      {/* Error banner */}
      {error && (
        <div className="bg-red-500/8 border-b border-red-500/15 px-4 py-2 flex items-center gap-2 shrink-0">
          <div className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" />
          <p className="text-xs text-red-400">{error}</p>
        </div>
      )}

      {/* Split Pane */}
      <div className="flex-1 flex overflow-hidden">
        <div className="w-[380px] shrink-0 border-r border-app-border flex flex-col">
          <LiveChatFeed />
        </div>
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-hidden">
            <ExecutionTracer />
          </div>
          <VariableInspector />
        </div>
      </div>
    </div>
  );
}
