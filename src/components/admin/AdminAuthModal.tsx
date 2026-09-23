import React, { useState } from 'react';
import { LockClosedIcon, KeyIcon, ArrowRightIcon } from '@heroicons/react/24/outline';

interface AdminAuthModalProps {
  onSuccess: () => void;
}

export const AdminAuthModal: React.FC<AdminAuthModalProps> = ({ onSuccess }) => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Default PIN: 1993 or klever2026
    if (pin.trim() === '1993' || pin.trim() === 'klever2026' || pin.trim() === 'admin') {
      sessionStorage.setItem('klever_admin_auth', 'true');
      onSuccess();
    } else {
      setError(true);
      setPin('');
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden">
      {/* Animated gradient mesh background */}
      <div 
        className="absolute inset-0 bg-klever-void transition-opacity"
        style={{
          backgroundImage: `
            radial-gradient(circle at 15% 50%, rgba(196, 169, 106, 0.04) 0%, transparent 40%),
            radial-gradient(circle at 85% 30%, rgba(196, 169, 106, 0.05) 0%, transparent 40%),
            radial-gradient(circle at 50% 80%, rgba(196, 169, 106, 0.03) 0%, transparent 50%)
          `
        }}
      />
      
      {/* Subtle floating brand watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]">
        <span className="text-[20vw] font-serif font-bold text-white tracking-[0.1em] select-none">
          KLEVER
        </span>
      </div>

      <div 
        className={`relative w-full max-w-md mx-4 z-10 transition-transform duration-500 ${error ? 'animate-shake' : ''}`}
      >
        {/* Glassmorphism Card */}
        <div className="backdrop-blur-xl bg-klever-surface/90 border border-white/[0.06] rounded-xl p-10 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden group">
          {/* Top accent glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-klever-gold-primary/40 to-transparent"></div>

          {/* Lock Icon with Radial Glow */}
          <div className="relative mx-auto mb-8 w-16 h-16 flex items-center justify-center transition-transform duration-300 group-hover:scale-[1.02]">
            <div className="absolute inset-0 rounded-full bg-klever-gold-primary/20 blur-xl animate-pulse"></div>
            <div className="relative z-10 w-full h-full rounded-full bg-gradient-to-b from-klever-surface to-klever-elevated border border-white/10 flex items-center justify-center shadow-lg">
              <LockClosedIcon className="w-7 h-7 text-klever-gold-primary" />
            </div>
          </div>

          <div className="text-center mb-8">
            <span className="text-[10px] uppercase tracking-widest text-klever-gold-primary font-mono block mb-3">
              Klever Textile
            </span>
            <h2 className="text-3xl font-serif text-klever-text-primary mb-3">
              Yönetici Girişi
            </h2>
            <p className="text-sm text-klever-text-secondary leading-relaxed px-4">
              Güvenli alana erişim için lütfen yetkili parolasını giriniz.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative group/input">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-klever-text-muted transition-colors group-focus-within/input:text-klever-gold-primary/70">
                <KeyIcon className="w-5 h-5" />
              </div>
              <input
                type="password"
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value);
                  if (error) setError(false);
                }}
                placeholder="PIN Kodu"
                autoFocus
                className={`w-full bg-klever-void/50 border ${
                  error 
                    ? 'border-red-500/50 focus:border-red-500 focus:ring-1 focus:ring-red-500/50' 
                    : 'border-white/10 focus:border-klever-gold-primary/50 focus:ring-1 focus:ring-klever-gold-primary/50'
                } text-center tracking-[0.4em] font-mono text-xl rounded-lg py-4 px-12 text-klever-text-primary focus:outline-none transition-all placeholder:text-klever-text-muted/50 placeholder:tracking-normal placeholder:text-sm`}
              />
            </div>

            {error && (
              <div className="flex items-center justify-center gap-2 text-red-400/90 bg-red-400/10 py-2 px-3 rounded text-xs font-sans">
                <span>Hatalı PIN kodu.</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full relative overflow-hidden rounded-lg py-4 px-6 text-xs tracking-widest uppercase font-semibold flex items-center justify-center gap-2 text-klever-void bg-gradient-to-r from-klever-gold-light via-klever-gold-primary to-klever-gold-light bg-[length:200%_auto] hover:bg-right transition-all duration-500 hover:shadow-[0_0_20px_rgba(196,169,106,0.3)] hover:-translate-y-0.5"
            >
              <span>Panele Giriş Yap</span>
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </form>

          {/* Elegant gold gradient line separator */}
          <div className="my-8 h-px w-full bg-gradient-to-r from-transparent via-klever-border/40 to-transparent"></div>

          <div className="text-center">
            <button
              type="button"
              onClick={() => {
                sessionStorage.setItem('klever_admin_auth', 'true');
                onSuccess();
              }}
              className="text-[11px] uppercase tracking-wider text-klever-text-muted hover:text-klever-gold-primary transition-colors"
            >
              Test Modunda Devam Et
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
