import { useNavigate } from 'react-router-dom';
import { 
  GitBranch, 
  Activity, 
  Search, 
  Lock, 
  Download,
  ArrowRight,
  Play,
  CheckCircle2,
  XCircle,
  MessageSquare,
  MessageCircle,
  Send,
  Camera,
  Bot,
  TerminalSquare
} from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();

  const features = [
    {
      title: "Visual Workflow Builder",
      description: "Drag, drop, and connect logic. Design conversational paths visually without touching a single line of code.",
      icon: GitBranch,
      color: "text-accent-primary-light",
      bg: "bg-[#111]",
      border: "border-white/10",
      glow: "group-hover:shadow-[0_0_30px_rgba(139,92,246,0.15)]"
    },
    {
      title: "Multi-Platform Adapters",
      description: "Deploy everywhere. Connect to Discord, WhatsApp (via WPPConnect/Baileys), and Telegram natively.",
      icon: MessageSquare,
      color: "text-blue-400",
      bg: "bg-[#111]",
      border: "border-white/10",
      glow: "group-hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]"
    },
    {
      title: "Real-time Execution Tracing",
      description: "See your logic execute live. Nodes highlight in real-time during test sessions so you know exactly what is happening.",
      icon: Activity,
      color: "text-emerald-400",
      bg: "bg-[#111]",
      border: "border-white/10",
      glow: "group-hover:shadow-[0_0_30px_rgba(52,211,153,0.15)]"
    },
    {
      title: "Live Variable Inspector",
      description: "Debug with confidence. Inspect active context, session variables, and API responses instantly as your bot runs.",
      icon: Search,
      color: "text-amber-400",
      bg: "bg-[#111]",
      border: "border-white/10",
      glow: "group-hover:shadow-[0_0_30px_rgba(251,191,36,0.15)]"
    },
    {
      title: "Ephemeral Test Sessions",
      description: "Spin up and tear down isolated connections per test session. Zero persistent background processes until you deploy.",
      icon: Lock,
      color: "text-rose-400",
      bg: "bg-[#111]",
      border: "border-white/10",
      glow: "group-hover:shadow-[0_0_30px_rgba(244,63,94,0.15)]"
    },
    {
      title: "Self-Hostable Export",
      description: "No vendor lock-in. One-click export your designed workflows into a standalone Node.js bot ready for your own server.",
      icon: Download,
      color: "text-cyan-400",
      bg: "bg-[#111]",
      border: "border-white/10",
      glow: "group-hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]"
    }
  ];

  const platforms = [
    { name: "Discord", icon: MessageSquare },
    { name: "WhatsApp", icon: MessageCircle },
    { name: "Telegram", icon: Send }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-slate-300 font-sans selection:bg-accent-violet/30 overflow-x-hidden relative">
      
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-accent-violet/10 blur-[150px] pointer-events-none" />

      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-[#050505]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bot className="w-6 h-6 text-accent-violet" />
            <span className="font-bold text-lg text-white">BotLab</span>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/login')} className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
              Login
            </button>
            <button onClick={() => navigate('/register')} className="text-sm font-medium bg-white text-black px-4 py-1.5 rounded hover:bg-slate-200 transition-colors">
              Start Free
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-40 md:pt-48 pb-20 px-6 max-w-7xl mx-auto text-center z-10">
        <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight mb-6 animate-slide-up">
          Build bots visually.<br />Deploy anywhere.
        </h1>
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 animate-slide-up stagger-1">
          The open-source, node-based workflow builder for modern chatbots. Design, trace, and launch intelligent agents with zero boilerplate.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up stagger-2">
          <button onClick={() => navigate('/register')} className="w-full sm:w-auto bg-white text-black px-8 py-3 rounded-md font-semibold hover:bg-slate-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)]">
            Start Building Free
          </button>
        </div>

        {/* Animated Node Canvas (Hero Centerpiece) */}
        <div className="mt-16 w-full overflow-x-auto pb-8 -mb-8 animate-slide-up stagger-3">
          <div className="relative mx-auto min-w-[1000px] max-w-[1000px] h-[400px] bg-[#080d1a] rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
            
            <style dangerouslySetInnerHTML={{ __html: `
              @keyframes nodeDrift {
                0%, 100% { transform: translateY(0px); }
                50% { transform: translateY(-5px); }
              }
              
              @keyframes nodeGlow1 {
                0%, 20% { box-shadow: 0 0 30px rgba(52,211,153,0.6); border-color: rgba(52,211,153,0.9); }
                35%, 100% { box-shadow: 0 0 0px rgba(52,211,153,0); border-color: rgba(52,211,153,0.3); }
              }

              @keyframes nodeGlow2 {
                0%, 24% { box-shadow: 0 0 0px rgba(251,191,36,0); border-color: rgba(251,191,36,0.3); }
                25%, 45% { box-shadow: 0 0 30px rgba(251,191,36,0.6); border-color: rgba(251,191,36,0.9); }
                60%, 100% { box-shadow: 0 0 0px rgba(251,191,36,0); border-color: rgba(251,191,36,0.3); }
              }

              @keyframes nodeGlow3 {
                0%, 49% { box-shadow: 0 0 0px rgba(139,92,246,0); border-color: rgba(139,92,246,0.3); }
                50%, 70% { box-shadow: 0 0 30px rgba(139,92,246,0.6); border-color: rgba(139,92,246,0.9); }
                85%, 100% { box-shadow: 0 0 0px rgba(139,92,246,0); border-color: rgba(139,92,246,0.3); }
              }

              @keyframes nodeGlow4 {
                0%, 74% { box-shadow: 0 0 0px rgba(59,130,246,0); border-color: rgba(59,130,246,0.3); }
                75%, 95% { box-shadow: 0 0 30px rgba(59,130,246,0.6); border-color: rgba(59,130,246,0.9); }
                100% { box-shadow: 0 0 0px rgba(59,130,246,0); border-color: rgba(59,130,246,0.3); }
              }
              
              .float-1 { animation: nodeDrift 5s ease-in-out infinite 0s, nodeGlow1 4s linear infinite 0s; }
              .float-2 { animation: nodeDrift 6s ease-in-out infinite 0.5s, nodeGlow2 4s linear infinite 0s; }
              .float-3 { animation: nodeDrift 4s ease-in-out infinite 1s, nodeGlow3 4s linear infinite 0s; }
              .float-4 { animation: nodeDrift 7s ease-in-out infinite 1.5s, nodeGlow4 4s linear infinite 0s; }
            `}} />

            {/* Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

            {/* SVG Connecting Edges */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 1000 400">
              <path id="edge1" d="M 215 200 C 255 200, 245 120, 285 120" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeDasharray="4 4" />
              <path id="edge2" d="M 465 120 C 505 120, 495 280, 535 280" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeDasharray="4 4" />
              <path id="edge3" d="M 715 280 C 755 280, 745 200, 785 200" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeDasharray="4 4" />
              
              {/* Pulse 1 */}
              <circle r="4" fill="#34d399" filter="drop-shadow(0 0 8px #34d399)" opacity="0">
                <animateMotion dur="4s" repeatCount="indefinite" path="M 215 200 C 255 200, 245 120, 285 120" keyPoints="0;1;1;1" keyTimes="0;0.25;0.251;1" calcMode="linear" />
                <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.05;0.20;0.25;1" dur="4s" repeatCount="indefinite" />
              </circle>

              {/* Pulse 2 */}
              <circle r="4" fill="#f59e0b" filter="drop-shadow(0 0 8px #f59e0b)" opacity="0">
                <animateMotion dur="4s" repeatCount="indefinite" path="M 465 120 C 505 120, 495 280, 535 280" keyPoints="0;0;1;1;1" keyTimes="0;0.25;0.5;0.501;1" calcMode="linear" />
                <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;0.25;0.30;0.45;0.50;1" dur="4s" repeatCount="indefinite" />
              </circle>

              {/* Pulse 3 */}
              <circle r="4" fill="#8b5cf6" filter="drop-shadow(0 0 8px #8b5cf6)" opacity="0">
                <animateMotion dur="4s" repeatCount="indefinite" path="M 715 280 C 755 280, 745 200, 785 200" keyPoints="0;0;1;1" keyTimes="0;0.5;0.75;1" calcMode="linear" />
                <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;0.5;0.55;0.70;0.75;1" dur="4s" repeatCount="indefinite" />
              </circle>
            </svg>

            {/* Real Workbench Node 1: Trigger */}
            <div className="absolute top-[160px] left-[35px] w-[180px] h-[80px] bg-[#0f172a] border-2 border-emerald-500/40 rounded-xl shadow-xl float-1 z-10 overflow-hidden text-left flex flex-col justify-between">
              <div className="flex items-center gap-2 px-3 py-2 border-b border-emerald-500/20 bg-emerald-500/10">
                <div className="w-5 h-5 rounded-md bg-emerald-500/20 flex items-center justify-center shrink-0">
                  <TerminalSquare className="w-3 h-3 text-emerald-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-emerald-300 truncate leading-none">New Message</p>
                  <p className="text-[9px] text-emerald-500/80 font-medium leading-none mt-0.5">Trigger</p>
                </div>
              </div>
              <div className="px-3 py-1.5 bg-[#0b0f19]">
                <p className="text-[10px] text-slate-400 font-mono truncate">Pattern: /start</p>
              </div>
              <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-3 h-3 rounded-full bg-emerald-500 border-2 border-[#0f172a] shadow-sm z-20" />
            </div>

            {/* Real Workbench Node 2: Condition */}
            <div className="absolute top-[80px] left-[285px] w-[180px] h-[80px] bg-[#0f172a] border-2 border-amber-500/40 rounded-xl shadow-xl float-2 z-10 overflow-hidden text-left flex flex-col justify-between">
              <div className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-3 h-3 rounded-full bg-amber-500 border-2 border-[#0f172a] shadow-sm z-20" />
              <div className="flex items-center gap-2 px-3 py-2 border-b border-amber-500/20 bg-amber-500/10">
                <div className="w-5 h-5 rounded-md bg-amber-500/20 flex items-center justify-center shrink-0">
                  <GitBranch className="w-3 h-3 text-amber-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-amber-300 truncate leading-none">Check Intent</p>
                  <p className="text-[9px] text-amber-500/80 font-medium leading-none mt-0.5">Condition</p>
                </div>
              </div>
              <div className="px-3 py-1.5 bg-[#0b0f19]">
                <p className="text-[10px] text-slate-400 font-mono truncate">Intent == "support"</p>
              </div>
              <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-3 h-3 rounded-full bg-amber-500 border-2 border-[#0f172a] shadow-sm z-20" />
            </div>

            {/* Real Workbench Node 3: Action */}
            <div className="absolute top-[240px] left-[535px] w-[180px] h-[80px] bg-[#0f172a] border-2 border-violet-500/40 rounded-xl shadow-xl float-3 z-10 overflow-hidden text-left flex flex-col justify-between">
              <div className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-3 h-3 rounded-full bg-violet-500 border-2 border-[#0f172a] shadow-sm z-20" />
              <div className="flex items-center gap-2 px-3 py-2 border-b border-violet-500/20 bg-violet-500/10">
                <div className="w-5 h-5 rounded-md bg-violet-500/20 flex items-center justify-center shrink-0">
                  <Bot className="w-3 h-3 text-violet-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-violet-300 truncate leading-none">AI Response</p>
                  <p className="text-[9px] text-violet-500/80 font-medium leading-none mt-0.5">Action</p>
                </div>
              </div>
              <div className="px-3 py-1.5 bg-[#0b0f19]">
                <p className="text-[10px] text-slate-400 font-mono truncate">Model: Gemini 3.5</p>
              </div>
              <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-3 h-3 rounded-full bg-violet-500 border-2 border-[#0f172a] shadow-sm z-20" />
            </div>

            {/* Real Workbench Node 4: Adapter */}
            <div className="absolute top-[160px] left-[785px] w-[180px] h-[80px] bg-[#0f172a] border-2 border-blue-500/40 rounded-xl shadow-xl float-4 z-10 overflow-hidden text-left flex flex-col justify-between">
              <div className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-3 h-3 rounded-full bg-blue-500 border-2 border-[#0f172a] shadow-sm z-20" />
              <div className="flex items-center gap-2 px-3 py-2 border-b border-blue-500/20 bg-blue-500/10">
                <div className="w-5 h-5 rounded-md bg-blue-500/20 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-3 h-3 text-blue-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-blue-300 truncate leading-none">WhatsApp Outbound</p>
                  <p className="text-[9px] text-blue-500/80 font-medium leading-none mt-0.5">Adapter</p>
                </div>
              </div>
              <div className="px-3 py-1.5 bg-[#0b0f19]">
                <p className="text-[10px] text-slate-400 font-mono truncate">Send reply to sender</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Problem / Solution */}
      <section className="py-24 border-y border-white/5 bg-[#080808] relative z-10">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6 text-white">Stop wrestling with API docs.</h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              Writing boilerplate for webhooks, managing polling loops, and guessing what failed is a thing of the past. BotLab handles the hard parts natively.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <span className="text-slate-300">Spaghetti code handling multiple platform APIs simultaneously.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-slate-300">BotLab unifies all platforms behind a single visual canvas.</span>
              </li>
            </ul>
          </div>
          <div className="relative w-full overflow-hidden rounded-xl border border-white/10 bg-[#0d1117] p-6 shadow-2xl font-mono text-sm text-slate-300">
            <div className="flex gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-rose-500/50" />
              <div className="w-3 h-3 rounded-full bg-amber-500/50" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/50" />
            </div>
            <div className="text-slate-500 mb-2"># The old way</div>
            <div className="opacity-70 leading-loose overflow-x-auto min-w-[max-content]">
              <span className="text-accent-violet">client</span>.on(<span className="text-emerald-300">'message'</span>, <span className="text-rose-400">async</span> (msg) =&gt; {'{\n'}
              &nbsp;&nbsp;<span className="text-rose-400">if</span> (msg.platform === <span className="text-emerald-300">'whatsapp'</span>) {'{\n'}
              &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-rose-400">await</span> whatsappApi.send(...)<br/>
              &nbsp;&nbsp;{'}\n'}
              {'}'})
            </div>
            <div className="my-6 h-px w-full bg-white/5" />
            <div className="text-slate-500 mb-3"># The BotLab way</div>
            <div className="text-emerald-400 font-bold flex items-center gap-2 w-max">
              <Play className="w-4 h-4 shrink-0" /> Connect visually. Deploy instantly.
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">Powerful features, zero complexity</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">A complete toolchain designed specifically for modern developers and technical founders.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, idx) => (
            <div key={idx} className={`bg-[#0a0a0a] border border-white/5 p-8 rounded-2xl hover:border-white/10 transition-all group duration-300 ${f.glow}`}>
              <div className={`w-12 h-12 rounded-lg ${f.bg} border ${f.border} flex items-center justify-center mb-6`}>
                <f.icon className={`w-6 h-6 ${f.color}`} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-[#080808] border-y border-white/5 px-6 relative z-10">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">How it works</h2>
        </div>
        <div className="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { step: "01", title: "Design", desc: "Drag and drop message nodes, conditions, and APIs." },
            { step: "02", title: "Connect", desc: "Link your WhatsApp, Telegram, or Discord credentials." },
            { step: "03", title: "Test", desc: "Launch an ephemeral session and trace execution live." },
            { step: "04", title: "Deploy", desc: "Export to production or keep it running in the cloud." }
          ].map((item, i) => (
            <div key={i} className="text-center lg:text-left">
              <div className="text-4xl font-black text-white/5 mb-4">{item.step}</div>
              <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-slate-400 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Integrations */}
      <section className="py-16 px-6 relative z-10 border-b border-white/5">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          {platforms.map((p, i) => (
            <div key={i} className="flex items-center gap-2">
              <p.icon className="w-6 h-6" />
              <span className="font-semibold text-lg">{p.name}</span>
            </div>
          ))}
        </div>
      </section>



      {/* CTA Banner */}
      <section className="py-32 px-6 relative z-10">
        <div className="max-w-4xl mx-auto bg-gradient-to-b from-[#111] to-[#0a0a0a] border border-white/10 rounded-3xl p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent-violet/10 rounded-full blur-[80px]" />
          
          <h2 className="text-4xl font-bold text-white mb-6 relative z-10">
            Ready to automate?
          </h2>
          <p className="text-lg text-slate-400 mb-10 max-w-xl mx-auto relative z-10">
            Join developers who are building the next generation of conversational apps with BotLab.
          </p>
          
          <button onClick={() => navigate('/register')} className="relative z-10 bg-white text-black px-10 py-4 rounded-md font-bold hover:bg-slate-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.1)]">
            Create Your First Bot
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-6 text-center relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <div className="flex items-center gap-2 mb-6">
            <Bot className="w-5 h-5 text-accent-violet" />
            <span className="font-bold text-lg text-white">BotLab Studio</span>
          </div>
          <p className="text-sm text-slate-600">
            © {new Date().getFullYear()} BotLab. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
