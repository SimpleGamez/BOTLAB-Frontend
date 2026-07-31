import { useRef, useEffect } from 'react';
import { useWorkbenchStore } from '../../store/workbenchStore';
import { MessageSquare, Bot, Trash2 } from 'lucide-react';

const platformIcons = {
  discord: '🎮',
  whatsapp: '💬',
  telegram: '✈️',
};

const eventTypeBadges = {
  message: { label: 'MSG', bg: 'bg-blue-500/20', text: 'text-blue-400' },
  command: { label: 'CMD', bg: 'bg-purple-500/20', text: 'text-purple-400' },
  reaction: { label: 'RXN', bg: 'bg-amber-500/20', text: 'text-amber-400' },
  interaction: { label: 'INT', bg: 'bg-cyan-500/20', text: 'text-cyan-400' },
};

export default function LiveChatFeed() {
  const messages = useWorkbenchStore((s) => s.messages);
  const platform = useWorkbenchStore((s) => s.platform);
  const clearMessages = useWorkbenchStore((s) => s.clearMessages);
  const feedRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-app-border">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-accent-secondary" />
          <h3 className="text-sm font-semibold text-app-text">Live Feed</h3>
          <span className="text-[10px] bg-app-card px-2 py-0.5 rounded-full text-app-muted font-mono">
            {messages.length}
          </span>
        </div>
        {messages.length > 0 && (
          <button
            onClick={clearMessages}
            className="flex items-center gap-1.5 text-[11px] text-app-muted hover:text-red-400 transition-colors"
          >
            <Trash2 className="w-3 h-3" />
            Clear
          </button>
        )}
      </div>

      {/* Messages */}
      <div ref={feedRef} className="flex-1 overflow-y-auto p-3 space-y-2">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center py-12">
            <div className="w-12 h-12 rounded-full bg-app-card border border-app-border flex items-center justify-center mb-3">
              <MessageSquare className="w-5 h-5 text-app-muted" />
            </div>
            <p className="text-sm text-app-muted">No events yet</p>
            <p className="text-xs text-app-muted mt-1">
              Events will appear here when a session is live
            </p>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`rounded-xl border px-3.5 py-2.5 animate-slide-in ${
                msg.role === 'bot'
                  ? 'bg-accent-primary/5 border-accent-primary/20 ml-4'
                  : 'bg-app-card border-app-border'
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <div className="flex items-center gap-2">
                  {msg.role === 'bot' ? (
                    <Bot className="w-3.5 h-3.5 text-accent-primary-light" />
                  ) : (
                    <span className="text-sm">{platformIcons[platform] || '💬'}</span>
                  )}
                  <span className="text-[11px] font-semibold text-app-text">
                    {msg.role === 'bot' ? 'Bot' : msg.username || 'User'}
                  </span>
                  {msg.type && eventTypeBadges[msg.type] && (
                    <span
                      className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                        eventTypeBadges[msg.type].bg
                      } ${eventTypeBadges[msg.type].text}`}
                    >
                      {eventTypeBadges[msg.type].label}
                    </span>
                  )}
                </div>
                <span className="text-[9px] text-app-muted font-mono shrink-0">
                  {msg.timestamp ? new Date(msg.timestamp).toLocaleTimeString() : ''}
                </span>
              </div>
              <p className="text-xs text-app-text leading-relaxed whitespace-pre-wrap break-words">
                {msg.content}
              </p>
              {msg.channelId && (
                <p className="text-[9px] text-app-muted mt-1 font-mono">
                  #{msg.channelId}
                </p>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
