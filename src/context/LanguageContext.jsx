import React, { createContext, useContext, useState, useEffect } from 'react';

const translations = {
  ar: {
    appName: 'منصة آيثير ويب 3 الشاملة',
    tagline: 'النظام البيئي الموحد لإنشاء ونشر وإدارة التوكنات والعقود الذكية',
    connectWallet: 'ربط المحفظة',
    connected: 'متصل',
    disconnect: 'فصل المحفظة',
    copyAddress: 'نسخ العنوان',
    copied: 'تم النسخ!',
    balance: 'الرصيد',
    network: 'الشبكة',
    switchNetwork: 'تبديل الشبكة',
    quickSearch: 'بحث سريع (Ctrl + K)',
    
    // Nav Items
    navDashboard: 'الرئيسية والمؤشرات',
    navTokenCreator: 'صانع التوكنات (No-Code)',
    navIde: 'محرر ومترجم العقود (IDE)',
    navTemplates: 'مكتبة العقود الجاهزة',
    navLaunchpad: 'منصة الإطلاق والاكتتاب',
    navLiquidity: 'قفل السيولة والحصص',
    navExplorer: 'مستكشف العقود والتحقق',
    navNodes: 'بنية النود والـ RPC',
    navBatchSender: 'التوزيع الجماعي (Airdrop)',

    // Actions
    deployContract: 'نشر العقد الذكي',
    compileContract: 'تجميع الكود (Compile)',
    createToken: 'إنشاء التوكن الآن',
    lockLiquidity: 'قفل السيولة الآن',
    verifyContract: 'التحقق من العقد',
    exploreLaunchpads: 'استكشاف الاكتتابات',
    createPresale: 'إنشاء اكتتاب جديد',
    readContract: 'قراءة من العقد',
    writeContract: 'كتابة وتنفيذ بالعقد',
    claimFaucet: 'طلب رصيد اختباري (Faucet)',
    
    // Status
    live: 'مباشر الآن',
    upcoming: 'قادم قريباً',
    filled: 'مكتمل بنجاح',
    locked: 'مغلق ومؤمّن',
    verified: 'تم التحقق رسمياً',
    testnet: 'شبكة اختبارية',
  },
  en: {
    appName: 'Aether Web3 All-In-One Suite',
    tagline: 'Unified Ecosystem for Token Creation, Smart Contract IDE, Launchpad & Infrastructure',
    connectWallet: 'Connect Wallet',
    connected: 'Connected',
    disconnect: 'Disconnect',
    copyAddress: 'Copy Address',
    copied: 'Copied!',
    balance: 'Balance',
    network: 'Network',
    switchNetwork: 'Switch Network',
    quickSearch: 'Quick Search (Ctrl + K)',

    // Nav Items
    navDashboard: 'Dashboard & Hub',
    navTokenCreator: 'No-Code Token Creator',
    navIde: 'Smart Contract IDE',
    navTemplates: 'Standard Contract Library',
    navLaunchpad: 'Launchpad & Presales',
    navLiquidity: 'Liquidity Lock & Multi-Sig',
    navExplorer: 'Contract Explorer & Verify',
    navNodes: 'RPC & Node Infrastructure',
    navBatchSender: 'Batch Airdrop Tool',

    // Actions
    deployContract: 'Deploy Contract',
    compileContract: 'Compile Code',
    createToken: 'Create Token Now',
    lockLiquidity: 'Lock Liquidity Now',
    verifyContract: 'Verify Contract',
    exploreLaunchpads: 'Explore Presales',
    createPresale: 'Create Presale',
    readContract: 'Read Contract',
    writeContract: 'Write Contract',
    claimFaucet: 'Request Faucet Tokens',

    // Status
    live: 'Live Now',
    upcoming: 'Upcoming',
    filled: 'Filled / Sold Out',
    locked: 'Locked & Secured',
    verified: 'Verified on Explorer',
    testnet: 'Testnet Mode',
  }
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('ar');

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLanguage = () => {
    setLang(prev => prev === 'ar' ? 'en' : 'ar');
  };

  const t = (key) => {
    return translations[lang]?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLanguage, t, isRTL: lang === 'ar' }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
