import React, { useState } from 'react';
import { 
  BookOpen, 
  Search, 
  ShieldCheck, 
  Layers, 
  Copy, 
  Check, 
  ExternalLink, 
  Code2, 
  Zap, 
  Flame, 
  ArrowRight,
  Sliders,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { useWeb3 } from '../../context/Web3Context';
import { useLanguage } from '../../context/LanguageContext';
import { CONTRACT_TEMPLATES } from '../../data/mockData';

export function ContractLibrary() {
  const { setActiveTab, addNotification, triggerCelebration, currentNetwork } = useWeb3();
  const { lang } = useLanguage();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModalTemplate, setActiveModalTemplate] = useState(null);
  const [copied, setCopied] = useState(false);

  const categories = ['All', 'Tokens', 'NFTs', 'DeFi', 'Governance'];

  const filteredTemplates = CONTRACT_TEMPLATES.filter(tpl => {
    const matchesCat = selectedCategory === 'All' || tpl.category === selectedCategory;
    const matchesSearch = tpl.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tpl.titleAr.includes(searchQuery) ||
                          tpl.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  const handleCopyCode = (code) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    addNotification({
      title: lang === 'ar' ? 'تم نسخ الكود!' : 'Code Copied!',
      message: 'Contract code copied to clipboard.',
      type: 'info'
    });
  };

  const handleDeployDirectly = (tpl) => {
    setActiveModalTemplate(null);
    triggerCelebration();
    const mockTx = '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
    addNotification({
      title: lang === 'ar' ? 'تم نشر القالب بنجاح!' : 'Template Deployed Successfully!',
      message: `${tpl.title} deployed on ${currentNetwork.name}`,
      txHash: mockTx,
      type: 'success'
    });
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'مكتبة المعايير والعقود المؤمّنة (OpenZeppelin & Thirdweb)' : 'Audited Modular Contract Standards'}</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-black text-white">
            {lang === 'ar' ? 'مكتبة العقود والمعايير الجاهزة' : 'Standard Smart Contract Library'}
          </h1>
          <p className="text-xs text-gray-400">
            {lang === 'ar' ? 'قوالب جاهزة ومفحوصة أمنياً للعملات المستقرة، المجموعات الرقمية، أحواض العوائد، وحوكمة الـ DAOs.' : 'Production-tested smart contracts with instant deployment, security audits, and IDE integration.'}
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-gray-400 absolute start-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={lang === 'ar' ? 'ابحث في القوالب والمعايير...' : 'Search contract templates...'}
            className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-xs text-white outline-none focus:border-cyber-cyan font-sans"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              selectedCategory === cat
                ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 shadow-lg shadow-emerald-500/10'
                : 'bg-white/[0.03] border border-white/[0.06] text-gray-400 hover:text-white hover:bg-white/[0.06]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((tpl) => (
          <div
            key={tpl.id}
            className="p-5 rounded-2xl glass-card border border-white/[0.08] hover:border-emerald-500/40 flex flex-col justify-between space-y-4 group transition-all duration-300 hover:-translate-y-1"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {tpl.category}
                </span>
                <span className="text-[10px] font-mono text-gray-400 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Audit {tpl.securityScore}</span>
                </span>
              </div>

              <h3 className="font-bold text-sm text-white group-hover:text-emerald-300 transition-colors">
                {lang === 'ar' ? tpl.titleAr : tpl.title}
              </h3>

              <p className="text-xs text-gray-400 leading-relaxed line-clamp-3">
                {lang === 'ar' ? tpl.descriptionAr : tpl.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {tpl.tags.map((tag, idx) => (
                  <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-white/[0.04] text-gray-300 font-mono">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
              <button
                onClick={() => setActiveModalTemplate(tpl)}
                className="flex-1 py-2 px-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-gray-300 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Code2 className="w-3.5 h-3.5 text-cyber-cyan" />
                <span>{lang === 'ar' ? 'معاينة وتخصيص' : 'Inspect & Tune'}</span>
              </button>

              <button
                onClick={() => handleDeployDirectly(tpl)}
                className="py-2 px-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center gap-1 transition-colors"
              >
                <Zap className="w-3.5 h-3.5 text-emerald-400" />
                <span>{lang === 'ar' ? 'نشر' : 'Deploy'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Template Detailed Modal & Code Viewer */}
      {activeModalTemplate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-3xl rounded-3xl glass-panel border border-white/[0.1] p-6 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto animate-fadeUp">
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 text-[10px] font-mono font-bold">
                    {activeModalTemplate.category}
                  </span>
                  <span className="text-[11px] text-gray-400 font-mono">
                    Estimated Gas: {activeModalTemplate.gasCost}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-white">
                  {lang === 'ar' ? activeModalTemplate.titleAr : activeModalTemplate.title}
                </h2>
              </div>

              <button
                onClick={() => setActiveModalTemplate(null)}
                className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-gray-300 leading-relaxed">
              {lang === 'ar' ? activeModalTemplate.descriptionAr : activeModalTemplate.description}
            </p>

            {/* Code Block */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-gray-400">
                <span>Solidity Source Code</span>
                <button
                  onClick={() => handleCopyCode(activeModalTemplate.code)}
                  className="px-2.5 py-1 rounded bg-white/[0.05] hover:bg-white/[0.1] text-cyber-cyan flex items-center gap-1"
                >
                  {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <pre className="p-4 rounded-xl bg-[#04060a] border border-white/[0.06] text-[11px] font-mono text-gray-300 overflow-x-auto max-h-72 leading-relaxed">
                <code>{activeModalTemplate.code}</code>
              </pre>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => handleDeployDirectly(activeModalTemplate)}
                className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-cyber-cyan text-black font-bold text-xs flex items-center justify-center gap-2 hover:opacity-95 shadow-xl shadow-emerald-500/20"
              >
                <Zap className="w-4 h-4 text-black" />
                <span>{lang === 'ar' ? 'نشر هذا العقد فورياً' : 'Deploy This Contract Now'}</span>
              </button>

              <button
                onClick={() => {
                  setActiveModalTemplate(null);
                  setActiveTab('ide');
                }}
                className="py-3 px-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.1] text-white font-bold text-xs flex items-center gap-2"
              >
                <Code2 className="w-4 h-4 text-cyber-cyan" />
                <span>{lang === 'ar' ? 'فتح وتعديل في محرر الـ IDE' : 'Open in Web IDE'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
