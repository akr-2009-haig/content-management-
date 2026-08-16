import React, { useState } from 'react';
import { 
  Wallet, 
  X, 
  Coins, 
  Sparkles, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Copy, 
  Check, 
  ExternalLink, 
  History, 
  ShieldCheck, 
  Send, 
  QrCode, 
  CheckCircle2, 
  RefreshCw,
  Search
} from 'lucide-react';
import { useWeb3 } from '../../context/Web3Context';
import { useLanguage } from '../../context/LanguageContext';

export function WalletPortfolioModal({ isOpen, onClose }) {
  const { currentNetwork, address, balance, addNotification, triggerCelebration } = useWeb3();
  const { lang, t } = useLanguage();

  const [activeTab, setActiveTab] = useState('assets'); // assets, nfts, history, send
  const [copied, setCopied] = useState(false);

  // Send Token Sub-Modal State
  const [sendRecipient, setSendRecipient] = useState('');
  const [sendAmount, setSendAmount] = useState('');
  const [selectedAsset, setSelectedAsset] = useState('ETH');
  const [isSending, setIsSending] = useState(false);

  if (!isOpen) return null;

  const tokenAssets = [
    { symbol: currentNetwork.symbol, name: currentNetwork.name, balance: balance, usdValue: `$${(parseFloat(balance || 0) * 2850).toLocaleString()}`, change: '+3.4%', icon: currentNetwork.icon },
    { symbol: 'USDT', name: 'Tether USD', balance: '12,450.00', usdValue: '$12,450.00', change: '0.0%', icon: '💵' },
    { symbol: 'USDC', name: 'USD Coin', balance: '8,200.00', usdValue: '$8,200.00', change: '0.0%', icon: '🔵' },
    { symbol: 'AQT', name: 'Aether Quantum Token', balance: '250,000.00', usdValue: '$3,850.00', change: '+14.8%', icon: '⚡' },
    { symbol: 'UNI', name: 'Uniswap Protocol', balance: '420.00', usdValue: '$3,234.00', change: '-1.2%', icon: '🦄' }
  ];

  const nftAssets = [
    { id: '#001', name: 'Aether Genesis Cyber Agent', collection: 'Aether Genesis', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&auto=format&fit=crop&q=80', floor: '1.45 ETH' },
    { id: '#042', name: 'Quantum Neural Avatar #42', collection: 'Quantum Avatars', image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=400&auto=format&fit=crop&q=80', floor: '0.88 ETH' },
    { id: '#128', name: 'Cyberpunk Sentinel #128', collection: 'Cyber Sentinels', image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=400&auto=format&fit=crop&q=80', floor: '0.62 ETH' }
  ];

  const transactionHistory = [
    { id: '1', action: 'Smart Contract Deploy', details: 'StandardToken (AST)', amount: '-0.008 ETH', status: 'Success', time: '10m ago', txHash: '0x99a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0' },
    { id: '2', action: 'DEX Swap', details: '1.5 ETH → 4,275 USDT', amount: '-1.50 ETH', status: 'Success', time: '2h ago', txHash: '0x384a92c81923485ab89c92134567890abcdef123' },
    { id: '3', action: 'Claim Vesting', details: 'Aether Team Vesting Vault', amount: '+12,500 AQT', status: 'Success', time: '1d ago', txHash: '0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c' },
    { id: '4', action: 'NFT Mint', details: 'Aether Genesis #001', amount: '-0.05 ETH', status: 'Success', time: '2d ago', txHash: '0xdAC17F958D2ee523a2206206994597C13D831ec7' }
  ];

  const totalPortfolioUSD = '$61,856.50';

  const handleCopy = () => {
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    addNotification({ title: 'Address Copied', message: 'Wallet address copied to clipboard.', type: 'info' });
  };

  const handleSendToken = (e) => {
    e.preventDefault();
    if (!sendRecipient || !sendAmount) return;
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      triggerCelebration();
      const mockTx = '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
      addNotification({
        title: 'Transfer Completed!',
        message: `Sent ${sendAmount} ${selectedAsset} to ${sendRecipient.substring(0, 8)}...`,
        txHash: mockTx,
        type: 'success'
      });
      setActiveTab('assets');
      setSendRecipient('');
      setSendAmount('');
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="relative w-full max-w-2xl rounded-3xl glass-panel border border-white/[0.1] p-6 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto animate-fadeUp">
        {/* Header & Balance */}
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400 font-mono">Connected Portfolio</span>
              <button
                onClick={handleCopy}
                className="px-2 py-0.5 rounded bg-white/[0.04] hover:bg-white/[0.08] text-[11px] font-mono text-cyber-cyan flex items-center gap-1"
              >
                <span>{address.substring(0, 8)}...{address.substring(address.length - 4)}</span>
                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              </button>
            </div>
            <div className="text-3xl font-black font-mono text-white tracking-tight">{totalPortfolioUSD}</div>
            <span className="text-xs text-emerald-400 font-semibold font-mono">+8.4% total 24h PnL</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('send')}
              className="px-3 py-1.5 rounded-xl bg-cyber-cyan text-black font-bold text-xs flex items-center gap-1 hover:opacity-90 shadow-lg shadow-cyber-cyan/20"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex p-1 rounded-2xl bg-white/[0.04] border border-white/[0.08] text-xs font-semibold">
          {[
            { id: 'assets', label: 'Tokens & Coins', icon: Coins },
            { id: 'nfts', label: 'NFT Gallery', icon: Sparkles },
            { id: 'history', label: 'Activity History', icon: History }
          ].map(tb => {
            const Icon = tb.icon;
            return (
              <button
                key={tb.id}
                onClick={() => setActiveTab(tb.id)}
                className={`flex-1 py-2 rounded-xl flex items-center justify-center gap-1.5 transition-colors ${
                  activeTab === tb.id
                    ? 'bg-cyber-cyan/20 text-cyber-cyan font-bold border border-cyber-cyan/30'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tb.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: TOKENS & ASSETS */}
        {activeTab === 'assets' && (
          <div className="space-y-2.5">
            {tokenAssets.map((ast) => (
              <div key={ast.symbol} className="p-3.5 rounded-2xl glass-card border border-white/[0.08] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{ast.icon}</span>
                  <div>
                    <div className="font-bold text-sm text-white">{ast.name}</div>
                    <div className="text-xs text-gray-400 font-mono">{ast.balance} {ast.symbol}</div>
                  </div>
                </div>

                <div className="text-end">
                  <div className="font-mono font-bold text-sm text-white">{ast.usdValue}</div>
                  <span className={`text-[11px] font-mono ${ast.change.startsWith('+') ? 'text-emerald-400' : 'text-gray-400'}`}>
                    {ast.change}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 2: NFT GALLERY */}
        {activeTab === 'nfts' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {nftAssets.map((nft) => (
              <div key={nft.id} className="rounded-2xl glass-card border border-white/[0.08] overflow-hidden group space-y-2 pb-3">
                <img src={nft.image} alt={nft.name} className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="px-3">
                  <div className="text-[10px] text-cyber-cyan font-mono">{nft.collection}</div>
                  <div className="font-bold text-xs text-white truncate">{nft.name}</div>
                  <div className="flex justify-between items-center text-[10px] text-gray-400 font-mono pt-1">
                    <span>Floor Price:</span>
                    <span className="text-emerald-400 font-bold">{nft.floor}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: ACTIVITY HISTORY */}
        {activeTab === 'history' && (
          <div className="space-y-2 max-h-72 overflow-y-auto pr-0.5">
            {transactionHistory.map((tx) => (
              <div key={tx.id} className="p-3 rounded-2xl glass-card border border-white/[0.08] flex items-center justify-between text-xs font-mono">
                <div>
                  <div className="font-bold text-white text-xs">{tx.action}</div>
                  <div className="text-[11px] text-gray-400">{tx.details}</div>
                </div>

                <div className="text-end">
                  <div className={`font-bold ${tx.amount.startsWith('+') ? 'text-emerald-400' : 'text-gray-200'}`}>
                    {tx.amount}
                  </div>
                  <div className="text-[10px] text-gray-500">{tx.time}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 4: SEND TOKEN FORM */}
        {activeTab === 'send' && (
          <form onSubmit={handleSendToken} className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-4 text-xs">
            <h4 className="font-bold text-white text-sm">Send Crypto / Tokens</h4>

            <div>
              <label className="text-gray-400 block mb-1">Select Asset</label>
              <select
                value={selectedAsset}
                onChange={(e) => setSelectedAsset(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white font-mono"
              >
                {tokenAssets.map(a => (
                  <option key={a.symbol} value={a.symbol} className="bg-[#090d16]">
                    {a.name} ({a.balance} {a.symbol})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-gray-400 block mb-1">Recipient Address (0x...)</label>
              <input
                type="text"
                value={sendRecipient}
                onChange={(e) => setSendRecipient(e.target.value)}
                placeholder="0xRecipientAddress..."
                className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] font-mono text-white outline-none"
                required
              />
            </div>

            <div>
              <label className="text-gray-400 block mb-1">Amount to Transfer</label>
              <input
                type="number"
                value={sendAmount}
                onChange={(e) => setSendAmount(e.target.value)}
                placeholder="0.0"
                step="any"
                className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] font-mono text-white outline-none"
                required
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="submit"
                disabled={isSending}
                className="flex-1 py-3 rounded-xl bg-cyber-cyan text-black font-bold text-xs flex items-center justify-center gap-1.5 hover:opacity-90"
              >
                {isSending ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                <span>Confirm & Send on Chain</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('assets')}
                className="px-4 py-3 rounded-xl bg-white/[0.05] text-gray-300 text-xs font-semibold"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
