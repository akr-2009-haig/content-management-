import React, { useState } from 'react';
import { 
  ShieldCheck, 
  ExternalLink, 
  RefreshCw, 
  CheckCircle2, 
  Key, 
  Layers, 
  Send 
} from 'lucide-react';

export function EtherscanVerificationPanel({ onVerifyEtherscan, isVerifying, verificationResult }) {
  const [contractAddress, setContractAddress] = useState('0x88921Fa7c4E662b2C8A99a4567B10283749B0112');
  const [selectedContract, setSelectedContract] = useState('StandardToken');
  const [targetNetwork, setTargetNetwork] = useState('Sepolia Testnet');
  const [apiKey, setApiKey] = useState('AETHER_ETHERSCAN_API_KEY');
  const [constructorArgs, setConstructorArgs] = useState('');

  return (
    <div className="p-3.5 space-y-4 text-xs select-none">
      <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
        ETHERSCAN & SOURCIFY VERIFICATION
      </div>

      <div className="space-y-3">
        <div>
          <label className="text-[11px] text-gray-400 block mb-1">Contract to Verify</label>
          <select
            value={selectedContract}
            onChange={(e) => setSelectedContract(e.target.value)}
            className="w-full px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] font-bold text-xs text-white outline-none"
          >
            <option value="StandardToken" className="bg-[#090d16]">StandardToken (contracts/Token.sol)</option>
            <option value="GenerativeNFT" className="bg-[#090d16]">GenerativeNFT (contracts/NFTDrop.sol)</option>
          </select>
        </div>

        <div>
          <label className="text-[11px] text-gray-400 block mb-1">Deployed Contract Address</label>
          <input
            type="text"
            value={contractAddress}
            onChange={(e) => setContractAddress(e.target.value)}
            placeholder="0x..."
            className="w-full px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] font-mono text-xs text-white outline-none"
          />
        </div>

        <div>
          <label className="text-[11px] text-gray-400 block mb-1">Explorer Network</label>
          <select
            value={targetNetwork}
            onChange={(e) => setTargetNetwork(e.target.value)}
            className="w-full px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] text-xs text-white outline-none"
          >
            <option value="Ethereum Mainnet" className="bg-[#090d16]">Ethereum Mainnet (etherscan.io)</option>
            <option value="Sepolia Testnet" className="bg-[#090d16]">Sepolia Testnet (sepolia.etherscan.io)</option>
            <option value="BNB Smart Chain" className="bg-[#090d16]">BNB Smart Chain (bscscan.com)</option>
            <option value="Base" className="bg-[#090d16]">Base L2 (basescan.org)</option>
          </select>
        </div>

        <div>
          <label className="text-[11px] text-gray-400 block mb-1">Etherscan API Key</label>
          <input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            className="w-full px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] font-mono text-xs text-white outline-none"
          />
        </div>

        <div>
          <label className="text-[11px] text-gray-400 block mb-1">Constructor Arguments (ABI-encoded hex)</label>
          <input
            type="text"
            value={constructorArgs}
            onChange={(e) => setConstructorArgs(e.target.value)}
            placeholder="Optional 0x0000000000000000..."
            className="w-full px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] font-mono text-[10px] text-white outline-none"
          />
        </div>

        <button
          onClick={() => onVerifyEtherscan(contractAddress, selectedContract)}
          disabled={isVerifying}
          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 hover:opacity-95 shadow-lg shadow-indigo-950/40"
        >
          {isVerifying ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <ShieldCheck className="w-3.5 h-3.5" />}
          <span>Verify & Publish Contract on Explorer</span>
        </button>

        {verificationResult && (
          <div className="p-3 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 space-y-1.5 animate-fadeUp">
            <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-xs">
              <CheckCircle2 className="w-4 h-4" />
              <span>Pass - Verified on {targetNetwork}</span>
            </div>
            <div className="font-mono text-[10px] text-gray-300 truncate">
              GUID: {verificationResult.guid || 'aeth_vrf_9948201a'}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
