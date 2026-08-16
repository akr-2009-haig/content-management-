import React, { useState } from 'react';
import { 
  SearchCode, 
  Search, 
  CheckCircle2, 
  FileCode, 
  BookOpen, 
  Terminal, 
  ExternalLink, 
  Copy, 
  Check, 
  ShieldCheck, 
  Play, 
  Send, 
  Lock, 
  RefreshCw,
  Sparkles,
  Sliders,
  Layers
} from 'lucide-react';
import { useWeb3 } from '../../context/Web3Context';
import { useLanguage } from '../../context/LanguageContext';
import { MOCK_VERIFIED_CONTRACTS, NETWORKS } from '../../data/mockData';

export function ContractExplorer() {
  const { currentNetwork, address, addNotification, triggerCelebration } = useWeb3();
  const { lang, t } = useLanguage();

  const [searchQuery, setSearchQuery] = useState('0xdAC17F958D2ee523a2206206994597C13D831ec7');
  const [activeContract, setActiveContract] = useState(MOCK_VERIFIED_CONTRACTS[0]);
  const [activeTab, setActiveTab] = useState('code'); // code, read, write, verify
  const [copied, setCopied] = useState(false);

  // Read Inputs State
  const [readInputs, setReadInputs] = useState({
    balanceOf: address
  });
  const [readResults, setReadResults] = useState({
    balanceOf: '54,200.00'
  });

  // Write Inputs State
  const [writeInputs, setWriteInputs] = useState({
    transferTo: '',
    transferAmount: '',
    approveSpender: '',
    approveAmount: '',
    burnAmount: ''
  });

  // Verifier Wizard State
  const [verifyAddress, setVerifyAddress] = useState('0x88921Fa7c4E662b2C8A99a4567B10283749B0112');
  const [verifyCompiler, setVerifyCompiler] = useState('v0.8.24+commit.e11b9ed9');
  const [verifyLicense, setVerifyLicense] = useState('MIT');
  const [verifyCode, setVerifyCode] = useState(MOCK_VERIFIED_CONTRACTS[0].sourceCode);
  const [isVerifying, setIsVerifying] = useState(false);

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    addNotification({ title: 'Copied!', message: 'Copied to clipboard.', type: 'info' });
  };

  const handleExecuteRead = (methodName) => {
    addNotification({
      title: `Query: ${methodName}()`,
      message: `Returned response: ${readResults[methodName] || 'Query Success'}`,
      type: 'info'
    });
  };

  const handleExecuteWrite = (methodName) => {
    const mockTx = '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
    triggerCelebration();
    addNotification({
      title: `Transaction Broadcasted: ${methodName}()`,
      message: `Executed successfully on ${currentNetwork.name}`,
      txHash: mockTx,
      type: 'success'
    });
  };

  const handleVerifySubmit = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      triggerCelebration();
      setActiveTab('code');
      addNotification({
        title: lang === 'ar' ? 'تم التحقق من العقد الذكي بنجاح!' : 'Smart Contract Verified Successfully!',
        message: `Contract ${verifyAddress.substring(0, 10)}... is now officially verified on explorer!`,
        type: 'success'
      });
    }, 1800);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 text-xs font-semibold mb-2">
            <SearchCode className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'مستكشف البلوكشين والتحقق والتفاعل (Etherscan Style)' : 'Multi-Chain Explorer, Verifier & ABI Interaction'}</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-black text-white">
            {lang === 'ar' ? 'مستكشف وأداة التحقق من العقود' : 'Contract Explorer & Verifier'}
          </h1>
          <p className="text-xs text-gray-400">
            {lang === 'ar' ? 'تحقق من الكود المصدري، واقرأ ونفذ دوال العقود الذكية مباشرة عبر المحفظة.' : 'Verify smart contract bytecode, read on-chain state, and execute write transactions.'}
          </p>
        </div>

        {/* Search Bar */}
        <div className="flex items-center gap-2 w-full md:w-96">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gray-400 absolute start-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Address / Tx / Token..."
              className="w-full ps-9 pe-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-xs font-mono text-white outline-none focus:border-indigo-500"
            />
          </div>
          <button className="px-4 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-600 font-bold text-xs text-white transition-colors">
            Search
          </button>
        </div>
      </div>

      {/* Contract Profile Card */}
      <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <FileCode className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-white">{activeContract.name}</h2>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-mono font-bold border border-emerald-500/30 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified Exact Match</span>
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-gray-400 mt-1">
                <span>{activeContract.address}</span>
                <button onClick={() => handleCopy(activeContract.address)} className="hover:text-white">
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 text-xs font-mono">
            <div className="px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <span className="text-gray-400 block text-[10px]">Compiler:</span>
              <span className="text-white font-bold">{activeContract.compiler}</span>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <span className="text-gray-400 block text-[10px]">License:</span>
              <span className="text-indigo-400 font-bold">{activeContract.license}</span>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <span className="text-gray-400 block text-[10px]">Transactions:</span>
              <span className="text-cyber-cyan font-bold">{activeContract.txCount}</span>
            </div>
          </div>
        </div>

        {/* Explorer Tabs */}
        <div className="flex items-center gap-2 border-t border-white/[0.08] pt-4 text-xs font-semibold">
          {[
            { id: 'code', label: lang === 'ar' ? 'كود العقد الذكي (Code)' : 'Contract Code' },
            { id: 'read', label: lang === 'ar' ? 'قراءة من العقد (Read)' : 'Read Contract' },
            { id: 'write', label: lang === 'ar' ? 'كتابة وتنفيذ (Write)' : 'Write Contract' },
            { id: 'verify', label: lang === 'ar' ? 'التحقق من كود جديد (Verify)' : 'Verify & Publish' }
          ].map(tb => (
            <button
              key={tb.id}
              onClick={() => setActiveTab(tb.id)}
              className={`px-4 py-2 rounded-xl transition-colors ${
                activeTab === tb.id
                  ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40'
                  : 'text-gray-400 hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              {tb.label}
            </button>
          ))}
        </div>
      </div>

      {/* SUB-VIEW 1: CODE TAB */}
      {activeTab === 'code' && (
        <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-gray-300">File 1 of 1: {activeContract.name}.sol</span>
            <button
              onClick={() => handleCopy(activeContract.sourceCode)}
              className="px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-xs text-cyber-cyan flex items-center gap-1.5"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Source'}</span>
            </button>
          </div>

          <pre className="p-4 rounded-2xl bg-[#04060a] border border-white/[0.06] font-mono text-[11px] text-gray-300 overflow-x-auto max-h-[500px] leading-relaxed">
            <code>{activeContract.sourceCode}</code>
          </pre>
        </div>
      )}

      {/* SUB-VIEW 2: READ CONTRACT TAB */}
      {activeTab === 'read' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-300">
            💡 {lang === 'ar' ? 'دوال القراءة المجانية (View/Pure) لا تتطلب غاز أو توقيع محفظة.' : 'Read functions query live on-chain state with zero gas fees.'}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeContract.readMethods.map((m, idx) => (
              <div key={idx} className="p-4 rounded-2xl glass-card border border-white/[0.08] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-xs text-cyber-cyan">{idx + 1}. {m.name}</span>
                  <button
                    onClick={() => handleExecuteRead(m.name)}
                    className="px-3 py-1 rounded-lg bg-cyber-cyan/15 hover:bg-cyber-cyan/25 text-cyber-cyan font-bold text-xs font-mono"
                  >
                    Query
                  </button>
                </div>

                {m.inputs.length > 0 && (
                  <div className="space-y-1.5">
                    {m.inputs.map((inp, i) => (
                      <input
                        key={i}
                        type="text"
                        placeholder={`${inp.type} ${inp.name}`}
                        value={readInputs[m.name] || ''}
                        onChange={(e) => setReadInputs({ ...readInputs, [m.name]: e.target.value })}
                        className="w-full px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] text-xs font-mono text-white outline-none"
                      />
                    ))}
                  </div>
                )}

                <div className="p-2.5 rounded-xl bg-black/40 border border-white/[0.04] font-mono text-xs text-gray-300">
                  <span className="text-gray-500 text-[10px] block">Response ({m.outputs[0]?.type}):</span>
                  <span className="text-emerald-400 font-bold">{m.outputs[0]?.value || readResults[m.name] || 'None'}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-VIEW 3: WRITE CONTRACT TAB */}
      {activeTab === 'write' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300">
            ⚡ {lang === 'ar' ? 'دوال الكتابة تتطلب توقيع المعاملة ودفع رسوم الغاز من محفظتك المتصلة.' : 'Write functions modify on-chain state and require wallet signature and gas.'}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeContract.writeMethods.map((m, idx) => (
              <div key={idx} className="p-4 rounded-2xl glass-card border border-white/[0.08] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-xs text-amber-400">{idx + 1}. {m.name}</span>
                  <button
                    onClick={() => handleExecuteWrite(m.name)}
                    className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-black font-bold text-xs flex items-center gap-1 shadow-lg shadow-amber-500/20"
                  >
                    <Send className="w-3 h-3" />
                    <span>Write</span>
                  </button>
                </div>

                {m.inputs.length > 0 ? (
                  <div className="space-y-2">
                    {m.inputs.map((inp, i) => (
                      <input
                        key={i}
                        type="text"
                        placeholder={`${inp.type} ${inp.name}`}
                        className="w-full px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] text-xs font-mono text-white outline-none"
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-[11px] text-gray-500 font-mono">No parameters required.</div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-VIEW 4: VERIFY & PUBLISH CONTRACT */}
      {activeTab === 'verify' && (
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-4">
            <h2 className="text-lg font-bold text-white">{lang === 'ar' ? 'التحقق من الكود المصدري للعقد' : 'Verify & Publish Contract Source Code'}</h2>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-gray-400 block mb-1">Contract Address to Verify</label>
                <input
                  type="text"
                  value={verifyAddress}
                  onChange={(e) => setVerifyAddress(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] font-mono text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-400 block mb-1">Compiler Version</label>
                  <select
                    value={verifyCompiler}
                    onChange={(e) => setVerifyCompiler(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white font-mono"
                  >
                    <option value="v0.8.24+commit.e11b9ed9" className="bg-[#090d16]">v0.8.24</option>
                    <option value="v0.8.20+commit.a1b79de6" className="bg-[#090d16]">v0.8.20</option>
                    <option value="v0.8.19+commit.7dd6665e" className="bg-[#090d16]">v0.8.19</option>
                  </select>
                </div>

                <div>
                  <label className="text-gray-400 block mb-1">Open Source License Type</label>
                  <select
                    value={verifyLicense}
                    onChange={(e) => setVerifyLicense(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white font-mono"
                  >
                    <option value="MIT" className="bg-[#090d16]">MIT License</option>
                    <option value="GPL-3.0" className="bg-[#090d16]">GNU GPL v3.0</option>
                    <option value="Apache-2.0" className="bg-[#090d16]">Apache 2.0</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-gray-400 block mb-1">Solidity Contract Source Code</label>
                <textarea
                  value={verifyCode}
                  onChange={(e) => setVerifyCode(e.target.value)}
                  rows={8}
                  className="w-full p-3 rounded-xl bg-[#04060a] border border-white/[0.1] font-mono text-[11px] text-gray-300 leading-relaxed outline-none"
                />
              </div>

              <button
                onClick={handleVerifySubmit}
                disabled={isVerifying}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyber-cyan text-black font-bold text-xs flex items-center justify-center gap-2 shadow-xl hover:opacity-95"
              >
                {isVerifying ? <RefreshCw className="w-4 h-4 animate-spin text-black" /> : <ShieldCheck className="w-4 h-4 text-black" />}
                <span>{lang === 'ar' ? 'التحقق ومطابقة الكود على البلوكشين' : 'Verify & Publish on Explorer'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
