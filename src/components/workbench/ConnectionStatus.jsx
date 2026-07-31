import { Wifi, WifiOff, Loader2, AlertCircle, Clock } from 'lucide-react';

const statusConfig = {
  disconnected: { icon: WifiOff, label: 'Disconnected', color: 'text-app-muted', bg: 'bg-slate-500/10', dot: 'bg-slate-500' },
  queued: { icon: Clock, label: 'Queued', color: 'text-amber-500', bg: 'bg-amber-500/10', dot: 'bg-amber-500', pulse: true },
  connecting: { icon: Loader2, label: 'Connecting', color: 'text-status-connecting', bg: 'bg-status-connecting/10', dot: 'bg-status-connecting', animate: true, pulse: true },
  connected: { icon: Wifi, label: 'Live', color: 'text-status-live', bg: 'bg-status-live/10', dot: 'bg-status-live', pulse: true },
  running: { icon: Wifi, label: 'Running', color: 'text-status-live', bg: 'bg-status-live/10', dot: 'bg-status-live', pulse: true },
  stopped: { icon: WifiOff, label: 'Stopped', color: 'text-app-muted', bg: 'bg-slate-500/10', dot: 'bg-slate-500' },
  error: { icon: AlertCircle, label: 'Error', color: 'text-status-error', bg: 'bg-status-error/10', dot: 'bg-status-error' },
};

export default function ConnectionStatus({ status }) {
  const config = statusConfig[status] || statusConfig.disconnected;
  const Icon = config.icon;

  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${config.bg} border border-current/10`}>
      {/* Dot */}
      <span className="relative flex h-2.5 w-2.5">
        {config.pulse && (
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${config.dot} opacity-40`} />
        )}
        <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${config.dot}`} />
      </span>

      {/* Icon */}
      <Icon className={`w-3.5 h-3.5 ${config.color} ${config.animate ? 'animate-spin' : ''}`} />

      {/* Label */}
      <span className={`text-xs font-semibold ${config.color}`}>{config.label}</span>
    </div>
  );
}
