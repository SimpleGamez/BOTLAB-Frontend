import { useState, useEffect } from 'react';
import { useWorkbenchStore } from '../../store/workbenchStore';
import { workbenchAPI } from '../../api/client';
import { Play, Square, Clock, Loader2 } from 'lucide-react';

export default function SessionControls({ workflowId }) {
  const { sessionId, status, startedAt, setSession, setStatus, resetWorkbench, cooldownRemainingMs, setCooldown } = useWorkbenchStore();
  const [loading, setLoading] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  // Cooldown timer
  useEffect(() => {
    let interval;
    if (cooldownRemainingMs > 0) {
      interval = setInterval(() => {
        setCooldown(Math.max(0, cooldownRemainingMs - 1000));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [cooldownRemainingMs, setCooldown]);

  // Session timer
  useEffect(() => {
    let interval;
    if (startedAt && (status === 'connected' || status === 'running' || status === 'connecting' || status === 'queued')) {
      interval = setInterval(() => {
        setElapsed(Math.floor((Date.now() - startedAt) / 1000));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [startedAt, status]);

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  const handleStart = async () => {
    setLoading(true);
    try {
      const { data } = await workbenchAPI.start(workflowId);
      setSession(data.sessionId, null, '');
    } catch (err) {
      setStatus('error', err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleStop = async () => {
    if (!sessionId) return;
    setLoading(true);
    try {
      await workbenchAPI.stop(sessionId);
      setStatus('stopped');
    } catch (err) {
      console.error('Stop error:', err);
    } finally {
      setLoading(false);
    }
  };

  const isActive = ['queued', 'connecting', 'connected', 'running'].includes(status);

  return (
    <div className="flex items-center gap-3">
      {/* Timer */}
      {isActive && (
        <div className="flex items-center gap-1.5 text-app-muted">
          <Clock className="w-3.5 h-3.5" />
          <span className="text-xs font-mono">{formatTime(elapsed)}</span>
        </div>
      )}

      {/* Start/Stop */}
      {isActive ? (
        <button
          onClick={handleStop}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 transition-all text-xs font-semibold disabled:opacity-50"
        >
          {loading ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Square className="w-3.5 h-3.5" />
          )}
          Stop Session
        </button>
      ) : cooldownRemainingMs > 0 ? (
        <button
          disabled
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-500/10 border border-slate-500/30 text-app-muted cursor-not-allowed transition-all text-xs font-semibold"
        >
          <Clock className="w-3.5 h-3.5" />
          Start Session ({formatTime(Math.ceil(cooldownRemainingMs / 1000))})
        </button>
      ) : (
        <button
          onClick={handleStart}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-status-live/10 border border-status-live/30 text-status-live hover:bg-status-live/20 transition-all text-xs font-semibold disabled:opacity-50"
        >
          {loading ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Play className="w-3.5 h-3.5" />
          )}
          Start Session
        </button>
      )}
    </div>
  );
}
