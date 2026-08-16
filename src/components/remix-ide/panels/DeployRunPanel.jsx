import React, { useState } from 'react';
import { 
  Zap, 
  Send, 
  ChevronDown, 
  ChevronRight, 
  Copy, 
  Check, 
  Trash2, 
  RefreshCw, 
  Plus, 
  Layers, 
  FileCode, 
  CheckCircle2, 
  Info,
  Terminal
} from 'lucide-react';

export function DeployRunPanel({
  environment,
  setEnvironment,
  accounts,
  selectedAccountIndex,
  setSelectedAccountIndex,
  gasLimit,
  setGasLimit,
  valueAmount,
  setValueAmount,
  valueUnit,
  setValueUnit,
  contractToDeploy,
  setContractToDeploy,
  isDeploying,
  onDeployContract,
  deployedInstances,
  onCallReadMethod,
  onExecuteWriteMethod,
  onRemoveInstance,
  onLoadAtAddress
}) {
  const [atAddressInput, setAtAddressInput] = useState('');
  const [constructorArgs, setConstructorArgs] = useState({
    name: 'Aether Standard Token',
    symbol: 'AST',
    initialSupply: '1000000'
  });

  const [expandedInstanceId, setExpandedInstanceId] = useState(deployedInstances[0]?.id || null);

  const activeAccount = accounts[selectedAccountIndex] || accounts[0];

  return (
    <div className="p-3.5 space-y-4 text-xs select-none">
      <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
        DEPLOY & RUN TRANSACTIONS
      </div>

      {/* Environment */}
      <div className="space-y-1">
        <label className="text-[11px] text-gray-400 block">ENVIRONMENT</label>
        <select
          value={environment}
          onChange={(e) => setEnvironment(e.target.value)}
          className="w-full px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] text-xs font-semibold text-white outline-none"
        >
          <option value="Remix VM (Cancun)" className="bg-[#090d16]">Remix VM (Cancun)</option>
          <option value="Remix VM (Shanghai)" className="bg-[#090d16]">Remix VM (Shanghai)</option>
          <option value="Injected Provider - MetaMask" className="bg-[#090d16]">Injected Provider - MetaMask</option>
          <option value="Custom HTTP Provider" className="bg-[#090d16]">Custom RPC Provider</option>
          <option value="WalletConnect" className="bg-[#090d16]">WalletConnect</option>
        </select>
      </div>

      {/* Account */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-[11px] text-gray-400">
          <span>ACCOUNT</span>
          <span className="font-mono text-emerald-400 font-bold">{activeAccount.balance} ETH</span>
        </div>
        <select
          value={selectedAccountIndex}
          onChange={(e) => setSelectedAccountIndex(Number(e.target.value))}
          className="w-full px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] text-xs font-mono text-cyber-cyan outline-none truncate"
        >
          {accounts.map((acc, idx) => (
            <option key={acc.address} value={idx} className="bg-[#090d16] text-white">
              {acc.address.substring(0, 10)}... ({acc.balance} ETH)
            </option>
          ))}
        </select>
      </div>

      {/* Gas Limit & Value */}
      <div className="grid grid-cols-2 gap-2">
        <div className="space-y-1">
          <label className="text-[10px] text-gray-400 block uppercase">GAS LIMIT</label>
          <input
            type="text"
            value={gasLimit}
            onChange={(e) => setGasLimit(e.target.value)}
            className="w-full px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] font-mono text-white text-xs outline-none"
          />
        </div>

        <div className="space-y-1">
          <label className="text-[10px] text-gray-400 block uppercase">VALUE</label>
          <div className="flex gap-1">
            <input
              type="text"
              value={valueAmount}
              onChange={(e) => setValueAmount(e.target.value)}
              className="w-16 px-2 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] font-mono text-white text-xs outline-none"
            />
            <select
              value={valueUnit}
              onChange={(e) => setValueUnit(e.target.value)}
              className="flex-1 px-1 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] text-[10px] font-mono text-white outline-none"
            >
              <option value="Wei">Wei</option>
              <option value="Gwei">Gwei</option>
              <option value="Finney">Finney</option>
              <option value="Ether">Ether</option>
            </select>
          </div>
        </div>
      </div>

      {/* Contract Selector */}
      <div className="space-y-1.5 pt-2 border-t border-white/[0.06]">
        <label className="text-[11px] text-gray-400 block uppercase font-bold">CONTRACT</label>
        <select
          value={contractToDeploy}
          onChange={(e) => setContractToDeploy(e.target.value)}
          className="w-full px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] text-xs font-bold text-white outline-none"
        >
          <option value="StandardToken" className="bg-[#090d16]">StandardToken - contracts/Token.sol</option>
          <option value="GenerativeNFT" className="bg-[#090d16]">GenerativeNFT - contracts/NFTDrop.sol</option>
          <option value="StakingVault" className="bg-[#090d16]">StakingVault - contracts/Staking.sol</option>
        </select>
      </div>

      {/* Deploy Button */}
      <button
        onClick={() => onDeployContract(constructorArgs)}
        disabled={isDeploying}
        className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyber-cyan to-blue-500 text-black font-bold text-xs flex items-center justify-center gap-1.5 hover:opacity-95 shadow-lg shadow-cyber-cyan/20 transition-all"
      >
        {isDeploying ? <RefreshCw className="w-3.5 h-3.5 animate-spin text-black" /> : <Zap className="w-3.5 h-3.5 text-black" />}
        <span>Deploy</span>
      </button>

      {/* AtAddress Load */}
      <div className="flex gap-1.5 pt-1">
        <button
          onClick={() => {
            if (atAddressInput.trim()) onLoadAtAddress(atAddressInput.trim());
          }}
          className="px-2.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-gray-300 font-bold text-[11px] whitespace-nowrap"
        >
          At Address
        </button>
        <input
          type="text"
          value={atAddressInput}
          onChange={(e) => setAtAddressInput(e.target.value)}
          placeholder="0xLoadContractAddress..."
          className="flex-1 px-2 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] font-mono text-[11px] text-white outline-none"
        />
      </div>

      {/* Deployed Instances Accordion List */}
      <div className="space-y-2 pt-3 border-t border-white/[0.06]">
        <div className="flex items-center justify-between text-[11px] font-bold text-gray-400">
          <span>DEPLOYED CONTRACTS</span>
          <span className="font-mono text-emerald-400">({deployedInstances.length})</span>
        </div>

        <div className="space-y-2 max-h-80 overflow-y-auto pr-0.5">
          {deployedInstances.map((inst) => {
            const isExpanded = expandedInstanceId === inst.id;
            return (
              <div key={inst.id} className="rounded-xl bg-white/[0.02] border border-white/[0.08] overflow-hidden text-xs">
                {/* Instance Header */}
                <div
                  onClick={() => setExpandedInstanceId(isExpanded ? null : inst.id)}
                  className="p-2.5 bg-white/[0.03] flex items-center justify-between cursor-pointer hover:bg-white/[0.06]"
                >
                  <div className="flex items-center gap-1.5 font-mono">
                    {isExpanded ? <ChevronDown className="w-3.5 h-3.5 text-gray-400" /> : <ChevronRight className="w-3.5 h-3.5 text-gray-400" />}
                    <span className="font-bold text-white text-[11px]">{inst.name}</span>
                    <span className="text-[10px] text-gray-400 font-normal">at {inst.address.substring(0, 8)}...</span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveInstance(inst.id);
                    }}
                    className="hover:text-rose-400 p-1 text-gray-500"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>

                {/* Instance Body: Methods */}
                {isExpanded && (
                  <div className="p-3 space-y-2.5 font-mono text-[11px]">
                    {/* Read Functions (Cyan Buttons) */}
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onCallReadMethod(inst.id, 'name', [])}
                          className="px-2 py-0.5 rounded bg-cyber-cyan/20 hover:bg-cyber-cyan/30 text-cyber-cyan font-bold"
                        >
                          name
                        </button>
                        <span className="text-gray-400 text-[10px]">→ "{inst.nameValue || 'Aether Token'}"</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onCallReadMethod(inst.id, 'totalSupply', [])}
                          className="px-2 py-0.5 rounded bg-cyber-cyan/20 hover:bg-cyber-cyan/30 text-cyber-cyan font-bold"
                        >
                          totalSupply
                        </button>
                        <span className="text-gray-400 text-[10px]">→ 1,000,000,000 * 10^18</span>
                      </div>

                      {/* balanceOf(account) */}
                      <div className="space-y-1 pt-1">
                        <div className="flex gap-1">
                          <button
                            onClick={() => onCallReadMethod(inst.id, 'balanceOf', [inst.balanceOfInput || activeAccount.address])}
                            className="px-2 py-0.5 rounded bg-cyber-cyan/20 hover:bg-cyber-cyan/30 text-cyber-cyan font-bold text-[10px]"
                          >
                            balanceOf
                          </button>
                          <input
                            type="text"
                            placeholder="address account"
                            defaultValue={activeAccount.address}
                            className="flex-1 px-1.5 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] text-[10px] text-white outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Write Functions (Amber/Orange Buttons) */}
                    <div className="space-y-1.5 pt-2 border-t border-white/[0.06]">
                      <div className="space-y-1">
                        <button
                          onClick={() => onExecuteWriteMethod(inst.id, 'transfer', ['0xRecipient...', '100'])}
                          className="w-full py-1 px-2 rounded bg-amber-500/25 hover:bg-amber-500/35 border border-amber-500/40 text-amber-300 font-bold text-start flex items-center justify-between"
                        >
                          <span>transfer(address to, uint256 amount)</span>
                          <Send className="w-3 h-3" />
                        </button>
                        <div className="grid grid-cols-2 gap-1">
                          <input
                            type="text"
                            placeholder="0xRecipient..."
                            className="px-1.5 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] text-[10px] text-white outline-none"
                          />
                          <input
                            type="text"
                            placeholder="uint256 100"
                            className="px-1.5 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] text-[10px] text-white outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
