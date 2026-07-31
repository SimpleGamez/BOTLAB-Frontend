import React, { useState, useMemo } from 'react';
import {
  BookOpen,
  MessageSquare,
  Terminal,
  Search,
  SmilePlus,
  Clock,
  GitBranch,
  Shield,
  Users,
  Timer,
  Send,
  LayoutList,
  Pause,
  Variable,
  StopCircle,
  Globe,
  Sparkles,
  Brain,
  Zap,
} from 'lucide-react';

const docs = {
  gettingStarted: {
    title: 'Getting Started',
    icon: Zap,
    description: 'A full guide on how to build, test, and deploy your first bot.',
    customContent: () => (
      <div className="space-y-12 text-app-text leading-relaxed animate-fade-in">
        <section className="card-premium p-10 rounded-3xl relative overflow-hidden group border border-white/5 shadow-inner">
          <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="absolute -top-32 -right-32 w-64 h-64 bg-accent-primary/20 rounded-full blur-[100px] pointer-events-none" />
          <h3 className="text-3xl font-black text-white mb-4 flex items-center gap-4 tracking-tight">
            <span className="w-10 h-10 rounded-2xl bg-accent-primary/20 flex items-center justify-center text-accent-primary-light border border-accent-primary/20 shadow-glow-violet">1</span>
            The Canvas
          </h3>
          <p className="text-lg text-slate-400 font-light relative z-10">
            The canvas is where you visually construct your bot's logic. Drag nodes from the left palette onto the workspace, and connect their handles to form an execution flow. Every workflow must begin with at least one <strong className="text-white font-bold">Trigger</strong> node.
          </p>
        </section>
        
        <section className="card-premium p-10 rounded-3xl relative overflow-hidden group border border-white/5 shadow-inner">
          <div className="absolute inset-0 bg-gradient-to-br from-accent-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <h3 className="text-2xl font-bold text-app-text mb-4 flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-accent-secondary/20 flex items-center justify-center text-accent-secondary">2</span>
            Variables & Interpolation
          </h3>
          <p className="text-lg text-app-muted mb-6">
            You can dynamically insert user data, API responses, or stored variables into your text fields using double curly braces: <code className="text-accent-secondary bg-accent-secondary/10 px-2 py-1 rounded-md font-mono text-sm shadow-inner shadow-accent-secondary/20">{`{{variable_name}}`}</code>.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { code: '{{event.content}}', desc: 'The text the user sent.' },
              { code: '{{event.username}}', desc: 'The name of the user who triggered the event.' },
              { code: '{{event.userId}}', desc: 'The unique ID of the user.' },
              { code: '{{lastResponse}}', desc: 'The output of the immediately preceding node.' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 bg-app-bg/50 p-4 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                <code className="font-mono text-sm text-accent-primary-light bg-accent-primary/10 px-2 py-1 rounded">{item.code}</code>
                <span className="text-sm">{item.desc}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="card-premium p-10 rounded-3xl relative overflow-hidden group border border-white/5 shadow-inner">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="absolute -top-32 -right-32 w-64 h-64 bg-emerald-500/20 rounded-full blur-[100px] pointer-events-none" />
          <h3 className="text-3xl font-black text-white mb-4 flex items-center gap-4 tracking-tight">
            <span className="w-10 h-10 rounded-2xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 border border-emerald-500/20 shadow-glow-green">3</span>
            Testing & Deployment
          </h3>
          <p className="text-lg text-slate-400 font-light relative z-10">
            Use the <strong className="text-white font-bold">Workbench</strong> on the right panel to simulate your bot live. You can talk to it in real-time, view variable states, and see detailed node-by-node trace logs. Once satisfied, click <strong className="text-white font-bold">Export Code</strong> in the top right to generate a standalone, production-ready Node.js file containing your entire workflow logic.
          </p>
        </section>
      </div>
    )
  },
  exampleBots: {
    title: 'Example Bots',
    icon: BookOpen,
    description: 'Learn by example with these common bot patterns.',
    customContent: () => (
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 animate-fade-in">
        <div className="card-premium rounded-3xl p-10 relative overflow-hidden group border border-white/5 shadow-inner">
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
            <Brain className="w-24 h-24 text-accent-secondary" />
          </div>
          <h3 className="text-2xl font-bold text-app-text mb-3">🤖 AI Support Bot</h3>
          <p className="text-app-muted mb-6 text-lg">A powerful flow that replies to all messages using AI.</p>
          <div className="space-y-4">
            {[
              <>Drag a <strong className="text-app-text">Message Received</strong> trigger node onto the canvas.</>,
              <>Connect it to an <strong className="text-app-text">OpenAI</strong> or <strong className="text-app-text">Gemini AI</strong> integration node.</>,
              <>Set prompt: <code className="text-accent-secondary bg-accent-secondary/10 px-2 py-1 rounded font-mono text-sm border border-accent-secondary/20">Answer the user: {`{{event.content}}`}</code>.</>,
              <>Connect the AI node to a <strong className="text-app-text">Send Message</strong> action node.</>,
              <>Set text to <code className="text-accent-primary-light bg-accent-primary/10 px-2 py-1 rounded font-mono text-sm border border-accent-primary/20">{`{{lastResponse}}`}</code> to send AI output.</>,
            ].map((step, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold mt-0.5">{i + 1}</span>
                <span className="text-app-text">{step}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card-premium rounded-3xl p-10 relative overflow-hidden group border border-white/5 shadow-inner">
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
            <Shield className="w-24 h-24 text-red-500" />
          </div>
          <h3 className="text-2xl font-bold text-app-text mb-3">🛡️ Auto-Moderator</h3>
          <p className="text-app-muted mb-6 text-lg">Automatically warns users or flags specific keywords.</p>
          <div className="space-y-4">
            {[
              <>Drag a <strong className="text-app-text">Keyword Match</strong> trigger. Set keywords to bad words (e.g., <code>spam, scam</code>).</>,
              <>Connect to <strong className="text-app-text">If / Else</strong>. Set Field to <code className="text-accent-secondary bg-accent-secondary/10 px-2 py-1 rounded font-mono text-sm border border-accent-secondary/20">{`{{event.isGroup}}`}</code> Equals <code>true</code>.</>,
              <>Connect True handle to <strong className="text-app-text">Send Message</strong> saying <code>Warning: {`{{event.username}}`}</code>.</>,
              <>Connect False handle to <strong className="text-app-text">End Flow</strong> node to ignore DMs.</>,
            ].map((step, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold mt-0.5">{i + 1}</span>
                <span className="text-app-text">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  },
  triggers: {
    title: 'Triggers',
    icon: Zap,
    description: 'Nodes that start your workflow automatically based on platform events.',
    nodes: [
      {
        id: 'MessageReceived', name: 'Message Received', icon: MessageSquare, color: 'text-node-trigger-light', bg: 'bg-node-trigger/10', border: 'border-node-trigger-light/20',
        desc: 'Triggers the workflow whenever any user sends a normal chat message.',
        config: [{ name: 'Channel ID', optional: true, desc: 'Listen to messages in this specific channel ID. Leave blank for all.' }],
        outputs: ['{{event.content}}', '{{event.userId}}', '{{event.username}}', '{{event.channelId}}'],
        example: 'Use this as the starting point for AI chatbots that reply to every message.'
      },
      {
        id: 'CommandTrigger', name: 'Command Trigger', icon: Terminal, color: 'text-node-trigger-light', bg: 'bg-node-trigger/10', border: 'border-node-trigger-light/20',
        desc: 'Triggers the workflow when a user types a specific slash command (e.g. /help).',
        config: [{ name: 'Command', optional: false, desc: 'The command word to listen for (without the slash, e.g. "ping").' }],
        outputs: ['{{event.userId}}', '{{event.username}}', '{{event.channelId}}'],
        example: 'Type "help" in the config, and it will trigger when users type /help in Discord or Telegram.'
      },
      {
        id: 'KeywordMatch', name: 'Keyword Match', icon: Search, color: 'text-node-trigger-light', bg: 'bg-node-trigger/10', border: 'border-node-trigger-light/20',
        desc: 'Triggers the workflow when specific keywords are mentioned in a message.',
        config: [
          { name: 'Keywords', optional: false, desc: 'Comma separated list of words to look for.' },
          { name: 'Match Type', optional: false, desc: '"Match Any" or "Match All".' }
        ],
        outputs: ['{{event.content}}', '{{event.userId}}', '{{event.username}}'],
        example: 'Trigger an automatic support workflow if a user says "help, support, error, bug".'
      },
      {
        id: 'ReactionAdded', name: 'Reaction Added', icon: SmilePlus, color: 'text-node-trigger-light', bg: 'bg-node-trigger/10', border: 'border-node-trigger-light/20',
        desc: 'Triggers the workflow when a user adds an emoji reaction to a message.',
        config: [{ name: 'Emoji', optional: true, desc: 'Specific emoji (e.g. 👍). Leave blank for any.' }],
        outputs: ['{{event.content}} (emoji)', '{{event.userId}}', '{{event.username}}'],
        example: 'Automatically assign a role when a user reacts with ✅.'
      },
      {
        id: 'ScheduleTrigger', name: 'Schedule Trigger', icon: Clock, color: 'text-node-trigger-light', bg: 'bg-node-trigger/10', border: 'border-node-trigger-light/20',
        desc: 'Triggers the workflow automatically on a recurring schedule using a cron expression.',
        config: [{ name: 'Cron Expression', optional: false, desc: 'A standard 5-part cron expression. E.g. "0 9 * * *" for 9 AM every day.' }],
        outputs: ['(None)'],
        example: 'Send a daily morning reminder at 9 AM.'
      }
    ]
  },
  conditions: {
    title: 'Conditions',
    icon: GitBranch,
    description: 'Nodes that split the workflow into True/False branches based on logic.',
    nodes: [
      {
        id: 'IfElse', name: 'If / Else', icon: GitBranch, color: 'text-node-condition-light', bg: 'bg-node-condition/10', border: 'border-node-condition-light/20',
        desc: 'Evaluates a dynamic field against a value using an operator.',
        config: [
          { name: 'Field', optional: false, desc: 'The variable to check (e.g. {{event.content}}).' },
          { name: 'Operator', optional: false, desc: 'How to compare (Equals, Contains, Starts With, Greater Than, Less Than).' },
          { name: 'Value', optional: false, desc: 'The target value to compare against.' }
        ],
        outputs: ['Follows the True handle if the condition passes, otherwise follows False.'],
        example: 'Check if {{event.content}} starts with "urgent".'
      },
      {
        id: 'HasRole', name: 'Has Role', icon: Shield, color: 'text-node-condition-light', bg: 'bg-node-condition/10', border: 'border-node-condition-light/20',
        desc: 'Checks if the user who triggered the event has a specific role (Discord).',
        config: [{ name: 'Role Name', optional: false, desc: 'The exact name of the role to check for (e.g. "Admin").' }],
        outputs: ['Follows True if they have the role.'],
        example: 'Prevent standard users from running a server moderation command.'
      },
      {
        id: 'IsGroupMessage', name: 'Is Group Message', icon: Users, color: 'text-node-condition-light', bg: 'bg-node-condition/10', border: 'border-node-condition-light/20',
        desc: 'Checks if the message was sent in a public group/channel versus a Direct Message.',
        config: [],
        outputs: ['Follows True if it is a group chat, False if it is a DM.'],
        example: 'Reply privately to DMs, but mention the user if they are in a busy channel.'
      },
      {
        id: 'UserCooldown', name: 'User Cooldown', icon: Timer, color: 'text-node-condition-light', bg: 'bg-node-condition/10', border: 'border-node-condition-light/20',
        desc: 'Rate-limits users so they cannot trigger the workflow rapidly.',
        config: [{ name: 'Cooldown (seconds)', optional: false, desc: 'How many seconds the user must wait before triggering it again.' }],
        outputs: ['Follows True if the cooldown has expired, False if they are still on cooldown.'],
        example: 'Stop users from spamming an expensive API by adding a 30-second cooldown.'
      }
    ]
  },
  actions: {
    title: 'Actions',
    icon: Send,
    description: 'Nodes that perform local state changes or send messages.',
    nodes: [
      {
        id: 'SendMessage', name: 'Send Message', icon: Send, color: 'text-node-action-light', bg: 'bg-node-action/10', border: 'border-node-action-light/20',
        desc: 'Sends a standard text message back to the channel that triggered the workflow.',
        config: [
          { name: 'Message Text', optional: false, desc: 'The text to send. Supports variables like {{event.username}}.' },
          { name: 'Use Markdown', optional: true, desc: 'Enable parsing for bold/italic/codeblocks if the platform supports it.' }
        ],
        outputs: ['Updates {{lastResponse}} with the sent text.'],
        example: 'Reply with "Hello, {{event.username}}!"'
      },
      {
        id: 'SendEmbed', name: 'Send Embed', icon: LayoutList, color: 'text-node-action-light', bg: 'bg-node-action/10', border: 'border-node-action-light/20',
        desc: 'Sends a rich embed/card. Highly supported on Discord, partially supported on Telegram.',
        config: [
          { name: 'Title', optional: false, desc: 'The bold header of the embed.' },
          { name: 'Description', optional: false, desc: 'The main body text.' },
          { name: 'Color', optional: true, desc: 'The accent color hex code on the side.' }
        ],
        outputs: ['Updates {{lastResponse}}.'],
        example: 'Send a beautifully formatted welcome card when a user joins.'
      },
      {
        id: 'Wait', name: 'Wait', icon: Pause, color: 'text-node-action-light', bg: 'bg-node-action/10', border: 'border-node-action-light/20',
        desc: 'Pauses workflow execution for a brief moment.',
        config: [{ name: 'Duration (ms)', optional: false, desc: 'Milliseconds to wait (Max: 5000ms / 5 seconds).' }],
        outputs: ['(None)'],
        example: 'Wait 2000ms to simulate the bot "typing" before it replies.'
      },
      {
        id: 'SetVariable', name: 'Set Variable', icon: Variable, color: 'text-node-action-light', bg: 'bg-node-action/10', border: 'border-node-action-light/20',
        desc: 'Stores a custom value into a workflow variable to be used by later nodes.',
        config: [
          { name: 'Variable Name', optional: false, desc: 'The key to save it under (e.g. "score").' },
          { name: 'Value', optional: false, desc: 'The value to store (can interpolate using {{event.content}}).' }
        ],
        outputs: ['Updates {{variable.key}} with the new value.'],
        example: 'Store an API result into {{variable.weatherData}}.'
      },
      {
        id: 'ReadVariable', name: 'Read Variable', icon: BookOpen, color: 'text-node-action-light', bg: 'bg-node-action/10', border: 'border-node-action-light/20',
        desc: 'Pulls a variable from memory and places it into {{lastResponse}}.',
        config: [{ name: 'Variable Name', optional: false, desc: 'The key to read.' }],
        outputs: ['Updates {{lastResponse}} with the variable\'s value.'],
        example: 'Read a score you saved previously.'
      },
      {
        id: 'EndFlow', name: 'End Flow', icon: StopCircle, color: 'text-node-action-light', bg: 'bg-node-action/10', border: 'border-node-action-light/20',
        desc: 'Immediately stops the workflow from continuing down this branch.',
        config: [],
        outputs: ['(None)'],
        example: 'Use at the end of a False branch to halt execution silently without errors.'
      }
    ]
  },
  integrations: {
    title: 'Integrations',
    icon: Globe,
    description: 'Nodes that communicate with external APIs and AI models.',
    nodes: [
      {
        id: 'HTTPRequest', name: 'HTTP Request', icon: Globe, color: 'text-node-integration-light', bg: 'bg-node-integration/10', border: 'border-node-integration-light/20',
        desc: 'Make any custom API call to a third-party service.',
        config: [
          { name: 'URL', optional: false, desc: 'The endpoint (e.g. https://api.weather.com/today).' },
          { name: 'Method', optional: false, desc: 'GET, POST, PUT, DELETE, etc.' },
          { name: 'Headers', optional: true, desc: 'JSON object for authorization or content-types.' },
          { name: 'Body', optional: true, desc: 'JSON payload to send (for POST/PUT).' },
          { name: 'Save Response As', optional: true, desc: 'Variable name to save the API response into.' }
        ],
        outputs: ['Updates {{lastResponse}} and optionally {{variable.yourName}}.'],
        example: 'Fetch a random joke from an API and send it back to the user.'
      },
      {
        id: 'ClaudeAI', name: 'Claude AI', icon: Sparkles, color: 'text-node-integration-light', bg: 'bg-node-integration/10', border: 'border-node-integration-light/20',
        desc: 'Generates intelligent text using Anthropic\'s Claude models. Requires an API key in Settings.',
        config: [
          { name: 'System Prompt', optional: true, desc: 'Instructions for the AI (e.g. "You are a sassy bot").' },
          { name: 'User Message', optional: false, desc: 'The text for the AI to respond to (usually {{event.content}}).' },
          { name: 'Model', optional: false, desc: 'Choose between Sonnet 4.6, 4.5, 3.7, etc.' },
          { name: 'Save Response As', optional: true, desc: 'Variable to save the AI output into.' }
        ],
        outputs: ['Updates {{lastResponse}} and optionally {{variable.yourName}}.'],
        example: 'Build an AI chatbot by wiring a Message Received trigger directly into Claude AI.'
      },
      {
        id: 'OpenAI', name: 'OpenAI', icon: Brain, color: 'text-node-integration-light', bg: 'bg-node-integration/10', border: 'border-node-integration-light/20',
        desc: 'Generates intelligent text using OpenAI\'s GPT models. Requires an API key in Settings.',
        config: [
          { name: 'Prompt', optional: false, desc: 'The text for the AI to respond to.' },
          { name: 'Model', optional: false, desc: 'Choose between GPT-5.5, GPT-4o, etc.' },
          { name: 'Save Response As', optional: true, desc: 'Variable to save the AI output into.' }
        ],
        outputs: ['Updates {{lastResponse}} and optionally {{variable.yourName}}.'],
        example: 'Use GPT to summarize a long message or extract intent.'
      },
      {
        id: 'GeminiAI', name: 'Gemini AI', icon: Sparkles, color: 'text-node-integration-light', bg: 'bg-node-integration/10', border: 'border-node-integration-light/20',
        desc: 'Generates intelligent text using Google\'s Gemini models. Requires an API key in Settings.',
        config: [
          { name: 'Prompt', optional: false, desc: 'The text for the AI to respond to.' },
          { name: 'Model', optional: false, desc: 'Choose between Gemini 3.5 Flash, 2.5 Pro, etc.' },
          { name: 'Save Response As', optional: true, desc: 'Variable to save the AI output into.' }
        ],
        outputs: ['Updates {{lastResponse}} and optionally {{variable.yourName}}.'],
        example: 'Build an incredibly fast multi-modal AI response workflow.'
      }
    ]
  }
};

export default function Docs() {
  const [activeTab, setActiveTab] = useState('gettingStarted');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter nodes based on search query
  const filteredDocs = useMemo(() => {
    if (!searchQuery.trim()) return docs;
    const query = searchQuery.toLowerCase();
    
    const result = {};
    Object.entries(docs).forEach(([key, section]) => {
      // Don't show custom content pages in search if they don't match title
      if (section.customContent) {
        if (section.title.toLowerCase().includes(query)) {
          result[key] = section;
        }
        return;
      }
      
      const filteredNodes = section.nodes.filter(node => 
        node.name.toLowerCase().includes(query) || 
        node.desc.toLowerCase().includes(query)
      );
      
      if (filteredNodes.length > 0) {
        result[key] = { ...section, nodes: filteredNodes };
      }
    });
    return result;
  }, [searchQuery]);

  const activeSection = filteredDocs[activeTab] || docs[activeTab];

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      {/* Sidebar TOC */}
      <div className="w-72 border-r border-white/10 bg-app-bg/50 backdrop-blur-xl overflow-y-auto hidden md:flex flex-col shadow-2xl">
        <div className="p-6 sticky top-0 bg-app-bg/80 backdrop-blur-md z-10 border-b border-white/5">
          <h2 className="text-xs font-black text-white mb-4 uppercase tracking-widest flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-accent-primary-light" />
            Documentation
          </h2>
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search docs..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-app-card/40 border border-white/5 rounded-2xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-accent-primary/50 focus:bg-app-card/80 transition-all shadow-inner"
            />
            <Search className="w-4 h-4 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" />
          </div>
        </div>
        
        <nav className="p-6 space-y-8 flex-1">
          {Object.entries(searchQuery ? filteredDocs : docs).map(([key, section]) => {
            const SectionIcon = section.icon || BookOpen;
            return (
              <div key={key}>
                <button
                  onClick={() => setActiveTab(key)}
                  className={`w-full text-left flex items-center gap-2 mb-3 transition-colors ${
                    activeTab === key ? 'text-app-text' : 'text-app-muted hover:text-app-text'
                  }`}
                >
                  <SectionIcon className={`w-4 h-4 ${activeTab === key ? 'text-accent-primary' : ''}`} />
                  <span className="text-sm font-bold uppercase tracking-wider">{section.title}</span>
                </button>
                {section.nodes && (
                  <ul className="space-y-1 ml-6 relative">
                    <div className="absolute left-0 top-0 bottom-0 w-px bg-white/10" />
                    {section.nodes.map((node) => (
                      <li key={node.id} className="relative">
                        <a
                          href={`#${node.id}`}
                          onClick={() => setActiveTab(key)}
                          className="text-sm text-app-muted hover:text-app-text transition-colors block truncate py-1.5 pl-4 relative group"
                        >
                          <span className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-px bg-white/10 group-hover:bg-accent-primary transition-colors" />
                          {node.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto relative bg-grid">
        {/* Animated Background Hero */}
        <div className="absolute top-0 left-0 right-0 h-[40vh] bg-gradient-to-b from-accent-primary/10 to-transparent opacity-60 pointer-events-none" />

        <div className="max-w-5xl mx-auto p-10 relative z-10 pt-16 pb-32">
          {searchQuery && Object.keys(filteredDocs).length === 0 ? (
            <div className="text-center py-20 animate-fade-in">
              <Search className="w-16 h-16 text-slate-600 mx-auto mb-4" />
              <h2 className="text-2xl font-black text-white mb-2 tracking-tight">No results found</h2>
              <p className="text-slate-500 font-light">Try adjusting your search query.</p>
            </div>
          ) : (
            <div className="space-y-16">
              {Object.entries(searchQuery ? filteredDocs : docs).map(([key, section]) => (
                <div key={key} className={activeTab !== key && !searchQuery ? 'hidden' : 'block'}>
                  <div className="mb-12 animate-slide-up">
                    <h1 className="text-5xl font-black text-white mb-4 tracking-tight">
                      {section.title}
                    </h1>
                    <p className="text-xl text-slate-400 max-w-3xl font-light">
                      {section.description}
                    </p>
                  </div>

                  <div className="space-y-12">
                    {section.customContent ? section.customContent() : section.nodes?.map((node, index) => {
                      const Icon = node.icon;
                      return (
                        <div 
                          key={node.id} 
                          id={node.id} 
                          className="scroll-mt-8 animate-slide-up bg-[#0a0a0a] rounded-2xl p-8 lg:p-10 border border-white/5 shadow-2xl relative overflow-hidden transition-all duration-300 hover:border-white/10"
                          style={{ animationDelay: `${index * 50}ms` }}
                        >
                          <div className="absolute -top-32 -right-32 w-64 h-64 bg-accent-primary/5 rounded-full blur-[100px] pointer-events-none" />
                          <div className="flex items-center gap-4 mb-6">
                            <div className={`w-14 h-14 rounded-2xl ${node.bg} border ${node.border} flex items-center justify-center shadow-lg`}>
                              <Icon className={`w-7 h-7 ${node.color}`} />
                            </div>
                            <h3 className="text-3xl font-bold text-app-text tracking-tight">{node.name}</h3>
                          </div>
                          
                          <p className="text-lg text-app-text mb-8 leading-relaxed max-w-4xl">
                            {node.desc}
                          </p>

                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {/* Configuration */}
                            <div className="bg-black/20 rounded-xl p-6 border border-white/5">
                              <h4 className="text-xs font-bold text-app-muted uppercase tracking-widest mb-6">Configuration Fields</h4>
                              {node.config.length === 0 ? (
                                <p className="text-sm text-app-muted italic">No configuration required.</p>
                              ) : (
                                <ul className="space-y-6">
                                  {node.config.map((c) => (
                                    <li key={c.name}>
                                      <div className="flex items-center gap-3 mb-2">
                                        <span className="font-mono font-semibold text-accent-secondary text-sm">{c.name}</span>
                                        {c.optional ? (
                                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-app-muted border border-slate-700 font-medium">Optional</span>
                                        ) : (
                                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/20 font-medium shadow-[0_0_8px_rgba(239,68,68,0.2)]">Required</span>
                                        )}
                                      </div>
                                      <p className="text-sm text-app-muted leading-relaxed">{c.desc}</p>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>

                            {/* Info */}
                            <div className="space-y-6 flex flex-col justify-between">
                              <div className="bg-black/20 rounded-xl p-6 border border-white/5">
                                <h4 className="text-xs font-bold text-app-muted uppercase tracking-widest mb-4">Outputs & Variables</h4>
                                <ul className="list-disc list-inside space-y-3">
                                  {node.outputs.map((out, i) => (
                                    <li key={i} className="text-sm text-app-text">
                                      {out.includes('{{') ? (
                                        <span dangerouslySetInnerHTML={{ __html: out.replace(/(\{\{[^}]+\}\})/g, '<code class="text-accent-primary-light bg-accent-primary/10 border border-accent-primary/20 px-1.5 py-0.5 rounded-md font-mono">$1</code>') }} />
                                      ) : (
                                        out
                                      )}
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div className="bg-accent-primary/5 rounded-xl p-6 border border-accent-primary/20 relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-1 h-full bg-accent-primary" />
                                <h4 className="text-xs font-bold text-accent-primary-light uppercase tracking-widest mb-3 flex items-center gap-2">
                                  <Sparkles className="w-3.5 h-3.5" /> Example Use Case
                                </h4>
                                <p className="text-sm text-app-text leading-relaxed italic">"{node.example}"</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
