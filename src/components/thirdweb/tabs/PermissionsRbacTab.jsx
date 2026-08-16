import React, { useState } from 'react';
import { 
  ShieldCheck, 
  UserPlus, 
  Trash2, 
  CheckCircle2, 
  Key, 
  Lock, 
  RefreshCw, 
  Plus 
} from 'lucide-react';
import { useWeb3 } from '../../../context/Web3Context';
import { useLanguage } from '../../../context/LanguageContext';

export function PermissionsRbacTab() {
  const { currentNetwork, address, addNotification, triggerCelebration } = useWeb3();
  const { lang } = useLanguage();

  const [rolesList, setRolesList] = useState([
    { id: 1, role: 'ADMIN_ROLE', address: '0x71C8360d84411122a276Ff8a6A75276D3800392A', desc: 'Can manage all permissions and upgrade contract.' },
    { id: 2, role: 'MINTER_ROLE', address: '0x384a92c81923485ab89c92134567890abcdef123', desc: 'Allowed to call mint() and batchMint() functions.' },
    { id: 3, role: 'PAUSER_ROLE', address: '0x99a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0', desc: 'Can pause all transfers during emergency audits.' }
  ]);

  const [newAddress, setNewAddress] = useState('');
  const [selectedRole, setSelectedRole] = useState('MINTER_ROLE');
  const [isGranting, setIsGranting] = useState(false);

  const handleGrantRole = (e) => {
    e.preventDefault();
    if (!newAddress.trim()) return;
    setIsGranting(true);
    setTimeout(() => {
      setIsGranting(false);
      triggerCelebration();
      const newEntry = {
        id: Date.now(),
        role: selectedRole,
        address: newAddress.trim(),
        desc: `Custom permission granted for ${selectedRole}.`
      };
      setRolesList([...rolesList, newEntry]);
      setNewAddress('');
      addNotification({
        title: 'Role Granted on Chain',
        message: `Assigned ${selectedRole} to ${newAddress.substring(0, 10)}...`,
        type: 'success'
      });
    }, 1200);
  };

  const handleRevokeRole = (id, roleName) => {
    setRolesList(rolesList.filter(r => r.id !== id));
    addNotification({ title: 'Role Revoked', message: `Revoked ${roleName} permission.`, type: 'info' });
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-2">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-bold border border-emerald-500/30">
            RBAC Permissions Manager
          </span>
          <span className="text-xs text-gray-400">On-Chain Role-Based Access Control</span>
        </div>
        <h2 className="text-xl font-bold text-white">
          {lang === 'ar' ? 'إدارة الصلاحيات والأدوار البرمجية (Permissions & RBAC)' : 'Contract Permissions & RBAC Manager'}
        </h2>
        <p className="text-xs text-gray-400">
          {lang === 'ar' ? 'منح وإلغاء صلاحيات المشرفين والمصادقين والمصكوكين (Minter, Pauser, Admin) بشكل لا مركزي آمن.' : 'Grant and revoke on-chain contract roles to team members, servers, and multi-sig vaults.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Grant Role Form (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <form onSubmit={handleGrantRole} className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-4 text-xs">
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              <UserPlus className="w-4 h-4 text-emerald-400" />
              <span>Grant New Contract Role</span>
            </h3>

            <div>
              <label className="text-gray-400 block mb-1">Target Role</label>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white font-mono"
              >
                <option value="ADMIN_ROLE" className="bg-[#090d16]">ADMIN_ROLE (Full Control)</option>
                <option value="MINTER_ROLE" className="bg-[#090d16]">MINTER_ROLE (Mint Tokens/NFTs)</option>
                <option value="PAUSER_ROLE" className="bg-[#090d16]">PAUSER_ROLE (Emergency Pause)</option>
                <option value="TRANSFER_ROLE" className="bg-[#090d16]">TRANSFER_ROLE (Restricted Transfers)</option>
              </select>
            </div>

            <div>
              <label className="text-gray-400 block mb-1">Member / Server Wallet Address</label>
              <input
                type="text"
                value={newAddress}
                onChange={(e) => setNewAddress(e.target.value)}
                placeholder="0x..."
                className="w-full px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] font-mono text-white outline-none"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isGranting}
              className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black font-bold text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-950/40"
            >
              {isGranting ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <ShieldCheck className="w-3.5 h-3.5" />}
              <span>Grant Role on Blockchain</span>
            </button>
          </form>
        </div>

        {/* Roles List (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-3">
            <h3 className="font-bold text-sm text-white">Active On-Chain Permissions</h3>

            <div className="space-y-2.5 font-mono text-xs">
              {rolesList.map((r) => (
                <div key={r.id} className="p-3.5 rounded-2xl bg-black/40 border border-white/[0.06] flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold text-[10px]">
                        {r.role}
                      </span>
                    </div>
                    <div className="text-white text-xs truncate max-w-xs">{r.address}</div>
                    <div className="text-[10px] text-gray-500 font-sans">{r.desc}</div>
                  </div>

                  {rolesList.length > 1 && (
                    <button
                      onClick={() => handleRevokeRole(r.id, r.role)}
                      className="p-1.5 rounded-lg hover:bg-rose-500/20 text-gray-400 hover:text-rose-400 transition-colors"
                      title="Revoke Permission"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
