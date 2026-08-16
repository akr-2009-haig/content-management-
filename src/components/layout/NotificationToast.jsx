import React from 'react';
import { CheckCircle2, AlertTriangle, Info, X, ExternalLink } from 'lucide-react';
import { useWeb3 } from '../../context/Web3Context';

export function NotificationToast() {
  const { notifications, removeNotification, currentNetwork } = useWeb3();

  if (notifications.length === 0) return null;

  return (
    <div className="fixed bottom-5 end-5 z-50 space-y-2.5 max-w-sm w-full pointer-events-none">
      {notifications.map((n) => {
        let Icon = CheckCircle2;
        let colorClass = 'border-emerald-500/40 bg-emerald-950/80 text-emerald-300';

        if (n.type === 'error') {
          Icon = AlertTriangle;
          colorClass = 'border-rose-500/40 bg-rose-950/80 text-rose-300';
        } else if (n.type === 'info') {
          Icon = Info;
          colorClass = 'border-cyber-cyan/40 bg-slate-900/90 text-cyber-cyan';
        }

        return (
          <div
            key={n.id}
            className={`pointer-events-auto p-4 rounded-2xl border backdrop-blur-xl shadow-2xl flex items-start gap-3 transition-all animate-fadeUp ${colorClass}`}
          >
            <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div className="flex-1 text-xs">
              <div className="font-bold text-white mb-0.5">{n.title}</div>
              <p className="text-gray-300 leading-relaxed text-[11px]">{n.message}</p>
              {n.txHash && (
                <a
                  href={`${currentNetwork.explorer}/tx/${n.txHash}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 mt-1.5 font-mono text-[10px] text-cyber-cyan hover:underline"
                >
                  <span>View on Explorer</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
            <button
              onClick={() => removeNotification(n.id)}
              className="p-1 rounded-lg hover:bg-white/[0.1] text-gray-400 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
