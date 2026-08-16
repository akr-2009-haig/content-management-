import React, { useState } from 'react';
import { 
  Binary, 
  Play, 
  RefreshCw, 
  CheckCircle2, 
  FileCode, 
  ShieldCheck, 
  Zap, 
  Download 
} from 'lucide-react';

export function CircomZKPanel({ onGenerateVerifierContract }) {
  const [circuitFile, setCircuitFile] = useState('multiplier2.circom');
  const [primeField, setPrimeField] = useState('bn128');
  const [protocol, setProtocol] = useState('Groth16');
  const [isCompilingZK, setIsCompilingZK] = useState(false);
  const [zkResult, setZkResult] = useState(null);

  const handleCompileCircuit = () => {
    setIsCompilingZK(true);
    setTimeout(() => {
      setIsCompilingZK(false);
      setZkResult({
        constraints: 42,
        wires: 64,
        labels: 12,
        r1csSize: '1.2 KB',
        wasmSize: '48.5 KB',
        verifierName: 'Groth16Verifier.sol'
      });
    }, 1400);
  };

  return (
    <div className="p-3.5 space-y-4 text-xs select-none">
      <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
        CIRCOM ZK CIRCUIT COMPILER (SNARKJS)
      </div>

      <div className="space-y-1">
        <label className="text-[11px] text-gray-400 block">CIRCUIT FILE</label>
        <select
          value={circuitFile}
          onChange={(e) => setCircuitFile(e.target.value)}
          className="w-full px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] text-xs font-mono text-white outline-none"
        >
          <option value="multiplier2.circom" className="bg-[#090d16]">multiplier2.circom (2-Input Multiplier)</option>
          <option value="poseidon.circom" className="bg-[#090d16]">poseidon.circom (ZK Hash)</option>
          <option value="merkle_tree.circom" className="bg-[#090d16]">merkle_tree.circom (Membership Proof)</option>
        </select>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="space-y-1">
          <label className="text-[10px] text-gray-400 block">PRIME FIELD</label>
          <select
            value={primeField}
            onChange={(e) => setPrimeField(e.target.value)}
            className="w-full px-2 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] text-[11px] font-mono text-white outline-none"
          >
            <option value="bn128">bn128 (Ethereum)</option>
            <option value="bls12381">bls12381</option>
          </select>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] text-gray-400 block">PROTOCOL</label>
          <select
            value={protocol}
            onChange={(e) => setProtocol(e.target.value)}
            className="w-full px-2 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.1] text-[11px] font-mono text-white outline-none"
          >
            <option value="Groth16">Groth16</option>
            <option value="PLONK">PLONK</option>
          </select>
        </div>
      </div>

      <button
        onClick={handleCompileCircuit}
        disabled={isCompilingZK}
        className="w-full py-2.5 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 hover:opacity-95 shadow-lg shadow-violet-950/40"
      >
        {isCompilingZK ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Binary className="w-3.5 h-3.5" />}
        <span>Compile ZK Circuit</span>
      </button>

      {zkResult && (
        <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-violet-500/30 space-y-2.5 animate-fadeUp">
          <div className="flex items-center justify-between text-xs">
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>R1CS Constraints Generated</span>
            </span>
            <span className="font-mono text-[10px] text-gray-400">{zkResult.constraints} Non-Linear</span>
          </div>

          <div className="grid grid-cols-2 gap-2 font-mono text-[10px] text-gray-300">
            <div className="p-2 rounded bg-black/40 border border-white/[0.04]">
              <span className="text-gray-500 block">Wires:</span>
              <span className="text-white font-bold">{zkResult.wires}</span>
            </div>
            <div className="p-2 rounded bg-black/40 border border-white/[0.04]">
              <span className="text-gray-500 block">WASM Witness:</span>
              <span className="text-violet-300 font-bold">{zkResult.wasmSize}</span>
            </div>
          </div>

          <button
            onClick={() => onGenerateVerifierContract(zkResult.verifierName)}
            className="w-full py-2 rounded-xl bg-violet-500/20 hover:bg-violet-500/30 border border-violet-500/40 text-violet-300 font-bold text-xs flex items-center justify-center gap-1.5"
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>Generate Solidity {zkResult.verifierName}</span>
          </button>
        </div>
      )}
    </div>
  );
}
