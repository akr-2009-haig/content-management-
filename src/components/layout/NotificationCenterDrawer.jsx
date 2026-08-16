import React, { useState } from 'react';
import { 
  Bell, 
  X, 
  CheckCircle2, 
  AlertTriangle, 
  Rocket, 
  Lock, 
  ExternalLink, 
  Clock, 
  Sparkles, 
  Trash2 
} from 'lucide-react';
import { useWeb3 } from '../../context/Web3Context';
import { useLanguage } from '../../context/LanguageContext';

export function NotificationCenterDrawer({ isOpen, onClose }) {
  const { currentNetwork } = useWeb3();
  const { lang } = useLanguage();

  const [activeFilter, setActiveFilter] = useState('all');
  const [eventsList, setEventsList] = useState([
    { id: '1', title: 'New Presale Launched', desc: 'Pepe Neural Agent started bonding curve on Solana', type: 'presale', time: '5m ago', unread: true },
    { id: '2', title: 'Block #1948209 Mined', desc: 'StandardToken deployment confirmed on-chain', type: 'tx', time: '12m ago', unread: true },
    { id: '3', title: 'Security Alert Checked', desc: 'Tether USD contract verified 0% Honeypot risk', type: 'security', time: '1h ago', unread: false },
    { id: '4', title: 'Safe Multi-Sig Signature Needed', desc: 'Proposal #104 requires 1 more signature to execute', type: 'safe', time: '3h ago', unread: false }
  ]);

  if (!isOpen) return null;

  const handleClearAll = () => {
    setEventsList([]);
  };

  const filtered = eventsList.filter(e => activeFilter === 'all' || e.type === activeFilter);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-md bg-[#070a10] border-s border-white/[0.08] h-full p-5 flex flex-col justify-between shadow-2xl animate-fadeUp">
        <div className="space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-cyber-cyan/15 text-cyber-cyan">
                <Bell className="w-4 h-4" />
              </div>
              <span className="font-bold text-white text-sm">Notifications & Events</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleClearAll}
                className="text-[11px] text-gray-500 hover:text-rose-400 font-mono"
              >
                Clear All
              </button>
              <button onClick={onClose} className="p-1 rounded-lg hover:bg-white/[0.05] text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex gap-1.5 text-xs font-mono">
            {['all', 'presale', 'tx', 'security'].map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-3 py-1 rounded-xl uppercase text-[10px] font-bold ${
                  activeFilter === f ? 'bg-cyber-cyan text-black' : 'bg-white/[0.04] text-gray-400 hover:text-white'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Notifications List */}
          <div className="space-y-2.5 max-h-[600px] overflow-y-auto pr-0.5">
            {filtered.length > 0 ? (
              filtered.map((item) => (
                <div
                  key={item.id}
                  className={`p-3.5 rounded-2xl border text-xs space-y-1 ${
                    item.unread
                      ? 'bg-cyber-cyan/[0.04] border-cyber-cyan/30'
                      : 'bg-white/[0.02] border-white/[0.06]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white flex items-center gap-1.5">
                      {item.type === 'presale' && <Rocket className="w-3.5 h-3.5 text-pink-400" />}
                      {item.type === 'tx' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                      {item.type === 'security' && <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />}
                      <span>{item.title}</span>
                    </span>
                    <span className="text-[10px] text-gray-500 font-mono">{item.time}</span>
                  </div>
                  <p className="text-gray-400 text-[11px] leading-relaxed">{item.desc}</p>
                </div>
              ))
            ) : (
              <div className="py-12 text-center text-gray-500 text-xs">
                No notifications to display.
              </div>
            )}
          </div>
        </div>

        <div className="pt-3 border-t border-white/[0.06] text-center text-[10px] text-gray-500 font-mono">
          Aether Web3 Real-Time Event Sync Engine
        </div>
      </div>
    </div>
  );
}
