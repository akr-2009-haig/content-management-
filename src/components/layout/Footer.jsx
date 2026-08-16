import React from 'react';
import { Zap, ShieldCheck, Github, Twitter, Send, Globe, Terminal } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export function Footer() {
  const { lang } = useLanguage();

  return (
    <footer className="mt-16 border-t border-white/[0.08] bg-[#070a10] py-8 px-6 lg:px-10 text-gray-400 text-xs">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyber-cyan/15 border border-cyber-cyan/30 flex items-center justify-center">
            <Zap className="w-4 h-4 text-cyber-cyan" />
          </div>
          <div>
            <div className="font-extrabold text-sm text-white font-mono">AETHER WEB3 OS</div>
            <div className="text-[11px] text-gray-500">
              {lang === 'ar' ? 'المنصة الشاملة لتطوير وإطلاق وإدارة العملات والعقود الذكية' : 'Next-Gen Multi-Chain Web3 & Smart Contract Infrastructure'}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-[12px]">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <ShieldCheck className="w-4 h-4" />
            <span>{lang === 'ar' ? 'عقود مؤمنة بمعيار OpenZeppelin v5.0' : 'Audited OpenZeppelin v5.0'}</span>
          </span>
          <span className="flex items-center gap-1.5 text-cyber-cyan">
            <Terminal className="w-4 h-4" />
            <span>{lang === 'ar' ? 'دعم كامل لـ EVM + SVM + TVM' : 'EVM + SVM + TVM Supported'}</span>
          </span>
        </div>

        <div className="flex items-center gap-3 text-gray-400">
          <a href="#github" className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] hover:text-white transition-colors">
            <Github className="w-4 h-4" />
          </a>
          <a href="#twitter" className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] hover:text-white transition-colors">
            <Twitter className="w-4 h-4" />
          </a>
          <a href="#telegram" className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] hover:text-white transition-colors">
            <Send className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
