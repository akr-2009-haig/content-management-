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
    
    // Core Modules Navigation
    navDashboard: 'الرئيسية والمؤشرات',
    navTokenCreator: 'صانع التوكنات (No-Code)',
    navThirdweb: 'منظومة Thirdweb الكاملة',
    navSolanaTools: 'أدوات سولانا (Smithii)',
    navMemeBonding: 'منحنى الميمات (Pump.fun)',
    navIde: 'محرر ومترجم العقود (Remix IDE)',
    navFoundry: 'مشغل الاختبارات (Foundry)',
    navTemplates: 'مكتبة العقود (OpenZeppelin)',
    navLaunchpad: 'منصة الإطلاق والاكتتاب',
    navLiquidity: 'قفل السيولة والحصص',
    navStreaming: 'البث المالي (Sablier)',
    navSecurityAudit: 'الفاحص الأمني والهوني بوت',
    navExplorer: 'مستكشف العقود والتحقق',
    navNodes: 'بنية النود والـ RPC',
    navWebhooks: 'الويب هوكس و IPFS و MEV',
    navBatchSender: 'التوزيع الجماعي (Airdrop)',
    navToolbox: 'صندوق أدوات المحافظ',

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

    // Core Modules Navigation
    navDashboard: 'Dashboard & Hub',
    navTokenCreator: 'No-Code Token Creator',
    navThirdweb: 'Thirdweb Full-Stack Suite',
    navSolanaTools: 'Solana SPL Suite (Smithii)',
    navMemeBonding: 'Bonding Curve (Pump.fun)',
    navIde: 'Smart Contract IDE (Remix)',
    navFoundry: 'Foundry Test Suite',
    navTemplates: 'Standard Contract Library',
    navLaunchpad: 'Launchpad & Presales',
    navLiquidity: 'Liquidity Lock & Multi-Sig',
    navStreaming: 'Token Streaming (Sablier)',
    navSecurityAudit: 'Security Scanner & Honeypot',
    navExplorer: 'Contract Explorer & Verify',
    navNodes: 'RPC & Node Infrastructure',
    navWebhooks: 'Webhooks, IPFS & MEV Shield',
    navBatchSender: 'Batch Airdrop Tool',
    navToolbox: 'Web3 Multi-Toolbox',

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
