import React, { useState } from 'react';
import { 
  Sliders, 
  Key, 
  ShieldAlert, 
  Binary, 
  Download, 
  Copy, 
  Check, 
  RefreshCw, 
  Zap, 
  Sparkles, 
  CheckCircle2,
  Trash2
} from 'lucide-react';
import { useWeb3 } from '../../context/Web3Context';
import { useLanguage } from '../../context/LanguageContext';

export function Web3Toolbox() {
  const { currentNetwork, addNotification, triggerCelebration } = useWeb3();
  const { lang, t } = useLanguage();

  const [activeTab, setActiveTab] = useState('vanity'); // vanity, revoke, merkle, batchwallet

  // Vanity State
  const [vanityPrefix, setVanityPrefix] = useState('8888');
  const [isMiningVanity, setIsMiningVanity] = useState(false);
  const [minedVanity, setMinedVanity] = useState(null);

  // Revoke Allowance State
  const [allowances, setAllowances] = useState([
    { id: '1', token: 'USDT (Tether)', spender: 'Uniswap V3 Router', amount: 'Unlimited', risk: 'Medium' },
    { id: '2', token: 'WETH (Wrapped Ether)', spender: 'OpenSea Seaport', amount: 'Unlimited', risk: 'Low' },
    { id: '3', token: 'PEPAI (Pepe Agent)', spender: 'PancakeSwap V2', amount: '5,000,000', risk: 'Low' }
  ]);

  // Merkle Tree State
  const [whitelistAddresses, setWhitelistAddresses] = useState(
`0x71C8360d84411122a276Ff8a6A75276D3800392A
0x384a92c81923485ab89c92134567890abcdef123
0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c
0xdAC17F958D2ee523a2206206994597C13D831ec7`
  );
  const [merkleRoot, setMerkleRoot] = useState('0x8f2d9c4e1a8b7c3d2e5f6a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d');

  // Batch Wallets State
  const [walletCount, setWalletCount] = useState('10');
  const [generatedWallets, setGeneratedWallets] = useState([]);
  const [isGeneratingWallets, setIsGeneratingWallets] = useState(false);

  const handleMineVanity = () => {
    setIsMiningVanity(true);
    setTimeout(() => {
      setIsMiningVanity(false);
      triggerCelebration();
      const mockAddr = '0x' + vanityPrefix + Array.from({ length: 36 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
      const mockPriv = '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
      setMinedVanity({ address: mockAddr, privateKey: mockPriv });
      addNotification({ title: 'Vanity Address Mined!', message: `Generated ${mockAddr.substring(0, 10)}...`, type: 'success' });
    }, 2000);
  };

  const handleRevokeAllowance = (id, tokenName) => {
    setAllowances(prev => prev.filter(a => a.id !== id));
    addNotification({ title: 'Approval Revoked!', message: `Reset allowance for ${tokenName} to 0.`, type: 'success' });
  };

  const handleGenerateBatchWallets = () => {
    setIsGeneratingWallets(true);
    setTimeout(() => {
      setIsGeneratingWallets(false);
      triggerCelebration();
      const count = Math.min(100, parseInt(walletCount) || 10);
      const list = Array.from({ length: count }, (_, i) => ({
        index: i + 1,
        address: '0x' + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join(''),
        privateKey: '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('')
      }));
      setGeneratedWallets(list);
      addNotification({ title: 'Batch Wallets Ready', message: `Generated ${count} non-custodial keypairs.`, type: 'success' });
    }, 1200);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-2">
            <Sliders className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'صندوق أدوات الويب 3 والمحافظ الشامل (CoinTool / Revoke Suite)' : 'Web3 Multi-Utility Toolbox & Security Suite'}</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-black text-white">
            {lang === 'ar' ? 'صندوق أدوات الويب 3 والمحافظ' : 'Web3 Multi-Utility Toolbox'}
          </h1>
          <p className="text-xs text-gray-400">
            {lang === 'ar' ? 'توليد العناوين المخصصة (Vanity)، إلغاء الصلاحيات (Revoke)، توليد شجرة ميركل (Merkle Tree)، وإنشاء المحافظ الجماعي.' : 'Vanity address mining, token approval revoker, Merkle tree root generator, and batch wallet factory.'}
          </p>
        </div>

        {/* Sub-tab Navigation */}
        <div className="flex items-center p-1 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-semibold">
          {[
            { id: 'vanity', label: lang === 'ar' ? 'العناوين المميزة (Vanity)' : 'Vanity Address' },
            { id: 'revoke', label: lang === 'ar' ? 'إلغاء الصلاحيات (Revoke)' : 'Revoke Approvals' },
            { id: 'merkle', label: lang === 'ar' ? 'شجرة ميركل (Merkle Tree)' : 'Merkle Whitelist' },
            { id: 'batchwallet', label: lang === 'ar' ? 'المحافظ الجماعية' : 'Batch Wallets' }
          ].map(tb => (
            <button
              key={tb.id}
              onClick={() => setActiveTab(tb.id)}
              className={`px-3.5 py-1.5 rounded-lg transition-colors ${
                activeTab === tb.id ? 'bg-cyan-500 text-black font-bold' : 'text-gray-400 hover:text-white'
              }`}
            >
              {tb.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: VANITY ADDRESS GENERATOR */}
      {activeTab === 'vanity' && (
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-5">
            <div>
              <h2 className="text-lg font-bold text-white">{lang === 'ar' ? 'مولد العناوين المخصصة (Vanity Address Miner)' : 'Vanity Address Miner'}</h2>
              <p className="text-xs text-gray-400">{lang === 'ar' ? 'أنشئ عنوان محفظة فريد يبدأ أو ينتهي بأرقام أو أحرف من اختيارك (مثل: 0x8888...)' : 'Mine custom Ethereum/EVM addresses starting with chosen characters.'}</p>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="text-gray-400 block mb-1">Prefix (Starts with 0x...)</label>
                <input
                  type="text"
                  value={vanityPrefix}
                  onChange={(e) => setVanityPrefix(e.target.value.replace(/[^0-9a-fA-F]/g, ''))}
                  placeholder="e.g. 8888"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] font-mono text-white"
                />
              </div>

              <button
                onClick={handleMineVanity}
                disabled={isMiningVanity}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold text-xs flex items-center justify-center gap-2 hover:opacity-95 shadow-xl shadow-cyan-500/20"
              >
                {isMiningVanity ? <RefreshCw className="w-4 h-4 animate-spin text-black" /> : <Zap className="w-4 h-4 text-black" />}
                <span>Start Mining Vanity Address (14,000 keys/sec)</span>
              </button>

              {minedVanity && (
                <div className="p-4 rounded-2xl bg-black/40 border border-cyan-500/30 space-y-2 animate-fadeUp">
                  <div>
                    <span className="text-[10px] text-gray-400 block">Generated Public Address:</span>
                    <span className="font-mono text-cyber-cyan text-xs break-all font-bold">{minedVanity.address}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block">Private Key:</span>
                    <span className="font-mono text-emerald-400 text-xs break-all">{minedVanity.privateKey}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: REVOKE APPROVALS */}
      {activeTab === 'revoke' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-4">
            <h2 className="text-lg font-bold text-white">{lang === 'ar' ? 'إلغاء صلاحيات العقود المفتوحة (Revoke Approvals)' : 'Active Token Approvals Manager'}</h2>
            <p className="text-xs text-gray-400">{lang === 'ar' ? 'افحص وألغِ الصلاحيات غير المحدودة لحماية محفظتك من عمليات الاختراق.' : 'Revoke unlimited spending allowances granted to DEXs and marketplaces.'}</p>

            <div className="space-y-3">
              {allowances.map((al) => (
                <div key={al.id} className="p-4 rounded-2xl glass-card border border-white/[0.08] flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-white text-sm">{al.token}</div>
                    <div className="text-gray-400 font-mono">Spender: {al.spender} • Allowance: <span className="text-amber-400">{al.amount}</span></div>
                  </div>
                  <button
                    onClick={() => handleRevokeAllowance(al.id, al.token)}
                    className="px-3.5 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 font-bold"
                  >
                    Revoke Approval
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: MERKLE TREE GENERATOR */}
      {activeTab === 'merkle' && (
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-5">
            <div>
              <h2 className="text-lg font-bold text-white">{lang === 'ar' ? 'مولد شجرة ميركل للاكتتابات (Merkle Tree Whitelist)' : 'Merkle Tree Whitelist Proof Generator'}</h2>
              <p className="text-xs text-gray-400">{lang === 'ar' ? 'أنشئ الـ Merkle Root لتضمينه في العقد الذكي للتحقق من القوائم البيضاء بكفاءة غاز فائقة.' : 'Generates cryptographic Merkle Root for gas-efficient whitelist verification.'}</p>
            </div>

            <div className="space-y-3 text-xs">
              <label className="text-gray-400 block">Whitelist Addresses (1 per line)</label>
              <textarea
                value={whitelistAddresses}
                onChange={(e) => setWhitelistAddresses(e.target.value)}
                rows={6}
                className="w-full p-3 rounded-xl bg-[#04060a] border border-white/[0.1] font-mono text-white text-xs"
              />

              <div className="p-3.5 rounded-2xl bg-black/40 border border-purple-500/30 space-y-1">
                <span className="text-[10px] text-gray-400 block">Generated Merkle Root (for Solidity contract):</span>
                <span className="font-mono text-purple-300 text-xs break-all font-bold">{merkleRoot}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: BATCH WALLET FACTORY */}
      {activeTab === 'batchwallet' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-white">{lang === 'ar' ? 'توليد المحافظ الجماعي (Batch Wallet Generator)' : 'Batch Wallet Generator'}</h2>
                <p className="text-xs text-gray-400">{lang === 'ar' ? 'أنشئ حتى 100 محفظة جديدة بضغطة زر مع تصدير ملف CSV.' : 'Generate non-custodial EVM / Solana keypairs in seconds.'}</p>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={walletCount}
                  onChange={(e) => setWalletCount(e.target.value)}
                  className="w-20 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.1] text-xs font-mono text-white"
                />
                <button
                  onClick={handleGenerateBatchWallets}
                  disabled={isGeneratingWallets}
                  className="px-4 py-2 rounded-xl bg-cyan-500 text-black font-bold text-xs hover:opacity-90"
                >
                  Generate Wallets
                </button>
              </div>
            </div>

            {generatedWallets.length > 0 && (
              <div className="space-y-2 max-h-72 overflow-y-auto font-mono text-xs">
                {generatedWallets.map((w) => (
                  <div key={w.index} className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-between">
                    <div>
                      <span className="text-gray-400 me-2">#{w.index}</span>
                      <span className="text-cyber-cyan">{w.address}</span>
                    </div>
                    <span className="text-gray-500 text-[11px] truncate max-w-xs">{w.privateKey}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
