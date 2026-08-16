import React, { useState } from 'react';
import { 
  Radio, 
  UploadCloud, 
  ShieldAlert, 
  ShieldCheck, 
  Server, 
  ExternalLink, 
  Copy, 
  Check, 
  Plus, 
  Zap, 
  RefreshCw, 
  CheckCircle2, 
  Send,
  FileJson
} from 'lucide-react';
import { useWeb3 } from '../../context/Web3Context';
import { useLanguage } from '../../context/LanguageContext';

export function WebhooksIpfsHub() {
  const { currentNetwork, addNotification, triggerCelebration } = useWeb3();
  const { lang, t } = useLanguage();

  const [activeTab, setActiveTab] = useState('webhooks'); // webhooks, ipfs, mev
  
  // Webhooks State
  const [webhookUrl, setWebhookUrl] = useState('https://api.mycompany.com/webhooks/onchain-events');
  const [eventType, setEventType] = useState('ADDRESS_ACTIVITY');
  const [isTestingWebhook, setIsTestingWebhook] = useState(false);
  const [testResponse, setTestResponse] = useState(null);

  // IPFS State
  const [pinnedFiles, setPinnedFiles] = useState([
    { id: 1, name: 'nft_metadata_collection.json', cid: 'QmZ4tDuvesekSs4qM5ZBKpXiZGun7S2CYtEZRB3DYXkjGx', size: '14.2 KB', date: '2026-08-15' },
    { id: 2, name: 'cyber_agent_avatar_4k.png', cid: 'QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco', size: '2.4 MB', date: '2026-08-12' }
  ]);
  const [isUploadingIpfs, setIsUploadingIpfs] = useState(false);

  // MEV Protection State
  const [mevShieldEnabled, setMevShieldEnabled] = useState(true);

  const handleTestWebhook = () => {
    setIsTestingWebhook(true);
    setTimeout(() => {
      setIsTestingWebhook(false);
      setTestResponse({
        status: 200,
        latency: '18ms',
        payload: {
          event: eventType,
          network: currentNetwork.name,
          blockNumber: 19482091,
          txHash: '0x99a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0',
          from: '0x71C8360d84411122a276Ff8a6A75276D3800392A',
          value: '1.5 ETH'
        }
      });
      addNotification({ title: 'Webhook Ping 200 OK', message: 'Payload delivered successfully to endpoint.', type: 'success' });
    }, 1000);
  };

  const handleUploadIpfs = () => {
    setIsUploadingIpfs(true);
    setTimeout(() => {
      setIsUploadingIpfs(false);
      triggerCelebration();
      const newCid = 'Qm' + Array.from({ length: 44 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
      setPinnedFiles([
        { id: Date.now(), name: 'smart_contract_build_artifacts.json', cid: newCid, size: '48.5 KB', date: 'Just now' },
        ...pinnedFiles
      ]);
      addNotification({ title: 'Pinned to IPFS & Filecoin', message: `CID generated: ${newCid.substring(0, 12)}...`, type: 'success' });
    }, 1400);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-400 text-xs font-semibold mb-2">
            <Radio className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'الويب هوكس والتخزين اللامركزي وحماية MEV (Alchemy & Flashbots)' : 'Webhooks, IPFS Storage & Flashbots MEV Shield'}</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-black text-white">
            {lang === 'ar' ? 'الويب هوكس وتخزين IPFS وحماية المعاملات' : 'Web3 Events, IPFS & MEV Shield'}
          </h1>
          <p className="text-xs text-gray-400">
            {lang === 'ar' ? 'استماع لحظي لأحداث العقود الذكية، تخزين دائم على IPFS و Arweave، وحماية المعاملات من هجمات الساندوتش.' : 'Real-time smart contract webhooks, decentralized IPFS pinning, and private mempool protection.'}
          </p>
        </div>

        {/* Sub-tab Navigation */}
        <div className="flex items-center p-1 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-semibold">
          {[
            { id: 'webhooks', label: lang === 'ar' ? 'الويب هوكس (Webhooks)' : 'On-Chain Webhooks' },
            { id: 'ipfs', label: lang === 'ar' ? 'تخزين IPFS / Arweave' : 'IPFS Pinning' },
            { id: 'mev', label: lang === 'ar' ? 'حماية MEV (Flashbots)' : 'MEV Protection' }
          ].map(tb => (
            <button
              key={tb.id}
              onClick={() => setActiveTab(tb.id)}
              className={`px-3.5 py-1.5 rounded-lg transition-colors ${
                activeTab === tb.id ? 'bg-violet-500 text-white font-bold' : 'text-gray-400 hover:text-white'
              }`}
            >
              {tb.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: WEBHOOKS */}
      {activeTab === 'webhooks' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-4">
            <h2 className="text-lg font-bold text-white">{lang === 'ar' ? 'إعداد تنبيهات الويب هوك اللحظية (On-Chain Trigger)' : 'Real-Time Smart Contract Webhook Listener'}</h2>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-gray-400 block mb-1">Webhook Destination URL</label>
                <input
                  type="text"
                  value={webhookUrl}
                  onChange={(e) => setWebhookUrl(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] font-mono text-white"
                />
              </div>

              <div>
                <label className="text-gray-400 block mb-1">Event Type</label>
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white font-mono"
                >
                  <option value="ADDRESS_ACTIVITY" className="bg-[#090d16]">Address Activity (ETH/Token In/Out)</option>
                  <option value="NFT_TRANSFER" className="bg-[#090d16]">NFT Mint & Transfer Events</option>
                  <option value="CONTRACT_EVENT_LOG" className="bg-[#090d16]">Custom Smart Contract Event Log</option>
                </select>
              </div>

              <button
                onClick={handleTestWebhook}
                disabled={isTestingWebhook}
                className="px-5 py-2.5 rounded-xl bg-violet-500 text-white font-bold text-xs flex items-center gap-2 hover:opacity-90 transition-all"
              >
                {isTestingWebhook ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                <span>Send Test Webhook Ping</span>
              </button>

              {testResponse && (
                <div className="p-4 rounded-2xl bg-[#04060a] border border-white/[0.06] space-y-2 animate-fadeUp">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-emerald-400 font-bold">HTTP 200 OK (Latency: {testResponse.latency})</span>
                    <span className="text-gray-500">Delivered</span>
                  </div>
                  <pre className="font-mono text-[11px] text-gray-300 overflow-x-auto leading-relaxed">
                    {JSON.stringify(testResponse.payload, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: IPFS PINNING */}
      {activeTab === 'ipfs' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-white">{lang === 'ar' ? 'التخزين اللامركزي IPFS & Arweave' : 'Decentralized IPFS Pinning Gateway'}</h2>
                <p className="text-xs text-gray-400">{lang === 'ar' ? 'رفع وتثبيت بيانات العقود والميتاداتا الخاصة بالـ NFTs بشكل دائم وغير قابل للحذف.' : 'Pin NFT metadata, images, and contract builds permanently on IPFS.'}</p>
              </div>

              <button
                onClick={handleUploadIpfs}
                disabled={isUploadingIpfs}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-400 text-black font-bold text-xs flex items-center gap-1.5 hover:opacity-90"
              >
                {isUploadingIpfs ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <UploadCloud className="w-3.5 h-3.5" />}
                <span>Upload New JSON / Image</span>
              </button>
            </div>

            <div className="space-y-2.5 font-mono text-xs">
              {pinnedFiles.map((file) => (
                <div key={file.id} className="p-3.5 rounded-2xl glass-card border border-white/[0.08] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileJson className="w-4 h-4 text-violet-400" />
                    <div>
                      <div className="text-white font-bold">{file.name}</div>
                      <div className="text-gray-500 text-[10px]">CID: {file.cid}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-gray-400 text-xs">
                    <span>{file.size}</span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-bold text-[10px]">
                      Pinned 100%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: MEV PROTECTION */}
      {activeTab === 'mev' && (
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="p-6 rounded-3xl glass-panel border border-violet-500/30 space-y-5">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-violet-500/15 text-violet-400">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Flashbots MEV Private Mempool Shield</h2>
                <p className="text-xs text-gray-400">Protect your swaps and contract interactions from sandwich bot arbitrage.</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-3 text-xs">
              <label className="flex items-center justify-between cursor-pointer">
                <div>
                  <div className="font-bold text-white">Enable Private Transaction Relay</div>
                  <div className="text-gray-400 text-[11px]">Bypasses public mempool to eliminate front-running risk.</div>
                </div>
                <input
                  type="checkbox"
                  checked={mevShieldEnabled}
                  onChange={(e) => setMevShieldEnabled(e.target.checked)}
                  className="w-4 h-4 accent-violet-500"
                />
              </label>

              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs space-y-1">
                <div className="font-bold">✓ 0 Failed Transaction Fees</div>
                <div>If your trade cannot execute at target price, it is dropped at 0 gas cost.</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
