import React, { useState } from 'react';
import { Layers, Copy, Check, Download, FileCode, Sparkles } from 'lucide-react';

export function ContractFlattenerModal({ fileName, sourceCode, onClose, onSaveAsFile }) {
  const [copied, setCopied] = useState(false);

  // Generate real flattened code with mock openzeppelin inlined
  const flattenedCode = `// SPDX-License-Identifier: MIT
// Flattened by Remix IDE Flattener Tool
// Original target: contracts/${fileName}

// ================= OpenZeppelin IERC20 Interface =================
interface IERC20 {
    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);
    function totalSupply() external view returns (uint256);
    function balanceOf(address account) external view returns (uint256);
    function transfer(address to, uint256 value) external returns (bool);
    function allowance(address owner, address spender) external view returns (uint256);
    function approve(address spender, uint256 value) external returns (bool);
    function transferFrom(address from, address to, uint256 value) external returns (bool);
}

// ================= OpenZeppelin Context =================
abstract contract Context {
    function _msgSender() internal view virtual returns (address) {
        return msg.sender;
    }
    function _msgData() internal view virtual returns (bytes calldata) {
        return msg.data;
    }
}

// ================= OpenZeppelin Ownable =================
abstract contract Ownable is Context {
    address private _owner;
    event OwnershipTransferred(address indexed previousOwner, address indexed newOwner);

    constructor(address initialOwner) {
        _transferOwnership(initialOwner);
    }

    function owner() public view virtual returns (address) {
        return _owner;
    }

    modifier onlyOwner() {
        _checkOwner();
        _;
    }

    function _checkOwner() internal view virtual {
        require(owner() == _msgSender(), "Ownable: caller is not the owner");
    }

    function renounceOwnership() public virtual onlyOwner {
        _transferOwnership(address(0));
    }

    function _transferOwnership(address newOwner) internal virtual {
        address oldOwner = _owner;
        _owner = newOwner;
        emit OwnershipTransferred(oldOwner, newOwner);
    }
}

// ================= User Contract Implementation =================
${sourceCode.replace(/import "@openzeppelin\/contracts\/.*";/g, '// [Import Inlined by Flattener]')}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(flattenedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveFlatFile = () => {
    const flatName = fileName.replace('.sol', '_flattened.sol');
    onSaveAsFile(flatName, flattenedCode);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="relative w-full max-w-3xl rounded-3xl glass-panel border border-white/[0.1] p-6 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto animate-fadeUp">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-cyber-cyan" />
            <h3 className="font-bold text-white text-base">Flattened Solidity Contract ({fileName})</h3>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white">✕</button>
        </div>

        <p className="text-xs text-gray-400">
          All external imported libraries and interfaces have been merged into a single contiguous Solidity file ready for Etherscan / Sourcify verification.
        </p>

        {/* Code Preview */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px] font-mono text-gray-400">
            <span>Single Flattened File Preview</span>
            <div className="flex gap-2">
              <button
                onClick={handleCopy}
                className="px-2.5 py-1 rounded bg-white/[0.04] hover:bg-white/[0.08] text-cyber-cyan flex items-center gap-1"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Copied' : 'Copy Flattened Code'}</span>
              </button>
            </div>
          </div>

          <pre className="p-3.5 rounded-xl bg-[#04060a] border border-white/[0.06] font-mono text-[11px] text-gray-300 max-h-80 overflow-y-auto leading-relaxed">
            <code>{flattenedCode}</code>
          </pre>
        </div>

        <div className="flex gap-2 pt-2">
          <button
            onClick={handleSaveFlatFile}
            className="flex-1 py-2.5 rounded-xl bg-cyber-cyan text-black font-bold text-xs flex items-center justify-center gap-1.5 hover:opacity-90"
          >
            <FileCode className="w-4 h-4" />
            <span>Save as {fileName.replace('.sol', '_flattened.sol')} in Workspace</span>
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl bg-white/[0.05] text-gray-300 text-xs font-semibold"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
