import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { authAPI } from "../api/client";
import { Bot, Loader2, Eye, EyeOff, CheckCircle2, Circle } from "lucide-react";

function PasswordCheck({ label, pass }) {
  return (
    <div className={`flex items-center gap-2 text-xs transition-colors ${pass ? "text-emerald-400" : "text-slate-600"}`}>
      {pass ? <CheckCircle2 className="w-3 h-3" /> : <Circle className="w-3 h-3" />}
      {label}
    </div>
  );
}

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const setAuth = useAuthStore((s) => s.setAuth);
  const navigate = useNavigate();

  const checks = {
    length: password.length >= 8,
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
    number: /\d/.test(password),
    special: /[@$!%*?&]/.test(password),
  };
  const allPassed = Object.values(checks).every(Boolean);
  const strength = Object.values(checks).filter(Boolean).length;

  const validateForm = () => {
    if (!email || !password || !confirm) { setError("All fields are required"); return false; }
    if (!allPassed) { setError("Password does not meet requirements"); return false; }
    if (password !== confirm) { setError("Passwords do not match"); return false; }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!validateForm()) return;
    setLoading(true);
    try {
      const { data } = await authAPI.register(email, password);
      setAuth(data.user);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.error || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const strengthColors = ["bg-red-500", "bg-orange-500", "bg-yellow-500", "bg-lime-500", "bg-emerald-500"];
  const strengthLabels = ["", "Weak", "Fair", "Good", "Strong", "Very Strong"];

  return (
    <div className="min-h-screen flex bg-[#050505] text-slate-300 font-sans selection:bg-accent-violet/30 overflow-x-hidden relative">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />

      {/* Left decorative panel */}
      <div className="hidden lg:flex flex-col w-[520px] bg-[#0a0a0a] border-r border-white/5 relative overflow-hidden p-14 z-10">
        <div className="absolute top-1/3 -left-1/4 w-96 h-96 bg-accent-cyan/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/3 -right-1/4 w-96 h-96 bg-accent-violet/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 flex flex-col h-full">
          <div className="flex items-center gap-3 mb-auto animate-fade-in stagger-1">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-violet to-accent-cyan flex items-center justify-center shadow-lg shadow-accent-violet/20">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">BotLab</h1>
              <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest">Workflow Studio</p>
            </div>
          </div>

          <div className="my-auto animate-fade-in stagger-2">
            <h2 className="text-4xl font-bold text-white leading-tight mb-6 tracking-tight">
              Start building<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-violet to-accent-cyan">for free today</span>
            </h2>
            <p className="text-slate-400 text-base leading-relaxed mb-10">
              Join developers building powerful chatbots without writing a single line of code.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-auto animate-fade-in stagger-3">
            {[["Discord", "🎮", "bg-indigo-500/10 border-indigo-500/20 text-indigo-400"],
              ["Telegram", "✈️", "bg-sky-500/10 border-sky-500/20 text-sky-400"],
              ["WhatsApp", "💬", "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"],
              ["AI Nodes", "🤖", "bg-violet-500/10 border-violet-500/20 text-violet-400"]
            ].map(([label, icon, cls]) => (
              <div key={label} className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-xs font-semibold ${cls}`}>
                <span className="text-lg">{icon}</span>{label}
              </div>
            ))}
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
            <h2 className="text-2xl font-bold text-white mb-1.5 tracking-tight">Create your account</h2>
            <p className="text-sm text-slate-400">Start building chatbot workflows</p>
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
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@example.com" className="w-full px-4 py-2.5 rounded-xl bg-[#0d1117] border border-white/10 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-accent-violet focus:ring-1 focus:ring-accent-violet transition-all" autoFocus />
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
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors">
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {password && (
                <div className="mt-3 space-y-2">
                  <div className="flex gap-1 items-center">
                    {[1,2,3,4,5].map(i => (
                      <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300 ${i <= strength ? strengthColors[strength - 1] : "bg-white/10"}`} />
                    ))}
                    <span className="text-xs text-slate-500 ml-2 w-16">{strengthLabels[strength]}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    <PasswordCheck label="8+ characters" pass={checks.length} />
                    <PasswordCheck label="Uppercase letter" pass={checks.upper} />
                    <PasswordCheck label="Lowercase letter" pass={checks.lower} />
                    <PasswordCheck label="Number" pass={checks.number} />
                    <PasswordCheck label="Special character" pass={checks.special} />
                  </div>
                </div>
              )}
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-400 mb-2 uppercase tracking-widest">Confirm Password</label>
              <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required placeholder="••••••••" className="w-full px-4 py-2.5 rounded-xl bg-[#0d1117] border border-white/10 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-accent-violet focus:ring-1 focus:ring-accent-violet transition-all" />
              {confirm && password !== confirm && (
                <p className="text-xs text-rose-400 mt-1.5 font-medium">Passwords do not match</p>
              )}
            </div>

            <button type="submit" disabled={loading || !allPassed} className="w-full py-3 rounded-xl font-bold bg-white text-black hover:bg-slate-200 flex items-center justify-center gap-2 mt-6 text-sm transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] disabled:opacity-50">
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
              {loading ? "Creating account..." : "Create Account"}
            </button>

            <div className="pt-4 text-center border-t border-white/5">
              <p className="text-xs text-slate-400">
                Already have an account?{" "}
                <Link to="/login" className="text-accent-violet-light font-semibold hover:underline">
                  Sign in
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
