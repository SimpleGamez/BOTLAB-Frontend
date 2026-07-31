import { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { authAPI } from '../api/client';
import { User, Key, Mail, Shield, Check, Loader2, Calendar } from 'lucide-react';

export default function Profile() {
  const { user } = useAuthStore();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (newPassword !== confirmPassword) {
      return setError('New passwords do not match');
    }

    setLoading(true);
    try {
      await authAPI.changePassword(currentPassword, newPassword);
      setSuccess('Password updated successfully');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update password');
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="flex-1 p-8 max-w-4xl mx-auto w-full animate-fade-in">
      
      {/* Digital ID Card Header */}
      <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-10 mb-8 relative overflow-hidden flex flex-col items-center justify-center text-center shadow-2xl animate-slide-up stagger-1">
        <div className="absolute top-0 right-0 w-80 h-80 bg-accent-violet/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="w-20 h-20 rounded-full bg-[#0d1117] border border-white/15 flex items-center justify-center shadow-xl mb-4 relative z-10">
          <User className="w-9 h-9 text-white" />
        </div>
        
        <h1 className="text-2xl font-bold text-white tracking-tight relative z-10">{user.email.split('@')[0]}</h1>
        <p className="text-xs font-semibold text-accent-violet-light uppercase tracking-widest relative z-10 mt-1">{user.isAdmin ? 'Administrator' : 'Standard User'}</p>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mt-4 relative z-10">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] font-bold text-slate-300 tracking-wider uppercase">Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-slide-up stagger-2">
        {/* Account Details */}
        <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-8 shadow-2xl hover:border-white/10 transition-all">
          <h2 className="text-lg font-bold text-white mb-6 tracking-tight flex items-center gap-3">
            <div className="p-2 rounded-xl bg-accent-violet/10 text-accent-violet-light border border-accent-violet/20">
              <User className="w-4 h-4" />
            </div>
            Account Details
          </h2>
          
          <div className="space-y-3.5">
            <div className="flex items-center gap-4 p-3.5 bg-[#0d1117] rounded-xl border border-white/5">
              <div className="w-10 h-10 rounded-lg bg-accent-violet/10 flex items-center justify-center shrink-0 border border-accent-violet/20">
                <Mail className="w-4 h-4 text-accent-violet-light" />
              </div>
              <div>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-0.5">Email Address</p>
                <p className="text-sm font-medium text-white">{user.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-3.5 bg-[#0d1117] rounded-xl border border-white/5">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center shrink-0 border border-emerald-500/20">
                <Shield className="w-4 h-4 text-emerald-400" />
              </div>
              <div>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-0.5">Account Role</p>
                <p className="text-sm font-medium text-white">{user.isAdmin ? 'Administrator' : 'Standard User'}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-3.5 bg-[#0d1117] rounded-xl border border-white/5">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0 border border-blue-500/20">
                <Calendar className="w-4 h-4 text-blue-400" />
              </div>
              <div>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-0.5">Member Since</p>
                <p className="text-sm font-medium text-white">
                  {user.createdAt ? new Date(user.createdAt).toLocaleDateString(undefined, {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  }) : 'Unknown'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Change Password */}
        <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-8 shadow-2xl hover:border-white/10 transition-all">
          <h2 className="text-lg font-bold text-white mb-6 tracking-tight flex items-center gap-3">
            <div className="p-2 rounded-xl bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20">
              <Key className="w-4 h-4" />
            </div>
            Change Password
          </h2>
          
          <form onSubmit={handlePasswordUpdate} className="space-y-4">
            {error && (
              <div className="bg-rose-500/10 border border-rose-500/20 rounded-xl p-3.5 text-xs text-rose-400 flex items-center gap-3 animate-fade-in font-medium">
                <div className="w-2 h-2 rounded-full bg-rose-400 shrink-0 animate-pulse" />
                {error}
              </div>
            )}
            {success && (
              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3.5 text-xs text-emerald-400 flex items-center gap-3 animate-fade-in font-medium">
                <Check className="w-4 h-4 shrink-0" />
                {success}
              </div>
            )}

            <div>
              <label className="block text-[11px] font-bold text-slate-400 mb-1.5 uppercase tracking-widest">Current Password</label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
                className="w-full px-4 py-2.5 rounded-xl bg-[#0d1117] border border-white/10 text-white placeholder-slate-600 text-xs focus:outline-none focus:border-accent-violet focus:ring-1 focus:ring-accent-violet transition-all"
                placeholder="••••••••"
              />
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1.5 uppercase tracking-widest">New Password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0d1117] border border-white/10 text-white placeholder-slate-600 text-xs focus:outline-none focus:border-accent-violet focus:ring-1 focus:ring-accent-violet transition-all"
                  placeholder="••••••••"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1.5 uppercase tracking-widest">Confirm New Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0d1117] border border-white/10 text-white placeholder-slate-600 text-xs focus:outline-none focus:border-accent-violet focus:ring-1 focus:ring-accent-violet transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>
            
            <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
              Must be at least 8 characters with uppercase, lowercase, number, and special character.
            </p>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 rounded-xl font-bold bg-white text-black hover:bg-slate-200 flex items-center justify-center gap-2 text-xs transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] disabled:opacity-50"
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                Update Password
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
}
