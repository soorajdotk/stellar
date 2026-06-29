import React, { useState, useEffect } from 'react';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import ParticleBackground from './components/ParticleBackground';
import ErrorBoundary from './components/ErrorBoundary';
import Toast from './components/Toast';
import { 
  checkFreighterInstalled, 
  connectFreighter, 
  fetchXlmBalance, 
  fundWithFriendbot, 
  sendXlm 
} from './services/stellar';
import { Sparkles, Flame } from 'lucide-react';

export default function App() {
  const [address, setAddress] = useState(() => {
    return localStorage.getItem('stellarflow_address') || null;
  });
  const [balance, setBalance] = useState('0.0000000');
  const [isConnecting, setIsConnecting] = useState(false);
  const [isLoadingBalance, setIsLoadingBalance] = useState(false);
  const [isFunding, setIsFunding] = useState(false);
  const [isFreighterInstalled, setIsFreighterInstalled] = useState(false);
  
  // Toast notifications state
  const [toast, setToast] = useState({ message: '', type: 'info' });

  // Stored transactions state
  const [transactions, setTransactions] = useState(() => {
    const cached = localStorage.getItem('stellarflow_transactions');
    return cached ? JSON.parse(cached) : [];
  });

  // Verify Freighter wallet installation status on startup
  useEffect(() => {
    async function checkWallet() {
      const installed = await checkFreighterInstalled();
      setIsFreighterInstalled(installed);
    }
    checkWallet();
  }, []);

  // Fetch balance when address changes or is refreshed
  useEffect(() => {
    if (address) {
      loadBalance();
    }
  }, [address]);

  // Load XLM balance from Horizon
  const loadBalance = async () => {
    if (!address) return;
    try {
      setIsLoadingBalance(true);
      const fetchedBalance = await fetchXlmBalance(address);
      setBalance(fetchedBalance);
    } catch (e) {
      triggerToast(e.message || 'Could not fetch balance from Stellar Testnet.', 'error');
    } finally {
      setIsLoadingBalance(false);
    }
  };

  // Helper to trigger toast messages
  const triggerToast = (message, type = 'info') => {
    setToast({ message, type });
  };

  const handleCloseToast = () => {
    setToast({ message: '', type: 'info' });
  };

  // Connect Freighter wallet
  const handleConnectWallet = async () => {
    try {
      setIsConnecting(true);
      const connectedAddress = await connectFreighter();
      setAddress(connectedAddress);
      localStorage.setItem('stellarflow_address', connectedAddress);
      triggerToast('Wallet connected successfully!', 'success');
    } catch (e) {
      triggerToast(e.message || 'Freighter connection rejected.', 'error');
    } finally {
      setIsConnecting(false);
    }
  };

  // Disconnect wallet
  const handleDisconnectWallet = () => {
    setAddress(null);
    setBalance('0.0000000');
    localStorage.removeItem('stellarflow_address');
    triggerToast('Wallet disconnected.', 'info');
  };

  // Request assets from Friendbot faucet
  const handleFundAccount = async () => {
    if (!address) return;
    try {
      setIsFunding(true);
      triggerToast('Querying Friendbot faucet...', 'info');
      await fundWithFriendbot(address);
      triggerToast('Successfully funded 10,000 Testnet XLM!', 'success');
      // Refresh balance after funding completes
      await loadBalance();
    } catch (e) {
      triggerToast(e.message || 'Friendbot is currently rate-limited. Try again shortly.', 'error');
    } finally {
      setIsFunding(false);
    }
  };

  // Submit XLM transfer transaction
  const handleSendTransaction = async (recipientAddress, amount) => {
    if (!address) return;
    try {
      triggerToast('Awaiting signature in Freighter...', 'info');
      const txResult = await sendXlm(address, recipientAddress, amount);
      
      triggerToast(`Transaction submitted successfully! Hash: ${txResult.hash.substring(0, 10)}...`, 'success');
      
      // Store transaction in history
      const newTx = {
        recipient: recipientAddress,
        amount,
        hash: txResult.hash,
        timestamp: Date.now(),
      };
      
      const updatedTxs = [newTx, ...transactions];
      setTransactions(updatedTxs);
      localStorage.setItem('stellarflow_transactions', JSON.stringify(updatedTxs));

      // Reload balance after payment
      await loadBalance();
      return txResult;
    } catch (e) {
      triggerToast(e.message || 'Transaction submission failed.', 'error');
      throw e;
    }
  };

  return (
    <ErrorBoundary>
      {/* Particle constellation canvas background */}
      <ParticleBackground />

      {/* Floating Header */}
      <header className="w-full max-w-7xl mx-auto px-4 md:px-8 py-6 flex items-center justify-between border-b border-white/5 relative z-10">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 rounded-xl bg-purple-600/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
            <Flame className="w-5 h-5 fill-purple-400/20 animate-pulse-subtle" />
          </div>
          <span className="font-display font-bold text-lg tracking-wider bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
            STELLARFLOW
          </span>
        </div>

        {address && (
          <div className="hidden sm:flex items-center space-x-3 text-xs">
            <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Horizon Connected</span>
            </div>
            <div className="px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-slate-400 font-medium font-mono">
              {address.substring(0, 6)}...{address.substring(address.length - 6)}
            </div>
          </div>
        )}
      </header>

      {/* Main Pages Router */}
      <main className="flex-1 flex flex-col w-full relative z-10">
        {!address ? (
          <Home 
            onConnect={handleConnectWallet} 
            isConnecting={isConnecting}
            isFreighterInstalled={isFreighterInstalled}
          />
        ) : (
          <Dashboard
            address={address}
            balance={balance}
            isLoadingBalance={isLoadingBalance}
            onRefreshBalance={loadBalance}
            onDisconnect={handleDisconnectWallet}
            onSend={handleSendTransaction}
            onFund={handleFundAccount}
            isFunding={isFunding}
            transactions={transactions}
            showToast={triggerToast}
          />
        )}
      </main>

      {/* Footer bar */}
      <footer className="w-full max-w-7xl mx-auto px-4 md:px-8 py-8 border-t border-white/5 text-center text-xs text-slate-600 relative z-10 mt-auto">
        <p>&copy; {new Date().getFullYear()} StellarFlow Portal. Powered by Stellar Testnet.</p>
        <p className="mt-1 text-[10px] text-slate-700">Created for the Level 1 White Belt Submission challenge.</p>
      </footer>

      {/* Global slide-in feedback popup toast */}
      <Toast 
        message={toast.message} 
        type={toast.type} 
        onClose={handleCloseToast} 
      />
    </ErrorBoundary>
  );
}
