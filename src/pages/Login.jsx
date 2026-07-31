import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { authAPI } from "../api/client";
import { Bot, Loader2, Eye, EyeOff, Sparkles, Zap, Shield } from "lucide-react";

const features = [
  { icon: Zap, text: "Visual flow builder for bots" },
  { icon: Shield, text: "AES-256 encrypted credentials" },
  { icon: Sparkles, text: "Built-in AI node support" },
];

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const setAuth = useAuthStore((s) => s.setAuth);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await authAPI.login(email, password);
      setAuth(res.data.user);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.error || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-[#050505] text-slate-300 font-sans selection:bg-accent-violet/30 overflow-x-hidden relative">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />

      {/* Left decorative panel */}
      <div className="hidden lg:flex flex-col w-[520px] bg-[#0a0a0a] border-r border-white/5 relative overflow-hidden p-14 z-10">
        <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-accent-violet/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-accent-cyan/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-auto animate-fade-in stagger-1">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-violet to-accent-cyan flex items-center justify-center shadow-lg shadow-accent-violet/20">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">BotLab</h1>
              <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest">Workflow Studio</p>
            </div>
          </div>

          {/* Hero text */}
          <div className="my-auto animate-fade-in stagger-2">
            <h2 className="text-4xl font-bold text-white leading-tight mb-6 tracking-tight">
              Build smarter<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-violet to-accent-cyan">bots visually</span>
            </h2>
            <p className="text-slate-400 text-base leading-relaxed mb-10">
              Connect Discord, Telegram, and WhatsApp bots with a visual drag-and-drop workflow editor. Zero boilerplate required.
            </p>

            <div className="space-y-3">
              {features.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-lg bg-accent-violet/10 border border-accent-violet/20 flex items-center justify-center">
                    <Icon className="w-3.5 h-3.5 text-accent-violet-light" />
                  </div>
                  <span className="text-sm text-slate-400 font-medium">{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom quote */}
          <div className="bg-[#111] rounded-2xl p-6 mt-auto border border-white/5 shadow-2xl animate-fade-in stagger-3">
            <p className="text-sm text-slate-300 italic leading-relaxed">"The fastest way to ship production chatbots without writing a single line."</p>
            <p className="text-xs font-semibold text-accent-violet-light mt-3 uppercase tracking-wider">— BotLab team</p>
          </div>
        </div>
      </div>

      {/* Right - Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-[#050505]/80 relative z-10">
        <div className="w-full max-w-[400px] bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 shadow-2xl animate-slide-up">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-violet to-accent-cyan flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">BotLab</h1>
          </div>

          <div className="mb-8 text-center lg:text-left">
            <h2 className="text-2xl font-bold text-white mb-1.5 tracking-tight">Welcome back</h2>
            <p className="text-sm text-slate-400">Sign in to your workspace</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm flex items-center gap-3 animate-fade-in">
                <div className="w-2 h-2 rounded-full bg-rose-400 shrink-0 animate-pulse" />
                {error}
              </div>
            )}

            <div>
              <label className="block text-[11px] font-bold text-slate-400 mb-2 uppercase tracking-widest">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
                className="w-full px-4 py-2.5 rounded-xl bg-[#0d1117] border border-white/10 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-accent-violet focus:ring-1 focus:ring-accent-violet transition-all"
                autoFocus
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-400 mb-2 uppercase tracking-widest">Password</label>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0d1117] border border-white/10 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-accent-violet focus:ring-1 focus:ring-accent-violet transition-all pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
                >
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading} className="w-full py-3 rounded-xl font-bold bg-white text-black hover:bg-slate-200 flex items-center justify-center gap-2 mt-6 text-sm transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] disabled:opacity-50">
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
              {loading ? "Signing in..." : "Sign In"}
            </button>

            <div className="pt-4 text-center border-t border-white/5">
              <p className="text-xs text-slate-400">
                Don't have an account?{" "}
                <Link to="/register" className="text-accent-violet-light font-semibold hover:underline">
                  Create one free
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
