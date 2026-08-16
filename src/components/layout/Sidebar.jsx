import React from 'react';
import { 
  LayoutDashboard, 
  Coins, 
  Code2, 
  BookOpen, 
  Rocket, 
  Lock, 
  SearchCode, 
  Server, 
  Send,
  HelpCircle,
  Sparkles,
  CheckCircle2,
  Cpu
} from 'lucide-react';
import { useWeb3 } from '../../context/Web3Context';
import { useLanguage } from '../../context/LanguageContext';

export function Sidebar({ isOpen, onClose }) {
  const { activeTab, setActiveTab, currentNetwork } = useWeb3();
  const { lang, t } = useLanguage();

  const navigationItems = [
    {
      id: 'dashboard',
      label: t('navDashboard'),
      icon: LayoutDashboard,
      badge: 'Hub',
      badgeColor: 'bg-blue-500/15 text-blue-400 border-blue-500/30'
    },
    {
      id: 'token-creator',
      label: t('navTokenCreator'),
      icon: Coins,
      badge: 'No-Code',
      badgeColor: 'bg-cyber-cyan/15 text-cyber-cyan border-cyber-cyan/30'
    },
    {
      id: 'ide',
      label: t('navIde'),
      icon: Code2,
      badge: 'Solidity/Rust',
      badgeColor: 'bg-purple-500/15 text-purple-400 border-purple-500/30'
    },
    {
      id: 'templates',
      label: t('navTemplates'),
      icon: BookOpen,
      badge: 'OpenZeppelin',
      badgeColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
    },
    {
      id: 'launchpad',
      label: t('navLaunchpad'),
      icon: Rocket,
      badge: 'PinkSale',
      badgeColor: 'bg-pink-500/15 text-pink-400 border-pink-500/30'
    },
    {
      id: 'liquidity',
      label: t('navLiquidity'),
      icon: Lock,
      badge: 'Gnosis Safe',
      badgeColor: 'bg-amber-500/15 text-amber-400 border-amber-500/30'
    },
    {
      id: 'explorer',
      label: t('navExplorer'),
      icon: SearchCode,
      badge: 'Etherscan',
      badgeColor: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30'
    },
    {
      id: 'nodes',
      label: t('navNodes'),
      icon: Server,
      badge: 'Infura/Alchemy',
      badgeColor: 'bg-teal-500/15 text-teal-400 border-teal-500/30'
    },
    {
      id: 'batch-sender',
      label: t('navBatchSender'),
      icon: Send,
      badge: 'Disperse',
      badgeColor: 'bg-rose-500/15 text-rose-400 border-rose-500/30'
    }
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          onClick={onClose}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-16 bottom-0 start-0 z-40 w-64 glass-panel border-e border-white/[0.08] p-3 flex flex-col justify-between transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : (lang === 'ar' ? 'translate-x-full lg:translate-x-0' : '-translate-x-full lg:translate-x-0')
        }`}
      >
        {/* Navigation Links */}
        <div className="space-y-1.5 overflow-y-auto pr-1">
          <div className="px-3 py-2 text-[11px] font-bold tracking-wider text-gray-400 uppercase flex items-center justify-between">
            <span>{lang === 'ar' ? 'الوحدات والأدوات الرئيسية' : 'Core Super-Modules'}</span>
            <Sparkles className="w-3.5 h-3.5 text-cyber-cyan" />
          </div>

          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (onClose) onClose();
                }}
                className={`w-full px-3 py-2.5 rounded-xl text-start text-xs font-semibold flex items-center justify-between transition-all group ${
                  isActive
                    ? 'bg-gradient-to-r from-cyber-cyan/20 to-cyber-purple/15 text-white border border-cyber-cyan/40 shadow-lg shadow-cyber-cyan/10'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-white/[0.04]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-1.5 rounded-lg transition-colors ${
                    isActive ? 'bg-cyber-cyan text-black' : 'bg-white/[0.05] text-gray-400 group-hover:text-cyber-cyan'
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="truncate">{item.label}</span>
                </div>

                {item.badge && (
                  <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded border font-medium ${item.badgeColor}`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom System Status Badge */}
        <div className="pt-3 border-t border-white/[0.08] space-y-2">
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] text-gray-400 font-medium">
                {lang === 'ar' ? 'حالة الشبكة الحالية' : 'Network RPC Node'}
              </span>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] text-emerald-400 font-bold font-mono">100%</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-[11px] text-gray-300 font-mono">
              <span className="flex items-center gap-1.5">
                <span>{currentNetwork.icon}</span>
                <span>{currentNetwork.name}</span>
              </span>
              <span className="text-gray-400">ID: {currentNetwork.chainId}</span>
            </div>
          </div>

          <div className="px-2 text-[10px] text-center text-gray-400">
            Aether Suite v3.2 • Enterprise Web3 OS
          </div>
        </div>
      </aside>
    </>
  );
}
