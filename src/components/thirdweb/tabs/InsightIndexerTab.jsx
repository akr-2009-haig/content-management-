import React, { useState } from 'react';
import { 
  Database, 
  Play, 
  RefreshCw, 
  Search, 
  Code2, 
  CheckCircle2, 
  Copy, 
  Check, 
  Sparkles 
} from 'lucide-react';
import { useWeb3 } from '../../../context/Web3Context';
import { useLanguage } from '../../../context/LanguageContext';

export function InsightIndexerTab() {
  const { currentNetwork, address, addNotification } = useWeb3();
  const { lang } = useLanguage();

  const [queryType, setQueryType] = useState('nfts'); // nfts, balances, events
  const [isQuerying, setIsQuerying] = useState(false);
  const [copied, setCopied] = useState(false);

  const sampleGraphqlQuery = queryType === 'nfts'
    ? `query GetWalletNFTs {
  ethereum {
    wallet(address: "${address}") {
      nfts(first: 5) {
        tokenId
        contractAddress
        name
        tokenUri
        rarityRank
      }
    }
  }
}`
    : `query GetMultiChainBalances {
  chains(ids: [1, 137, 8453, 42161]) {
    chainName
    balance(address: "${address}") {
      nativeCoin
      erc20Tokens {
        symbol
        balance
        usdValue
      }
    }
  }
}`;

  const sampleResponse = queryType === 'nfts'
    ? {
        data: {
          ethereum: {
            wallet: {
              address: address,
              nfts: [
                { tokenId: "1", contractAddress: "0x88921Fa7c4E662b2C8A99a4567B10283749B0112", name: "Aether Cyber Genesis #001", rarityRank: 14 },
                { tokenId: "42", contractAddress: "0xBC4CA0EdA7647A8aB7C2061c2E118A18a936f13D", name: "Bored Ape Yacht Club #42", rarityRank: 128 }
              ]
            }
          }
        }
      }
    : {
        data: {
          chains: [
            { chainName: "Ethereum", balance: { nativeCoin: "14.85 ETH", totalUsd: "$42,322.50" } },
            { chainName: "Polygon", balance: { nativeCoin: "1,420 POL", totalUsd: "$685.20" } },
            { chainName: "Base L2", balance: { nativeCoin: "2.40 ETH", totalUsd: "$6,840.00" } }
          ]
        }
      };

  const handleRunQuery = () => {
    setIsQuerying(true);
    setTimeout(() => {
      setIsQuerying(false);
      addNotification({ title: 'GraphQL Query Executed', message: 'Fetched indexed on-chain data in 14ms.', type: 'info' });
    }, 800);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-2">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-mono font-bold border border-purple-500/30">
            Thirdweb Insight Indexer
          </span>
          <span className="text-xs text-gray-400">Universal Multi-Chain GraphQL API</span>
        </div>
        <h2 className="text-xl font-bold text-white">
          {lang === 'ar' ? 'محرك فهرسة البيانات والبلوكشين (Thirdweb Insight)' : 'GraphQL Blockchain Data Indexer'}
        </h2>
        <p className="text-xs text-gray-400">
          {lang === 'ar' ? 'استعلام فوري عن ملكيات الـ NFTs، أرصدة المحافظ، وسجلات المعاملات عبر آلاف الشبكات في أجزاء من الثانية.' : 'Query token balances, NFT collections, and contract events across 1,000+ EVM chains in sub-seconds.'}
        </p>
      </div>

      {/* Query Selector Tabs */}
      <div className="flex p-1 rounded-2xl bg-white/[0.04] border border-white/[0.08] text-xs font-bold max-w-md">
        <button
          onClick={() => setQueryType('nfts')}
          className={`flex-1 py-2 rounded-xl transition-colors ${
            queryType === 'nfts' ? 'bg-purple-500 text-white shadow-lg' : 'text-gray-400 hover:text-white'
          }`}
        >
          NFT Holdings
        </button>
        <button
          onClick={() => setQueryType('balances')}
          className={`flex-1 py-2 rounded-xl transition-colors ${
            queryType === 'balances' ? 'bg-purple-500 text-white shadow-lg' : 'text-gray-400 hover:text-white'
          }`}
        >
          Multi-Chain Balances
        </button>
      </div>

      {/* GraphQL Playground Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Left: Query */}
        <div className="p-5 rounded-2xl glass-panel border border-white/[0.08] space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-gray-300">GraphQL Query</span>
            <button
              onClick={handleRunQuery}
              disabled={isQuerying}
              className="px-3 py-1 rounded-lg bg-purple-500 hover:bg-purple-600 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-purple-950/40"
            >
              {isQuerying ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
              <span>Execute Query</span>
            </button>
          </div>

          <pre className="p-4 rounded-xl bg-[#04060a] border border-white/[0.06] font-mono text-xs text-purple-300 leading-relaxed max-h-72 overflow-y-auto">
            <code>{sampleGraphqlQuery}</code>
          </pre>
        </div>

        {/* Right: Response */}
        <div className="p-5 rounded-2xl glass-panel border border-white/[0.08] space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-emerald-400">JSON Response (14ms)</span>
            <button
              onClick={() => {
                navigator.clipboard.writeText(JSON.stringify(sampleResponse, null, 2));
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
              className="text-xs text-gray-400 hover:text-white flex items-center gap-1 font-mono"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy JSON'}</span>
            </button>
          </div>

          <pre className="p-4 rounded-xl bg-[#04060a] border border-white/[0.06] font-mono text-xs text-gray-200 leading-relaxed max-h-72 overflow-y-auto">
            <code>{JSON.stringify(sampleResponse, null, 2)}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
