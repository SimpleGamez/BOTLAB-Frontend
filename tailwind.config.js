/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        app: {
          bg: '#080810',
          canvas: '#0e0e18',
          panel: '#10101c',
          card: '#16162a',
          border: '#1e1e35',
          'border-light': '#2e2e4a',
          text: '#e2e8f0',
          muted: '#64748b',
        },
        accent: {
          primary: '#7c3aed',
          'primary-light': '#8b5cf6',
          secondary: '#06b6d4',
          'secondary-light': '#22d3ee',
          violet: '#7c3aed',
          'violet-light': '#8b5cf6',
          cyan: '#06b6d4',
          'cyan-light': '#22d3ee',
        },
        node: {
          trigger: '#16a34a',
          'trigger-light': '#22c55e',
          condition: '#d97706',
          'condition-light': '#f59e0b',
          action: '#2563eb',
          'action-light': '#3b82f6',
          integration: '#7c3aed',
          'integration-light': '#8b5cf6',
        },
        status: {
          live: '#22c55e',
          connecting: '#eab308',
          error: '#ef4444',
          stopped: '#6b7280',
        },
      },
      fontFamily: {
        sans: ['Outfit', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'glow-violet': '0 0 20px rgba(124,58,237,0.35), 0 0 60px rgba(124,58,237,0.1)',
        'glow-cyan': '0 0 20px rgba(6,182,212,0.35), 0 0 60px rgba(6,182,212,0.1)',
        'glow-green': '0 0 20px rgba(34,197,94,0.35)',
        'card-hover': '0 8px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(124,58,237,0.2)',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'fade-in': 'fade-in 0.3s ease-out',
        'slide-in': 'slide-in 0.3s cubic-bezier(0.16,1,0.3,1)',
        'slide-in-right': 'slide-in-right 0.3s cubic-bezier(0.16,1,0.3,1)',
        'slide-up': 'slide-up 0.4s cubic-bezier(0.16,1,0.3,1)',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.4' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'slide-in': {
          from: { opacity: '0', transform: 'translateY(-10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-right': {
          from: { opacity: '0', transform: 'translateX(20px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        'slide-up': {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
    },
  },
  plugins: [],
};
