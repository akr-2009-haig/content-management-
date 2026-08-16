import React, { useState } from 'react';
import { 
  Key, 
  Mail, 
  Phone, 
  Fingerprint, 
  ShieldCheck, 
  Zap, 
  CheckCircle2, 
  RefreshCw, 
  Sparkles, 
  Lock, 
  ArrowRight,
  Layers,
  Copy,
  Check
} from 'lucide-react';
import { useWeb3 } from '../../../context/Web3Context';
import { useLanguage } from '../../../context/LanguageContext';

export function AccountAbstractionTab() {
  const { currentNetwork, addNotification, triggerCelebration } = useWeb3();
  const { lang } = useLanguage();

  // Social Login Demo State
  const [emailInput, setEmailInput] = useState('user@company.com');
  const [otpCode, setOtpCode] = useState('');
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [embeddedWallet, setEmbeddedWallet] = useState(null);

  // Smart Account / Paymaster State
  const [isGaslessSponsored, setIsGaslessSponsored] = useState(true);
  const [sessionKeyActive, setSessionKeyActive] = useState(false);
  const [isExecutingBatch, setIsExecutingBatch] = useState(false);

  const handleSendOtp = () => {
    setIsSendingOtp(true);
    setTimeout(() => {
      setIsSendingOtp(false);
      setIsOtpSent(true);
      addNotification({ title: 'OTP Sent to Email', message: 'Enter the 6-digit code to generate in-app wallet.', type: 'info' });
    }, 1000);
  };

  const handleVerifyOtp = () => {
    triggerCelebration();
    const mockEmbedded = '0x' + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
    setEmbeddedWallet(mockEmbedded);
    setIsOtpSent(false);
    addNotification({
      title: 'In-App Non-Custodial Wallet Created!',
      message: `Generated deterministic smart wallet: ${mockEmbedded.substring(0, 10)}... via email auth`,
      type: 'success'
    });
  };

  const handleExecuteBatchGasless = () => {
    setIsExecutingBatch(true);
    setTimeout(() => {
      setIsExecutingBatch(false);
      triggerCelebration();
      const mockTx = '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
      addNotification({
        title: 'ERC-4337 UserOp Bundled!',
        message: 'Executed [Approve + Stake + Claim] in 1 atomic gasless transaction via Paymaster.',
        txHash: mockTx,
        type: 'success'
      });
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-2">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-[10px] font-mono font-bold border border-cyan-500/30">
            ERC-4337 Account Abstraction
          </span>
          <span className="text-xs text-gray-400">Embedded In-App Wallets & Gasless Paymaster</span>
        </div>
        <h2 className="text-xl font-bold text-white">
          {lang === 'ar' ? 'المحافظ المدمجة والتجريد الحسابي (Account Abstraction)' : 'Embedded Wallets & Smart Accounts'}
        </h2>
        <p className="text-xs text-gray-400">
          {lang === 'ar' ? 'تسجيل دخول بالبريد وجوجل والبصمة بدون كلمات سر، ومعاملات مجانية للمستخدم برعاية الـ Paymaster.' : 'Onboard mainstream users with Google, Email, or Passkeys without seed phrases, with 100% gas sponsorship.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Social & Embedded Wallet Simulator (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-5">
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              <Key className="w-4 h-4 text-cyan-400" />
              <span>{lang === 'ar' ? 'تجربة المحفظة المدمجة (In-App Wallet Auth)' : 'Embedded In-App Wallet'}</span>
            </h3>

            {/* Social Buttons */}
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => {
                  triggerCelebration();
                  setEmbeddedWallet('0x' + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join(''));
                  addNotification({ title: 'Google Login Success', message: 'Smart account created via OAuth2.', type: 'success' });
                }}
                className="py-2.5 px-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-semibold text-white flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Google</span>
              </button>
              <button
                onClick={() => {
                  triggerCelebration();
                  setEmbeddedWallet('0x' + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join(''));
                  addNotification({ title: 'Apple ID Auth', message: 'Smart account created via Apple ID.', type: 'success' });
                }}
                className="py-2.5 px-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-semibold text-white flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Apple ID</span>
              </button>
              <button
                onClick={() => {
                  triggerCelebration();
                  setEmbeddedWallet('0x' + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join(''));
                  addNotification({ title: 'Passkey Auth', message: 'Smart account authenticated with FaceID.', type: 'success' });
                }}
                className="py-2.5 px-3 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/30 text-xs font-semibold text-cyan-300 flex items-center justify-center gap-1.5 transition-colors"
              >
                <Fingerprint className="w-3.5 h-3.5" />
                <span>Passkey</span>
              </button>
            </div>

            {/* Email OTP Flow */}
            <div className="space-y-3 pt-2 border-t border-white/[0.06] text-xs">
              <label className="text-gray-400 block font-semibold">Or Email Authentication (Passwordless)</label>
              
              {!isOtpSent ? (
                <div className="flex gap-2">
                  <input
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="name@company.com"
                    className="flex-1 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white outline-none"
                  />
                  <button
                    onClick={handleSendOtp}
                    disabled={isSendingOtp}
                    className="px-4 py-2 rounded-xl bg-cyan-500 text-black font-bold hover:opacity-90 transition-opacity"
                  >
                    {isSendingOtp ? 'Sending...' : 'Send Code'}
                  </button>
                </div>
              ) : (
                <div className="space-y-2 animate-fadeUp">
                  <span className="text-[11px] text-gray-300">Enter verification code sent to {emailInput}:</span>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      placeholder="123456"
                      maxLength={6}
                      className="w-32 px-3 py-2 rounded-xl bg-white/[0.04] border border-cyan-500 font-mono text-center text-white outline-none tracking-widest text-sm"
                      autoFocus
                    />
                    <button
                      onClick={handleVerifyOtp}
                      className="px-4 py-2 rounded-xl bg-emerald-500 text-black font-bold"
                    >
                      Verify & Generate Wallet
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Embedded Wallet Result Display */}
            {embeddedWallet && (
              <div className="p-3.5 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 space-y-1.5 animate-fadeUp text-xs font-mono">
                <div className="flex items-center justify-between text-emerald-400 font-bold">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Non-Custodial In-App Wallet Ready</span>
                  </span>
                </div>
                <div className="text-gray-300 break-all text-[11px] bg-black/40 p-2 rounded-lg">
                  {embeddedWallet}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: ERC-4337 Smart Account & Paymaster Sponsor (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-6 rounded-3xl glass-panel border border-white/[0.08] space-y-5">
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>{lang === 'ar' ? 'ميزات الحساب الذكي والغاز المجاني (Paymaster)' : 'Paymaster & Session Keys'}</span>
            </h3>

            <div className="space-y-3 text-xs">
              {/* Gasless Sponsor Toggle */}
              <label className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.02] border border-white/[0.06] cursor-pointer hover:bg-white/[0.04]">
                <div>
                  <div className="font-bold text-white">Gasless Transactions (Paymaster)</div>
                  <div className="text-gray-400 text-[11px]">dApp sponsors 100% of user gas fees. Users pay $0.</div>
                </div>
                <input
                  type="checkbox"
                  checked={isGaslessSponsored}
                  onChange={(e) => setIsGaslessSponsored(e.target.checked)}
                  className="w-4 h-4 accent-emerald-500"
                />
              </label>

              {/* Session Keys Toggle */}
              <label className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.02] border border-white/[0.06] cursor-pointer hover:bg-white/[0.04]">
                <div>
                  <div className="font-bold text-white">Session Keys (Auto-Sign for Gaming)</div>
                  <div className="text-gray-400 text-[11px]">Grants scoped permission for 1 hour with zero signature popups.</div>
                </div>
                <input
                  type="checkbox"
                  checked={sessionKeyActive}
                  onChange={(e) => setSessionKeyActive(e.target.checked)}
                  className="w-4 h-4 accent-cyan-500"
                />
              </label>

              {/* Batched UserOp Action */}
              <div className="p-4 rounded-2xl bg-black/40 border border-white/[0.06] space-y-2.5">
                <span className="text-[11px] text-gray-400 font-mono block">Batch UserOperation:</span>
                <div className="space-y-1 font-mono text-[10px] text-gray-300">
                  <div>1. Approve ERC-20 Token (Allowance)</div>
                  <div>2. Mint NFT Drop (Claim Phase)</div>
                  <div>3. Stake in Vault (Yield Generation)</div>
                </div>

                <button
                  onClick={handleExecuteBatchGasless}
                  disabled={isExecutingBatch}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 text-black font-bold text-xs flex items-center justify-center gap-1.5 hover:opacity-95 shadow-lg shadow-emerald-950/40"
                >
                  {isExecutingBatch ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Zap className="w-3.5 h-3.5" />}
                  <span>Execute 3 Batched Actions in 1 Click (Gas: $0.00 Sponsored)</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
