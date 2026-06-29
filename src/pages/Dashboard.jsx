import React, { useState } from 'react';
import GlassPanel from '../components/GlassPanel';
import { BalanceSkeleton } from '../components/SkeletalLoaders';
import { 
  Copy, 
  Check, 
  Send, 
  RefreshCw, 
  LogOut, 
  PlusCircle, 
  History, 
  ExternalLink, 
  ArrowUpRight, 
  Sparkles 
} from 'lucide-react';
import { validateAddress } from '../services/stellar';

/**
 * Dashboard page displaying wallet status, balance, send inputs, and logs.
 *
 * @param {object} props
 * @param {string} props.address - Connected wallet address
 * @param {string} props.balance - Loaded XLM balance
 * @param {boolean} props.isLoadingBalance - True if fetching balance
 * @param {function} props.onRefreshBalance - Refresh balance callback
 * @param {function} props.onDisconnect - Disconnect wallet callback
 * @param {function} props.onSend - Transaction submission handler (sender, recipient, amount)
 * @param {function} props.onFund - Faucet fund handler
 * @param {boolean} props.isFunding - True if friendbot request is active
 * @param {array} props.transactions - Local transactions list
 * @param {function} props.showToast - Trigger status toast message (message, type)
 */
export default function Dashboard({
  address,
  balance,
  isLoadingBalance,
  onRefreshBalance,
  onDisconnect,
  onSend,
  onFund,
  isFunding,
  transactions,
  showToast,
}) {
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [copiedTxHash, setCopiedTxHash] = useState(null);

  // Form errors
  const [recipientError, setRecipientError] = useState('');
  const [amountError, setAmountError] = useState('');

  // Handle address copy
  const handleCopyAddress = () => {
    navigator.clipboard.writeText(address);
    setCopiedAddress(true);
    showToast('Stellar address copied to clipboard!', 'success');
    setTimeout(() => setCopiedAddress(false), 2000);
  };

  // Handle tx hash copy
  const handleCopyHash = (hash) => {
    navigator.clipboard.writeText(hash);
    setCopiedTxHash(hash);
    showToast('Transaction hash copied to clipboard!', 'success');
    setTimeout(() => setCopiedTxHash(null), 2000);
  };

  // Truncate address for display
  const truncateAddress = (addr) => {
    if (!addr) return '';
    return `${addr.substring(0, 8)}...${addr.substring(addr.length - 8)}`;
  };

  // Truncate hash for display
  const truncateHash = (hash) => {
    if (!hash) return '';
    return `${hash.substring(0, 6)}...${hash.substring(hash.length - 6)}`;
  };

  // Validate inputs in real time
  const handleRecipientChange = (e) => {
    const val = e.target.value;
    setRecipient(val);
    if (val && !validateAddress(val)) {
      setRecipientError('Invalid Stellar address. Must start with "G" and have 56 characters.');
    } else {
      setRecipientError('');
    }
  };

  const handleAmountChange = (e) => {
    const val = e.target.value;
    setAmount(val);
    const parsed = parseFloat(val);
    if (val && (isNaN(parsed) || parsed <= 0)) {
      setAmountError('Amount must be a positive number.');
    } else if (val && parsed > parseFloat(balance) - 0.0001) {
      setAmountError('Insufficient XLM balance (remember to account for base fees).');
    } else {
      setAmountError('');
    }
  };

  // Submit payment transaction
  const handleSubmitPayment = async (e) => {
    e.preventDefault();
    setRecipientError('');
    setAmountError('');

    const trimmedRecipient = recipient.trim();
    const trimmedAmount = amount.trim();

    // Validations
    let hasError = false;
    if (!trimmedRecipient || !validateAddress(trimmedRecipient)) {
      setRecipientError('Please enter a valid recipient Stellar address.');
      hasError = true;
    }
    const parsedAmount = parseFloat(trimmedAmount);
    if (!trimmedAmount || isNaN(parsedAmount) || parsedAmount <= 0) {
      setAmountError('Please enter a valid XLM amount.');
      hasError = true;
    } else if (parsedAmount > parseFloat(balance) - 0.0001) {
      setAmountError('Insufficient balance to fund this transaction.');
      hasError = true;
    }

    if (hasError) return;

    try {
      setIsSending(true);
      await onSend(trimmedRecipient, trimmedAmount);
      // Reset inputs on success
      setRecipient('');
      setAmount('');
    } catch (e) {
      // Errors are toasted inside App.jsx, but caught here to toggle loading
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-8 space-y-8 relative">
      {/* Background gradients */}
      <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] rounded-full aurora-bg-1 opacity-60 pointer-events-none -z-10" />
      <div className="absolute bottom-1/3 left-1/4 w-[350px] h-[350px] rounded-full aurora-bg-2 opacity-60 pointer-events-none -z-10" />

      {/* Header Dashboard Nav */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-900 pb-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-wide flex items-center gap-2">
            StellarFlow <Sparkles className="w-5 h-5 text-purple-400 animate-pulse-subtle" />
          </h1>
          <p className="text-sm text-slate-400">Manage your Testnet assets securely</p>
        </div>
        <button
          onClick={onDisconnect}
          className="flex items-center justify-center gap-2 px-4 py-2 border border-rose-500/20 bg-rose-500/5 hover:bg-rose-500/10 text-rose-400 rounded-xl text-sm font-medium transition-all duration-300 w-fit cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Disconnect Bridge</span>
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Stats & Faucet (5 cols) */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* Balance card */}
          <GlassPanel glowColor="purple" className="relative overflow-hidden">
            <div className="absolute top-0 right-0 p-3">
              <button
                onClick={onRefreshBalance}
                disabled={isLoadingBalance}
                className="p-2 hover:bg-white/5 text-slate-400 hover:text-white rounded-lg transition-all focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                title="Refresh Balance"
              >
                <RefreshCw className={`w-4 h-4 ${isLoadingBalance ? 'animate-spin' : ''}`} />
              </button>
            </div>

            {isLoadingBalance ? (
              <BalanceSkeleton />
            ) : (
              <div className="space-y-4">
                <div>
                  <h3 className="text-xs font-display tracking-widest text-purple-400 uppercase font-semibold">
                    Bridge Balance
                  </h3>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight">
                      {parseFloat(balance).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 7 })}
                    </span>
                    <span className="text-xl font-medium text-purple-300">XLM</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-900 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Target Network</span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-medium">
                      Testnet Only
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Stellar Address</span>
                    <div className="flex items-center gap-1.5 font-mono text-slate-300 bg-slate-950/40 px-2 py-1 rounded border border-slate-900/60">
                      <span>{truncateAddress(address)}</span>
                      <button
                        onClick={handleCopyAddress}
                        className="hover:text-purple-400 transition-colors focus:outline-none cursor-pointer"
                        title="Copy Address"
                      >
                        {copiedAddress ? <Check className="w-3.5 h-3.5 text-teal-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </GlassPanel>

          {/* Testnet Friendbot Faucet card */}
          <GlassPanel glowColor="teal" className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-teal-500/10 border border-teal-500/20 rounded-xl text-teal-400">
                <PlusCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-display font-semibold text-white">Friendbot Faucet</h3>
                <p className="text-xs text-slate-400">Instantly acquire test XLM</p>
              </div>
            </div>
            
            <p className="text-sm text-slate-400 leading-relaxed">
              If your wallet is empty, invoke Friendbot to fund it with 10,000 Testnet XLM. 
              This will activate your account on the Stellar ledger.
            </p>

            <button
              onClick={onFund}
              disabled={isFunding || isLoadingBalance}
              className="w-full py-3 rounded-xl text-white font-medium flex items-center justify-center space-x-2 cosmic-teal-button cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-sm"
            >
              <RefreshCw className={`w-4 h-4 ${isFunding ? 'animate-spin' : ''}`} />
              <span>{isFunding ? 'Acquiring Assets...' : 'Fund Wallet (10,000 XLM)'}</span>
            </button>
          </GlassPanel>

        </div>

        {/* Right Side: Send XLM section (7 cols) */}
        <div className="lg:col-span-7">
          <GlassPanel className="h-full flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-500/10 border border-purple-500/20 rounded-xl text-purple-400">
                  <Send className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-display font-semibold text-white">Payment Terminal</h3>
                  <p className="text-xs text-slate-400">Transfer native XLM instantly</p>
                </div>
              </div>

              <form onSubmit={handleSubmitPayment} className="space-y-5">
                {/* Recipient Address */}
                <div className="space-y-2">
                  <label htmlFor="recipient" className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Recipient Stellar Address
                  </label>
                  <input
                    id="recipient"
                    type="text"
                    placeholder="G..."
                    value={recipient}
                    onChange={handleRecipientChange}
                    disabled={isSending || isFunding}
                    className="w-full px-4 py-3.5 rounded-xl font-mono text-sm text-slate-200 glass-input placeholder:text-slate-600 disabled:opacity-50"
                  />
                  {recipientError && (
                    <p className="text-xs text-rose-500 font-medium">{recipientError}</p>
                  )}
                </div>

                {/* Amount */}
                <div className="space-y-2">
                  <label htmlFor="amount" className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Amount (XLM)
                  </label>
                  <div className="relative">
                    <input
                      id="amount"
                      type="number"
                      step="any"
                      placeholder="0.00"
                      value={amount}
                      onChange={handleAmountChange}
                      disabled={isSending || isFunding}
                      className="w-full px-4 py-3.5 rounded-xl text-sm text-slate-200 glass-input placeholder:text-slate-600 disabled:opacity-50 pr-16"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400">
                      XLM
                    </div>
                  </div>
                  {amountError && (
                    <p className="text-xs text-rose-500 font-medium">{amountError}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSending || isFunding || !!recipientError || !!amountError}
                  className="w-full py-4 rounded-xl text-white font-medium flex items-center justify-center space-x-2 cosmic-glow-button cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className={`w-4 h-4 ${isSending ? 'animate-bounce' : ''}`} />
                  <span>{isSending ? 'Broadcasting Tx...' : 'Send XLM'}</span>
                </button>
              </form>
            </div>

            {/* Live Fee notice */}
            <div className="pt-4 border-t border-slate-900/60 text-xs text-slate-500 flex justify-between items-center">
              <span>Network fee: ~0.00001 XLM (100 stroops)</span>
              <span>Settlement speed: ~2-5s</span>
            </div>
          </GlassPanel>
        </div>

      </div>

      {/* Bottom Section: Recent Ledger Logs */}
      <GlassPanel className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-slate-500/10 border border-slate-500/20 rounded-xl text-slate-400">
            <History className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-display font-semibold text-white">Recent Transactions</h3>
            <p className="text-xs text-slate-400">Transaction records saved locally in the browser</p>
          </div>
        </div>

        {transactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-center space-y-2 border border-dashed border-slate-800 rounded-2xl bg-slate-950/20">
            <p className="text-slate-400 text-sm">No transaction records found on this device.</p>
            <p className="text-slate-600 text-xs font-light">Your completed transfers will manifest here.</p>
          </div>
        ) : (
          <div className="overflow-x-auto -mx-6 md:-mx-8">
            <div className="inline-block min-w-full align-middle px-6 md:px-8">
              <table className="min-w-full divide-y divide-slate-900">
                <thead>
                  <tr className="text-left text-xs uppercase tracking-wider text-slate-400 font-semibold">
                    <th className="py-3.5">Recipient</th>
                    <th className="py-3.5">Amount</th>
                    <th className="py-3.5">Date</th>
                    <th className="py-3.5">Tx Hash</th>
                    <th className="py-3.5 text-right">View Ledger</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900 text-slate-300 text-sm font-medium">
                  {transactions.map((tx) => (
                    <tr key={tx.hash} className="hover:bg-white/1 flex-row">
                      <td className="py-4 font-mono text-slate-400 text-xs">
                        {truncateAddress(tx.recipient)}
                      </td>
                      <td className="py-4 text-white">
                        {tx.amount} XLM
                      </td>
                      <td className="py-4 text-xs text-slate-400">
                        {new Date(tx.timestamp).toLocaleString()}
                      </td>
                      <td className="py-4">
                        <div className="flex items-center gap-1.5 font-mono text-slate-400 text-xs">
                          <span>{truncateHash(tx.hash)}</span>
                          <button
                            onClick={() => handleCopyHash(tx.hash)}
                            className="hover:text-purple-400 transition-colors focus:outline-none cursor-pointer"
                            title="Copy Transaction Hash"
                          >
                            {copiedTxHash === tx.hash ? (
                              <Check className="w-3.5 h-3.5 text-teal-400" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </td>
                      <td className="py-4 text-right">
                        <a
                          href={`https://stellar.expert/explorer/testnet/tx/${tx.hash}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-purple-400 hover:text-purple-300 transition-colors font-medium"
                        >
                          <span>Explorer</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </GlassPanel>
    </div>
  );
}
