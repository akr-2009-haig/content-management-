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
  Sparkles, 
  Zap, 
  Flame, 
  ShieldCheck, 
  Sliders, 
  Terminal, 
  Waves, 
  Radio, 
  Layers 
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
      id: 'thirdweb',
      label: t('navThirdweb'),
      icon: Sparkles,
      badge: 'Full-Stack',
      badgeColor: 'bg-pink-500/15 text-pink-400 border-pink-500/30'
    },
    {
      id: 'solana-tools',
      label: t('navSolanaTools'),
      icon: Zap,
      badge: 'Smithii/Sol',
      badgeColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
    },
    {
      id: 'meme-bonding',
      label: t('navMemeBonding'),
      icon: Flame,
      badge: 'Pump.fun',
      badgeColor: 'bg-rose-500/15 text-rose-400 border-rose-500/30'
    },
    {
      id: 'ide',
      label: t('navIde'),
      icon: Code2,
      badge: 'Remix/IDE',
      badgeColor: 'bg-purple-500/15 text-purple-400 border-purple-500/30'
    },
    {
      id: 'foundry',
      label: t('navFoundry'),
      icon: Terminal,
      badge: 'Foundry/Hardhat',
      badgeColor: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30'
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
      id: 'streaming',
      label: t('navStreaming'),
      icon: Waves,
      badge: 'Sablier',
      badgeColor: 'bg-blue-500/15 text-blue-400 border-blue-500/30'
    },
    {
      id: 'security-audit',
      label: t('navSecurityAudit'),
      icon: ShieldCheck,
      badge: 'Honeypot Scanner',
      badgeColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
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
      id: 'webhooks',
      label: t('navWebhooks'),
      icon: Radio,
      badge: 'IPFS & MEV',
      badgeColor: 'bg-violet-500/15 text-violet-400 border-violet-500/30'
    },
    {
      id: 'batch-sender',
      label: t('navBatchSender'),
      icon: Send,
      badge: 'Disperse',
      badgeColor: 'bg-rose-500/15 text-rose-400 border-rose-500/30'
    },
    {
      id: 'toolbox',
      label: t('navToolbox'),
      icon: Sliders,
      badge: 'Revoke/Vanity',
      badgeColor: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30'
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
        <div className="space-y-1 overflow-y-auto pr-1">
          <div className="px-3 py-2 text-[10px] font-bold tracking-wider text-gray-400 uppercase flex items-center justify-between">
            <span>{lang === 'ar' ? 'الوحدات والأدوات الشاملة' : 'Web3 Super-Suite'}</span>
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
                className={`w-full px-2.5 py-2 rounded-xl text-start text-xs font-semibold flex items-center justify-between transition-all group ${
                  isActive
                    ? 'bg-gradient-to-r from-cyber-cyan/20 to-cyber-purple/15 text-white border border-cyber-cyan/40 shadow-md shadow-cyber-cyan/10'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-white/[0.04]'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className={`p-1.5 rounded-lg flex-shrink-0 transition-colors ${
                    isActive ? 'bg-cyber-cyan text-black' : 'bg-white/[0.05] text-gray-400 group-hover:text-cyber-cyan'
                  }`}>
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <span className="truncate text-[11.5px]">{item.label}</span>
                </div>

                {item.badge && (
                  <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded border font-medium flex-shrink-0 ${item.badgeColor}`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom System Status Badge */}
        <div className="pt-2 border-t border-white/[0.08] space-y-1.5">
          <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] text-gray-400 font-medium">
                {lang === 'ar' ? 'حالة الشبكة' : 'RPC Edge Status'}
              </span>
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] text-emerald-400 font-bold font-mono">100%</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-[11px] text-gray-300 font-mono">
              <span className="flex items-center gap-1">
                <span>{currentNetwork.icon}</span>
                <span>{currentNetwork.name}</span>
              </span>
              <span className="text-gray-400">ID: {currentNetwork.chainId}</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
