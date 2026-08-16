import React, { useState } from 'react';
import { 
  Send, 
  UploadCloud, 
  Coins, 
  Zap, 
  ShieldCheck, 
  CheckCircle2, 
  RefreshCw, 
  Copy, 
  Check, 
  Sparkles,
  Layers,
  ArrowRight
} from 'lucide-react';
import { useWeb3 } from '../../context/Web3Context';
import { useLanguage } from '../../context/LanguageContext';

export function BatchSender() {
  const { currentNetwork, balance, addNotification, triggerCelebration } = useWeb3();
  const { lang, t } = useLanguage();

  const [assetType, setAssetType] = useState('native'); // native, token
  const [tokenAddress, setTokenAddress] = useState('0x88921Fa7c4E662b2C8A99a4567B10283749B0112');
  const [recipientsText, setRecipientsText] = useState(
`0x71C8360d84411122a276Ff8a6A75276D3800392A, 1.5
0x384a92c81923485ab89c92134567890abcdef123, 2.0
0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c, 0.75
0xdAC17F958D2ee523a2206206994597C13D831ec7, 3.2
0x1234567890123456789012345678901234567890, 1.0`
  );

  const [isSending, setIsSending] = useState(false);
  const [sentTx, setSentTx] = useState(null);

  // Parse recipients & amounts
  const parsedRecipients = recipientsText
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .map(line => {
      const parts = line.split(/[,\s\t]+/);
      return {
        address: parts[0] || '',
        amount: parseFloat(parts[1]) || 0
      };
    });

  const totalAmount = parsedRecipients.reduce((acc, curr) => acc + curr.amount, 0);
  const totalRecipients = parsedRecipients.length;
  const estimatedGasSaved = totalRecipients > 1 ? `${Math.min(75, totalRecipients * 14)}%` : '0%';

  const handleDisperse = () => {
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      triggerCelebration();
      const mockTx = '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
      setSentTx(mockTx);
      addNotification({
        title: lang === 'ar' ? 'تم التوزيع الجماعي بنجاح!' : 'Batch Disperse Confirmed!',
        message: `Distributed ${totalAmount.toFixed(2)} ${assetType === 'native' ? currentNetwork.symbol : 'Tokens'} to ${totalRecipients} addresses.`,
        txHash: mockTx,
        type: 'success'
      });
    }, 2000);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-400 text-xs font-semibold mb-2">
            <Send className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'أداة الإرسال والتوزيع الجماعي (Disperse Airdrop)' : 'Batch Multi-Sender & Token Disperse'}</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-black text-white">
            {lang === 'ar' ? 'التوزيع الجماعي للتوكنات والعملات' : 'Batch Multi-Sender & Airdrop'}
          </h1>
          <p className="text-xs text-gray-400">
            {lang === 'ar' ? 'أرسل العملات أو التوكنات إلى مئات العناوين في معاملة واحدة ووفر حتى 75% من رسوم الغاز.' : 'Distribute ETH/BNB/SOL or any token to multiple wallets in 1 transaction.'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Form: Inputs & Addresses (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-300 block">1. Select Asset Type</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setAssetType('native')}
                  className={`p-3 rounded-xl border text-start flex items-center gap-2.5 ${
                    assetType === 'native' ? 'bg-rose-500/20 border-rose-500 text-white' : 'bg-white/[0.02] border-white/[0.06] text-gray-400'
                  }`}
                >
                  <Coins className="w-4 h-4 text-rose-400" />
                  <div>
                    <div className="font-bold text-xs">Native Coin ({currentNetwork.symbol})</div>
                    <div className="text-[10px] text-gray-400">Direct wallet transfer</div>
                  </div>
                </button>

                <button
                  onClick={() => setAssetType('token')}
                  className={`p-3 rounded-xl border text-start flex items-center gap-2.5 ${
                    assetType === 'token' ? 'bg-rose-500/20 border-rose-500 text-white' : 'bg-white/[0.02] border-white/[0.06] text-gray-400'
                  }`}
                >
                  <Layers className="w-4 h-4 text-rose-400" />
                  <div>
                    <div className="font-bold text-xs">Custom Token ({currentNetwork.standard})</div>
                    <div className="text-[10px] text-gray-400">ERC20 / BEP20 / SPL / TRC20</div>
                  </div>
                </button>
              </div>
            </div>

            {assetType === 'token' && (
              <div>
                <label className="text-xs text-gray-400 block mb-1">Token Contract Address</label>
                <input
                  type="text"
                  value={tokenAddress}
                  onChange={(e) => setTokenAddress(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] font-mono text-xs text-white"
                />
              </div>
            )}

            {/* Recipients Textarea */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label className="font-bold text-gray-300">2. Recipients & Amounts (Address, Amount)</label>
                <span className="text-[11px] text-gray-500 font-mono">1 address per line</span>
              </div>

              <textarea
                value={recipientsText}
                onChange={(e) => setRecipientsText(e.target.value)}
                rows={8}
                placeholder="0xAddress1, 10&#10;0xAddress2, 25"
                className="w-full p-3.5 rounded-2xl bg-[#04060a] border border-white/[0.1] font-mono text-xs text-gray-200 outline-none focus:border-rose-500"
              />
            </div>
          </div>
        </div>

        {/* Right Summary & Action Box (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-3xl glass-panel border border-rose-500/30 space-y-5">
            <h3 className="font-bold text-sm text-white">{lang === 'ar' ? 'ملخص التوزيع والغاز' : 'Disperse Summary'}</h3>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-400">Total Recipients:</span>
                <span className="font-mono font-bold text-white text-sm">{totalRecipients} Wallets</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Total to Send:</span>
                <span className="font-mono font-bold text-rose-400 text-sm">
                  {totalAmount.toFixed(2)} {assetType === 'native' ? currentNetwork.symbol : 'Tokens'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Estimated Gas Saved:</span>
                <span className="font-mono font-bold text-emerald-400">{estimatedGasSaved}</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300">
              ⚡ Efficient smart contract batches all transfers into 1 atomic EVM transaction.
            </div>

            <button
              onClick={handleDisperse}
              disabled={isSending || totalRecipients === 0}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold text-xs flex items-center justify-center gap-2 hover:opacity-95 shadow-xl shadow-rose-500/20"
            >
              {isSending ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              <span>{lang === 'ar' ? 'بدء إرسال التوزيع الآن' : 'Execute Batch Disperse'}</span>
            </button>

            {sentTx && (
              <div className="p-3 rounded-xl bg-emerald-950/50 border border-emerald-500/30 text-xs space-y-1 animate-fadeUp">
                <div className="text-emerald-400 font-bold">✓ Transaction Confirmed!</div>
                <div className="font-mono text-[10px] text-gray-400 truncate">Tx: {sentTx}</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
