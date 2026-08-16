import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Wallet, 
  ChevronDown, 
  Search, 
  Globe, 
  Zap, 
  Flame, 
  ExternalLink,
  Layers,
  Menu,
  X,
  Bell,
  ArrowRightLeft,
  Coins
} from 'lucide-react';
import { useWeb3 } from '../../context/Web3Context';
import { useLanguage } from '../../context/LanguageContext';
import { NETWORKS } from '../../data/mockData';

// Global Modals
import { GasStationModal } from './GasStationModal';
import { WalletPortfolioModal } from './WalletPortfolioModal';
import { InstantSwapModal } from './InstantSwapModal';
import { NotificationCenterDrawer } from './NotificationCenterDrawer';

export function Navbar({ onToggleSidebar, isSidebarOpen }) {
  const { 
    isConnected, 
    address, 
    balance, 
    currentNetwork, 
    switchNetwork, 
    setIsWalletModalOpen,
    setIsSearchModalOpen,
    gasPrice 
  } = useWeb3();
  const { lang, toggleLanguage, t } = useLanguage();

  // Modals state
  const [isGasModalOpen, setIsGasModalOpen] = useState(false);
  const [isPortfolioModalOpen, setIsPortfolioModalOpen] = useState(false);
  const [isSwapModalOpen, setIsSwapModalOpen] = useState(false);
  const [isNotifDrawerOpen, setIsNotifDrawerOpen] = useState(false);

  const shortAddress = address 
    ? `${address.substring(0, 6)}...${address.substring(address.length - 4)}` 
    : '';

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#070a10]/95 backdrop-blur-xl border-b border-white/[0.08] px-3 sm:px-6 h-16 flex items-center justify-between">
        {/* Left: Brand & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button 
            onClick={onToggleSidebar}
            className="lg:hidden p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-gray-300 transition-colors"
            aria-label="Toggle Sidebar"
          >
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <div className="flex items-center gap-2.5 cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyber-cyan via-cyber-purple to-pink-500 p-[1.5px] shadow-lg shadow-cyber-cyan/20">
              <div className="w-full h-full bg-[#090d16] rounded-[10px] flex items-center justify-center">
                <Zap className="w-5 h-5 text-cyber-cyan animate-pulse" />
              </div>
            </div>
            <div className="hidden sm:block">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg tracking-tight text-white font-mono">AETHER</span>
                <span className="text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-cyber-cyan/10 text-cyber-cyan border border-cyber-cyan/30">
                  ALL-IN-ONE
                </span>
              </div>
              <p className="text-[11px] text-gray-400 font-medium">Enterprise Web3 OS</p>
            </div>
          </div>
        </div>

        {/* Center: Quick Search Bar */}
        <div className="hidden md:flex items-center flex-1 max-w-md mx-6">
          <button 
            onClick={() => setIsSearchModalOpen(true)}
            className="w-full h-10 px-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.07] border border-white/[0.08] flex items-center justify-between text-gray-400 text-xs transition-all group"
          >
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 text-gray-400 group-hover:text-cyber-cyan transition-colors" />
              <span>{lang === 'ar' ? 'ابحث عن عقد، توكن، أداة، أو شبكة...' : 'Search contracts, tokens, tools, or docs...'}</span>
            </div>
            <kbd className="px-2 py-0.5 rounded bg-white/[0.08] text-[10px] font-mono text-gray-300 border border-white/[0.1]">
              Ctrl + K
            </kbd>
          </button>
        </div>

        {/* Right: Swap Button, Gas Tracker, Bell, Network Selector, Lang Toggle, Wallet */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Quick Swap Trigger */}
          <button
            onClick={() => setIsSwapModalOpen(true)}
            className="h-10 px-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] flex items-center gap-1.5 text-xs font-semibold text-gray-300 hover:text-white transition-colors"
            title="Instant DEX Swap"
          >
            <ArrowRightLeft className="w-3.5 h-3.5 text-cyber-cyan" />
            <span className="hidden xl:inline">Swap</span>
          </button>

          {/* Gas Tracker Pill (Clickable Modal) */}
          <button
            onClick={() => setIsGasModalOpen(true)}
            className="h-10 px-3 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/20 text-[11px] text-amber-300 font-mono flex items-center gap-1.5 transition-colors"
            title="Open Gas Station"
          >
            <Flame className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span className="hidden sm:inline">{gasPrice.standard} Gwei</span>
          </button>

          {/* Event Notifications Bell */}
          <button
            onClick={() => setIsNotifDrawerOpen(true)}
            className="h-10 w-10 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] flex items-center justify-center text-gray-300 hover:text-white relative transition-colors"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-2.5 end-2.5 w-2 h-2 rounded-full bg-pink-500 animate-ping" />
            <span className="absolute top-2.5 end-2.5 w-2 h-2 rounded-full bg-pink-500" />
          </button>

          {/* Network Selector Dropdown */}
          <div className="relative group">
            <button className="h-10 px-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.08] border border-white/[0.08] flex items-center gap-2 text-xs font-semibold text-gray-200 transition-colors">
              <span className="text-sm">{currentNetwork.icon}</span>
              <span className="hidden md:inline">{currentNetwork.name}</span>
              <ChevronDown className="w-3.5 h-3.5 text-gray-400 group-hover:rotate-180 transition-transform duration-200" />
            </button>

            {/* Network Menu */}
            <div className="absolute top-full mt-2 end-0 w-56 p-2 rounded-2xl glass-panel shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <div className="px-2.5 py-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                {lang === 'ar' ? 'الشبكات المدعومة' : 'Supported Networks'}
              </div>
              <div className="space-y-1 mt-1 max-h-64 overflow-y-auto">
                {NETWORKS.map(net => (
                  <button
                    key={net.id}
                    onClick={() => switchNetwork(net.id)}
                    className={`w-full px-3 py-2 rounded-xl text-start text-xs flex items-center justify-between transition-colors ${
                      currentNetwork.id === net.id 
                        ? 'bg-cyber-cyan/15 text-cyber-cyan font-bold border border-cyber-cyan/30' 
                        : 'hover:bg-white/[0.06] text-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span>{net.icon}</span>
                      <span>{net.name}</span>
                    </div>
                    <span className="text-[10px] font-mono opacity-70">{net.type}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Language Switcher */}
          <button
            onClick={toggleLanguage}
            className="h-10 w-10 rounded-xl bg-white/[0.05] hover:bg-white/[0.08] border border-white/[0.08] flex items-center justify-center text-gray-300 hover:text-white transition-colors"
            title={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
          >
            <span className="font-bold text-xs">{lang === 'ar' ? 'EN' : 'عربي'}</span>
          </button>

          {/* Wallet Portfolio Trigger Button */}
          {isConnected ? (
            <button
              onClick={() => setIsPortfolioModalOpen(true)}
              className="h-10 px-3.5 rounded-xl bg-gradient-to-r from-emerald-500/15 to-cyber-cyan/15 border border-emerald-500/30 hover:border-emerald-400 flex items-center gap-2 text-xs font-semibold text-emerald-300 transition-all shadow-lg shadow-emerald-950/40"
            >
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="font-mono">{balance} {currentNetwork.symbol}</span>
              <span className="w-px h-3.5 bg-emerald-500/30 hidden sm:block" />
              <span className="font-mono text-gray-200 hidden sm:inline">{shortAddress}</span>
            </button>
          ) : (
            <button
              onClick={() => setIsWalletModalOpen(true)}
              className="h-10 px-4 rounded-xl bg-gradient-to-r from-cyber-cyan to-cyber-purple hover:opacity-90 font-bold text-xs text-black transition-all shadow-lg shadow-cyber-cyan/20 flex items-center gap-2"
            >
              <Wallet className="w-4 h-4 text-black" />
              <span>{t('connectWallet')}</span>
            </button>
          )}
        </div>
      </header>

      {/* Global Interactive Modals */}
      <GasStationModal isOpen={isGasModalOpen} onClose={() => setIsGasModalOpen(false)} />
      <WalletPortfolioModal isOpen={isPortfolioModalOpen} onClose={() => setIsPortfolioModalOpen(false)} />
      <InstantSwapModal isOpen={isSwapModalOpen} onClose={() => setIsSwapModalOpen(false)} />
      <NotificationCenterDrawer isOpen={isNotifDrawerOpen} onClose={() => setIsNotifDrawerOpen(false)} />
    </>
  );
}
