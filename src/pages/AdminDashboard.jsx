import React, { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { adminAPI } from "../api/client";
import { useAuthStore } from "../store/authStore";
import { Users, Activity, Server, Trash2, StopCircle, Clock, ArrowLeft, ShieldAlert, Search, Database, ChevronLeft, ChevronRight, Settings as SettingsIcon, Save, Cpu, HardDrive, MemoryStick, Zap } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar, Cell, RadialBarChart, RadialBar, Legend, PolarAngleAxis } from "recharts";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => { if (user && !user.isAdmin) navigate("/"); }, [user, navigate]);

  const { data: stats, isLoading: statsLoading } = useQuery({ queryKey: ["admin-stats"], queryFn: () => adminAPI.stats().then((r) => r.data), refetchInterval: activeTab === "overview" ? 10000 : false });
  const { data: usersData, isLoading: usersLoading } = useQuery({ queryKey: ["admin-users"], queryFn: () => adminAPI.users().then((r) => r.data), enabled: activeTab === "users" });
  const { data: sessionsData, isLoading: sessionsLoading } = useQuery({ queryKey: ["admin-sessions"], queryFn: () => adminAPI.sessions().then((r) => r.data), enabled: activeTab === "sessions", refetchInterval: activeTab === "sessions" ? 5000 : false });

  const deleteUserMutation = useMutation({
    mutationFn: (id) => adminAPI.deleteUser(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
      queryClient.invalidateQueries({ queryKey: ["admin-stats"] });
    },
    onError: (err) => {
      alert("Failed to delete user: " + (err.response?.data?.error || err.message));
    }
  });

  const stopSessionMutation = useMutation({
    mutationFn: (id) => adminAPI.stopSession(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-sessions"] });
      queryClient.invalidateQueries({ queryKey: ["admin-stats"] });
    },
    onError: (err) => {
      alert("Failed to stop session: " + (err.response?.data?.error || err.message));
    }
  });

  if (!user?.isAdmin) return null;

  const tabs = [
    { id: "overview", icon: Activity, label: "Overview" },
    { id: "users", icon: Users, label: "Users" },
    { id: "sessions", icon: Server, label: "Sessions" },
    { id: "database", icon: Database, label: "Database" },
    { id: "settings", icon: SettingsIcon, label: "Settings" },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-slate-300 font-sans selection:bg-accent-violet/30 flex flex-col relative overflow-x-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />

      {/* Header */}
      <header className="h-14 border-b border-white/5 bg-[#0a0a0a]/80 backdrop-blur flex items-center px-6 shrink-0 z-10">
        <button onClick={() => navigate("/")} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all mr-4">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center">
            <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
          </div>
          <h1 className="text-base font-bold text-white tracking-tight">
            Admin Console
          </h1>
          <span className="text-xs text-rose-400 font-medium px-2 py-0.5 bg-rose-500/10 border border-rose-500/20 rounded-lg">Restricted</span>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden z-10">
        {/* Sidebar */}
        <div className="w-56 border-r border-white/5 bg-[#0a0a0a] p-3 flex flex-col gap-1">
          {tabs.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === id ? "bg-white/10 text-white border border-white/10 shadow-sm" : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Icon className={`w-4 h-4 ${activeTab === id ? "text-rose-400" : "text-slate-500"}`} />
              {label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-8">
          {activeTab === "overview" && <OverviewTab stats={stats} loading={statsLoading} />}
          {activeTab === "users" && (
            <UsersTab users={usersData?.users || []} loading={usersLoading} onDelete={(id) => { if (confirm("Delete this user and all their data?")) deleteUserMutation.mutate(id); }} isDeleting={deleteUserMutation.isPending} />
          )}
          {activeTab === "sessions" && (
            <SessionsTab sessions={sessionsData?.sessions || []} loading={sessionsLoading} onStop={(id) => { if (confirm("Force stop this session?")) stopSessionMutation.mutate(id); }} isStopping={stopSessionMutation.isPending} />
          )}
          {activeTab === "database" && <DatabaseTab />}
          {activeTab === "settings" && <SettingsTab />}
        </div>
      </div>
    </div>
  );
}

function OverviewTab({ stats, loading }) {
  if (loading || !stats) return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {[1, 2, 3, 4].map((i) => <div key={i} className="h-32 bg-app-card/50 rounded-2xl animate-pulse" />)}
    </div>
  );

  const cards = [
    { label: "Total Users", value: stats.totalUsers, icon: Users, color: "blue" },
    { label: "Active Sessions", value: stats.activeSessions, icon: Activity, color: "green" },
    { label: "Total Workflows", value: stats.totalWorkflows, icon: Server, color: "violet" },
    { label: "Executions", value: stats.totalExecutions, icon: Clock, color: "orange" },
  ];

  const colorMap = {
    blue: "bg-blue-500/10 border-blue-500/15 text-blue-400",
    green: "bg-emerald-500/10 border-emerald-500/15 text-emerald-400",
    violet: "bg-accent-primary/10 border-accent-primary/15 text-accent-primary-light",
    orange: "bg-orange-500/10 border-orange-500/15 text-orange-400",
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-xl font-bold text-white tracking-tight">Server Overview</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-5 hover:border-white/10 transition-all shadow-xl group">
            <div className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-4 ${colorMap[color]}`}>
              <Icon className="w-5 h-5" />
            </div>
            <p className="text-3xl font-bold text-white tabular-nums tracking-tight">{value ?? 0}</p>
            <p className="text-xs text-slate-400 mt-1 font-medium">{label}</p>
          </div>
        ))}
      </div>

      {stats.chartData && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
          <div className="col-span-1 lg:col-span-2 bg-[#0a0a0a] border border-white/5 rounded-2xl p-5 hover:border-white/10 transition-all shadow-xl">
            <h3 className="text-sm font-semibold text-white mb-6">Session Activity (Last 7 Days)</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={stats.chartData.sessionActivity}>
                  <defs>
                    <linearGradient id="colorSessions" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: '#0a0a0a', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)' }}
                    itemStyle={{ color: '#38bdf8' }}
                  />
                  <Area type="monotone" dataKey="sessions" stroke="#38bdf8" strokeWidth={2} fillOpacity={1} fill="url(#colorSessions)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <div className="col-span-1 bg-[#0a0a0a] border border-white/5 rounded-2xl p-5 hover:border-white/10 transition-all shadow-xl">
            <h3 className="text-sm font-semibold text-white mb-6">Workflows by Platform</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.chartData.workflowsByPlatform}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: '#0a0a0a', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)' }}
                    cursor={{fill: 'rgba(255,255,255,0.05)'}}
                  />
                  <Bar dataKey="value" fill="#8b5cf6" radius={[4, 4, 0, 0]}>
                    {stats.chartData.workflowsByPlatform.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={['#8b5cf6', '#10b981', '#f59e0b', '#3b82f6', '#ec4899'][index % 5]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {stats.serverLoad && (() => {
        const formatBytes = (bytes) => {
          if (bytes === 0) return '0 B';
          const k = 1024;
          const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
          const i = Math.floor(Math.log(bytes) / Math.log(k));
          return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
        };
        const formatUptime = (seconds) => {
          const d = Math.floor(seconds / 86400);
          const h = Math.floor((seconds % 86400) / 3600);
          const m = Math.floor((seconds % 3600) / 60);
          if (d > 0) return `${d}d ${h}h ${m}m`;
          if (h > 0) return `${h}h ${m}m`;
          return `${m}m`;
        };
        const sl = stats.serverLoad;
        const metrics = [
          {
            label: 'CPU Load',
            icon: Cpu,
            percent: sl.cpu,
            detail: `${sl.cpuCores || '?'} cores`,
            color: sl.cpu > 80 ? '#ef4444' : sl.cpu > 50 ? '#f59e0b' : '#10b981',
            bgColor: sl.cpu > 80 ? 'rgba(239,68,68,0.1)' : sl.cpu > 50 ? 'rgba(245,158,11,0.1)' : 'rgba(16,185,129,0.1)',
          },
          {
            label: 'RAM Usage',
            icon: MemoryStick,
            percent: sl.ram,
            detail: `${formatBytes(sl.ramUsed)} / ${formatBytes(sl.ramTotal)}`,
            color: sl.ram > 85 ? '#ef4444' : sl.ram > 60 ? '#f59e0b' : '#3b82f6',
            bgColor: sl.ram > 85 ? 'rgba(239,68,68,0.1)' : sl.ram > 60 ? 'rgba(245,158,11,0.1)' : 'rgba(59,130,246,0.1)',
          },
          {
            label: 'Disk Storage',
            icon: HardDrive,
            percent: sl.storage,
            detail: `${formatBytes(sl.storageUsed)} / ${formatBytes(sl.storageTotal)}`,
            color: sl.storage > 85 ? '#ef4444' : sl.storage > 60 ? '#f59e0b' : '#8b5cf6',
            bgColor: sl.storage > 85 ? 'rgba(239,68,68,0.1)' : sl.storage > 60 ? 'rgba(245,158,11,0.1)' : 'rgba(139,92,246,0.1)',
          },
          {
            label: 'Uptime',
            icon: Zap,
            percent: null,
            detail: formatUptime(sl.uptime || 0),
            extra: sl.nodeVersion || '',
            color: '#10b981',
            bgColor: 'rgba(16,185,129,0.1)',
          },
        ];
        return (
          <div className="mt-8">
            <h3 className="text-sm font-semibold text-white mb-4">Server Resources</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {metrics.map((m) => (
                <div key={m.label} className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-5 hover:border-white/10 transition-all shadow-xl">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl border flex items-center justify-center" style={{ backgroundColor: m.bgColor, borderColor: m.color + '30' }}>
                        <m.icon className="w-4 h-4" style={{ color: m.color }} />
                      </div>
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">{m.label}</span>
                    </div>
                    {m.percent !== null && (
                      <span className="text-lg font-extrabold tabular-nums" style={{ color: m.color }}>{m.percent}%</span>
                    )}
                  </div>
                  {m.percent !== null && (
                    <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden mb-3">
                      <div className="h-full rounded-full transition-all duration-700" style={{ width: `${m.percent}%`, backgroundColor: m.color }} />
                    </div>
                  )}
                  <p className="text-sm font-semibold text-white">{m.detail}</p>
                  {m.extra && <p className="text-[10px] text-slate-500 mt-1 font-mono">{m.extra}</p>}
                </div>
              ))}
            </div>
          </div>
        );
      })()}
    </div>
  );
}

function UsersTab({ users, loading, onDelete, isDeleting }) {
  const [search, setSearch] = useState("");
  const [confirmingId, setConfirmingId] = useState(null);
  if (loading) return <div className="text-sm text-slate-500 font-medium">Loading users...</div>;
  const filtered = users.filter((u) => u.email.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight">Registered Users</h2>
          <p className="text-xs text-slate-400 mt-0.5 font-medium">{users.length} total accounts</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
          <input type="text" placeholder="Search email..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 pr-4 py-2 bg-[#0d1117] border border-white/10 rounded-xl text-sm focus:outline-none focus:border-rose-500 text-white w-56 placeholder:text-slate-600 transition-all" />
        </div>
      </div>

      <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-white/10 bg-[#0d1117]">
              {["Email", "Joined", "Role", "Workflows", "Sessions", "Action"].map((h) => (
                <th key={h} className="px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((u) => (
              <tr key={u.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                <td className="px-4 py-3 text-sm text-white font-medium">{u.email}</td>
                <td className="px-4 py-3 text-xs text-slate-400">{new Date(u.createdAt).toLocaleDateString()}</td>
                <td className="px-4 py-3">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${u.isAdmin ? "bg-rose-500/10 text-rose-400 border border-rose-500/20" : "bg-white/5 text-slate-400 border border-white/10"}`}>
                    {u.isAdmin ? "Admin" : "User"}
                  </span>
                </td>
                <td className="px-4 py-3 text-center text-sm text-slate-300 tabular-nums">{u._count.workflows}</td>
                <td className="px-4 py-3 text-center text-sm text-slate-300 tabular-nums">{u._count.sessions}</td>
                <td className="px-4 py-3 text-right">
                  {u.isAdmin ? (
                    <span className="text-xs text-slate-600 italic font-mono">Protected</span>
                  ) : confirmingId === u.id ? (
                    <div className="inline-flex items-center gap-1.5 animate-fade-in">
                      <button
                        onClick={() => {
                          onDelete(u.id);
                          setConfirmingId(null);
                        }}
                        disabled={isDeleting}
                        className="px-2.5 py-1 text-xs font-bold bg-rose-500 hover:bg-rose-600 text-white rounded-lg transition-all shadow-sm"
                      >
                        {isDeleting ? "Deleting..." : "Delete?"}
                      </button>
                      <button
                        onClick={() => setConfirmingId(null)}
                        disabled={isDeleting}
                        className="px-2 py-1 text-xs text-slate-400 hover:text-white bg-white/5 rounded-lg transition-all"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setConfirmingId(u.id)}
                      disabled={isDeleting}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-all"
                      title="Delete user"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan="6" className="px-4 py-10 text-center text-sm text-slate-500">No users found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SessionsTab({ sessions, loading, onStop, isStopping }) {
  if (loading) return <div className="text-sm text-slate-500 font-medium">Loading sessions...</div>;
  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center gap-3">
        <h2 className="text-xl font-bold text-white tracking-tight">Active Sessions</h2>
        <span className={`text-xs font-bold px-2.5 py-1 rounded-full border font-mono ${sessions.length > 0 ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-white/5 text-slate-500 border-white/10"}`}>
          {sessions.length} live
        </span>
      </div>

      <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-white/10 bg-[#0d1117]">
              {["Workflow", "User", "Platform", "Started", ""].map((h) => (
                <th key={h} className="px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sessions.map((s) => (
              <tr key={s.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                <td className="px-4 py-3 text-sm text-white font-medium">{s.workflow?.name || "Unknown"}</td>
                <td className="px-4 py-3 text-xs text-slate-400">{s.user?.email || "Unknown"}</td>
                <td className="px-4 py-3">
                  <span className="text-xs px-2 py-0.5 rounded-md bg-accent-violet/10 text-accent-violet-light border border-accent-violet/20 capitalize font-medium">
                    {s.workflow?.platform || s.platform}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-slate-400">{new Date(s.startedAt).toLocaleTimeString()}</td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => onStop(s.id)} disabled={isStopping} className="flex items-center gap-1.5 text-xs text-rose-400 hover:text-rose-300 ml-auto disabled:opacity-50 transition-colors font-medium px-2.5 py-1.5 hover:bg-rose-500/10 rounded-lg">
                    <StopCircle className="w-3.5 h-3.5" /> Kill
                  </button>
                </td>
              </tr>
            ))}
            {sessions.length === 0 && (
              <tr><td colSpan="5" className="px-4 py-10 text-center text-sm text-slate-500">No active sessions on this server.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function DatabaseTab() {
  const [selectedTable, setSelectedTable] = useState(null);
  const [page, setPage] = useState(1);
  const limit = 20;

  const { data: tablesData, isLoading: tablesLoading } = useQuery({
    queryKey: ["admin-database-tables"],
    queryFn: () => adminAPI.databaseTables().then((r) => r.data),
  });

  const { data: tableData, isLoading: tableLoading, isFetching } = useQuery({
    queryKey: ["admin-database-data", selectedTable, page],
    queryFn: () => adminAPI.databaseTableData(selectedTable, page, limit).then((r) => r.data),
    enabled: !!selectedTable,
    keepPreviousData: true,
  });

  if (!selectedTable) {
    if (tablesLoading) return <div className="text-sm text-slate-500 font-medium">Loading tables...</div>;
    return (
      <div className="space-y-5 animate-fade-in">
        <h2 className="text-xl font-bold text-white tracking-tight">Database Tables</h2>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {tablesData?.tables?.map((t) => (
            <button
              key={t.name}
              onClick={() => { setSelectedTable(t.name); setPage(1); }}
              className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-5 hover:border-white/20 hover:bg-[#0d1117] text-left transition-all group shadow-xl"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg bg-accent-violet/10 flex items-center justify-center text-accent-violet-light border border-accent-violet/20">
                  <Database className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-white tracking-tight">{t.name}</h3>
              </div>
              <p className="text-xs text-slate-500 font-mono">{t.count} records</p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const columns = tableData?.data?.length > 0 ? Object.keys(tableData.data[0]) : [];
  const totalPages = tableData ? Math.ceil(tableData.total / limit) : 0;

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] animate-fade-in">
      <div className="flex items-center justify-between mb-5 shrink-0">
        <div className="flex items-center gap-3">
          <button onClick={() => setSelectedTable(null)} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2 tracking-tight">
              <Database className="w-5 h-5 text-accent-violet" /> {selectedTable}
            </h2>
            <p className="text-xs text-slate-500">{tableData?.total || 0} total records</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button disabled={page === 1 || isFetching} onClick={() => setPage(p => p - 1)} className="p-1.5 rounded-lg border border-white/10 bg-[#0d1117] text-slate-400 hover:text-white disabled:opacity-50 transition-colors">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-medium text-slate-400 font-mono">
            Page {page} of {totalPages || 1}
          </span>
          <button disabled={page >= totalPages || isFetching} onClick={() => setPage(p => p + 1)} className="p-1.5 rounded-lg border border-white/10 bg-[#0d1117] text-slate-400 hover:text-white disabled:opacity-50 transition-colors">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl overflow-hidden flex-1 flex flex-col shadow-2xl">
        {tableLoading && !tableData ? (
          <div className="flex items-center justify-center flex-1">
            <span className="text-sm text-slate-500">Loading data...</span>
          </div>
        ) : (
          <div className="overflow-auto flex-1">
            <table className="w-full text-left whitespace-nowrap">
              <thead>
                <tr className="border-b border-white/10 bg-[#0d1117] sticky top-0 z-10 shadow-sm">
                  {columns.map((h) => (
                    <th key={h} className="px-4 py-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tableData?.data?.map((row, i) => (
                  <tr key={row.id || i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    {columns.map((col) => {
                      let val = row[col];
                      if (typeof val === "boolean") val = val ? "true" : "false";
                      if (val === null) val = "null";
                      if (typeof val === "object") val = JSON.stringify(val);
                      return (
                        <td key={col} className="px-4 py-2.5 text-[13px] text-slate-300 max-w-[300px] truncate font-mono" title={String(val)}>
                          {String(val)}
                        </td>
                      );
                    })}
                  </tr>
                ))}
                {tableData?.data?.length === 0 && (
                  <tr>
                    <td colSpan={columns.length || 1} className="px-4 py-10 text-center text-sm text-slate-500">
                      Table is empty.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function SettingsTab() {
  const queryClient = useQueryClient();
  const { data: settings, isLoading } = useQuery({
    queryKey: ["admin-settings"],
    queryFn: () => adminAPI.settings().then(r => r.data)
  });

  const [formData, setFormData] = useState({
    queueSize: 20,
    sessionCooldown: 120
  });

  useEffect(() => {
    if (settings) {
      setFormData(settings);
    }
  }, [settings]);

  const updateSettingsMutation = useMutation({
    mutationFn: (data) => adminAPI.updateSettings(data),
    onSuccess: (data) => {
      queryClient.setQueryData(["admin-settings"], data.data);
      alert("Settings updated successfully!");
    },
    onError: (err) => {
      alert("Failed to update settings: " + err.message);
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    updateSettingsMutation.mutate({
      queueSize: Number(formData.queueSize),
      sessionCooldown: Number(formData.sessionCooldown)
    });
  };

  if (isLoading) return <div className="text-sm text-slate-500 font-medium">Loading settings...</div>;

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div className="flex items-center gap-3">
        <h2 className="text-xl font-bold text-white tracking-tight">Server Settings</h2>
      </div>

      <form onSubmit={handleSubmit} className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-6 space-y-6 shadow-2xl">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1 uppercase tracking-widest">Queue Size (Max Concurrent Sessions)</label>
            <p className="text-xs text-slate-500 mb-3">The maximum number of active workbench testing sessions allowed simultaneously.</p>
            <input 
              type="number" 
              min="1" 
              max="1000"
              value={formData.queueSize}
              onChange={(e) => setFormData(f => ({ ...f, queueSize: e.target.value }))}
              className="w-full bg-[#0d1117] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-rose-500 transition-all font-mono text-sm"
            />
          </div>

          <div className="pt-4 border-t border-white/5">
            <label className="block text-xs font-bold text-slate-400 mb-1 uppercase tracking-widest">Session Cooldown (Seconds)</label>
            <p className="text-xs text-slate-500 mb-3">The time users must wait before starting a new test session after their previous one ends.</p>
            <input 
              type="number" 
              min="0" 
              value={formData.sessionCooldown}
              onChange={(e) => setFormData(f => ({ ...f, sessionCooldown: e.target.value }))}
              className="w-full bg-[#0d1117] border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-rose-500 transition-all font-mono text-sm"
            />
          </div>
        </div>

        <div className="pt-6 flex justify-end">
          <button 
            type="submit" 
            disabled={updateSettingsMutation.isPending}
            className="flex items-center gap-2 bg-white text-black hover:bg-slate-200 px-5 py-2.5 rounded-xl font-bold transition-all disabled:opacity-50 text-xs shadow-[0_0_15px_rgba(255,255,255,0.1)]"
          >
            <Save className="w-4 h-4" /> 
            {updateSettingsMutation.isPending ? "Saving..." : "Save Settings"}
          </button>
        </div>
      </form>
    </div>
  );
}
