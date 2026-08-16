import React, { useState } from 'react';
import { 
  Sparkles, 
  Layers, 
  Key, 
  CreditCard, 
  Server, 
  Database, 
  Zap, 
  CheckCircle2, 
  ShieldCheck, 
  Globe,
  Package,
  Terminal,
  UserCheck
} from 'lucide-react';
import { useWeb3 } from '../../context/Web3Context';
import { useLanguage } from '../../context/LanguageContext';

// Thirdweb Sub-Tabs
import { ContractsExploreTab } from './tabs/ContractsExploreTab';
import { AccountAbstractionTab } from './tabs/AccountAbstractionTab';
import { ThirdwebPayTab } from './tabs/ThirdwebPayTab';
import { PacksLootboxTab } from './tabs/PacksLootboxTab';
import { PermissionsRbacTab } from './tabs/PermissionsRbacTab';
import { ThirdwebCliTab } from './tabs/ThirdwebCliTab';
import { EngineBackendTab } from './tabs/EngineBackendTab';
import { InsightIndexerTab } from './tabs/InsightIndexerTab';

export function ThirdwebHub() {
  const { currentNetwork } = useWeb3();
  const { lang, t } = useLanguage();

  const [activeTab, setActiveTab] = useState('contracts'); // contracts, aa, pay, packs, rbac, cli, engine, insight

  const subTabs = [
    { id: 'contracts', label: lang === 'ar' ? 'سوق العقود (Explore)' : 'Contracts Explore', icon: Layers },
    { id: 'aa', label: lang === 'ar' ? 'المحافظ المدمجة (AA 4337)' : 'In-App Wallets & AA', icon: Key },
    { id: 'pay', label: lang === 'ar' ? 'بوابة الدفع (Pay)' : 'Thirdweb Pay', icon: CreditCard },
    { id: 'packs', label: lang === 'ar' ? 'صناديق الحظ (Packs)' : 'Lootboxes & Packs', icon: Package },
    { id: 'rbac', label: lang === 'ar' ? 'الصلاحيات (Permissions)' : 'Contract RBAC', icon: UserCheck },
    { id: 'cli', label: lang === 'ar' ? 'أوامر الـ CLI' : 'Thirdweb CLI', icon: Terminal },
    { id: 'engine', label: lang === 'ar' ? 'محرك السيرفر (Engine)' : 'Engine Relayer', icon: Server },
    { id: 'insight', label: lang === 'ar' ? 'فهرسة البيانات (GraphQL)' : 'GraphQL Indexer', icon: Database }
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Main Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 text-purple-300 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-pink-400" />
            <span>{lang === 'ar' ? 'منظومة التطوير المتكاملة (Thirdweb Full-Stack Web3 Suite)' : 'Thirdweb Full-Stack Web3 Development Platform'}</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-black text-white">
            {lang === 'ar' ? 'منصة Thirdweb المتكاملة للعقود والمحافظ والمدفوعات' : 'Thirdweb Full-Stack Suite'}
          </h1>
          <p className="text-xs text-gray-400">
            {lang === 'ar' ? 'نشر العقود الذكية الجاهزة، تسجيل الدخول بالمحافظ المدمجة بدون كلمات سر، الدفع بالفيزا والماستركارد، ومحرك المعاملات السحابي.' : 'Deploy modular contracts, onboard users with in-app social wallets, accept credit card payments, open randomized lootbox packs, and manage backend relayer engines.'}
          </p>
        </div>

        {/* Global Tab Navigation */}
        <div className="flex flex-wrap items-center p-1 rounded-2xl bg-white/[0.04] border border-white/[0.08] text-xs font-semibold">
          {subTabs.map(tb => {
            const Icon = tb.icon;
            const isActive = activeTab === tb.id;
            return (
              <button
                key={tb.id}
                onClick={() => setActiveTab(tb.id)}
                className={`px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition-all text-xs ${
                  isActive
                    ? 'bg-gradient-to-r from-cyber-purple to-pink-500 text-white font-bold shadow-lg shadow-purple-950/40'
                    : 'text-gray-400 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tb.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Render Active Sub-Module */}
      <div className="space-y-6">
        {activeTab === 'contracts' && <ContractsExploreTab />}
        {activeTab === 'aa' && <AccountAbstractionTab />}
        {activeTab === 'pay' && <ThirdwebPayTab />}
        {activeTab === 'packs' && <PacksLootboxTab />}
        {activeTab === 'rbac' && <PermissionsRbacTab />}
        {activeTab === 'cli' && <ThirdwebCliTab />}
        {activeTab === 'engine' && <EngineBackendTab />}
        {activeTab === 'insight' && <InsightIndexerTab />}
      </div>
    </div>
  );
}
