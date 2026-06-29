import React from 'react';
import GlassPanel from '../components/GlassPanel';
import { Wallet, Compass, Activity, ArrowRight, ShieldCheck } from 'lucide-react';

/**
 * Home page for StellarFlow. Displays Hero section and features.
 *
 * @param {object} props
 * @param {function} props.onConnect - Connect wallet event handler
 * @param {boolean} props.isConnecting - True if wallet connection is in progress
 * @param {boolean} props.isFreighterInstalled - True if Freighter is detected
 */
export default function Home({ onConnect, isConnecting, isFreighterInstalled }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 md:px-8 py-12 md:py-20 relative">
      {/* Immersive space background glowing auroras */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] rounded-full aurora-bg-1 animate-nebula-slow -z-10" />
      <div className="absolute bottom-1/4 left-1/3 w-[250px] md:w-[450px] h-[250px] md:h-[450px] rounded-full aurora-bg-2 animate-aurora-glow -z-10" />

      {/* Hero Section */}
      <div className="max-w-4xl w-full text-center space-y-6 md:space-y-8 animate-float-slow">
        <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-medium tracking-wider text-purple-300 uppercase">
          <span>Stellar Testnet Portal</span>
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-bold tracking-tight text-white leading-tight">
          Navigate the Stellar{' '}
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-teal-400 bg-clip-text text-transparent">
            Constellation
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-slate-400 font-light leading-relaxed">
          StellarFlow is a premium glassmorphic gateway built for the White Belt challenge.
          Bridge transactions, check ledger balances, and tap the testnet faucet in real-time.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          {isFreighterInstalled ? (
            <button
              onClick={onConnect}
              disabled={isConnecting}
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-white font-medium flex items-center justify-center space-x-3 cosmic-glow-button cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Wallet className="w-5 h-5" />
              <span>{isConnecting ? 'Linking Coordinates...' : 'Connect Freighter Wallet'}</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          ) : (
            <a
              href="https://www.freighter.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-white font-medium flex items-center justify-center space-x-3 bg-slate-900 border border-slate-800 hover:border-purple-500/40 hover:bg-slate-900/60 transition-all cursor-pointer"
            >
              <Wallet className="w-5 h-5 text-rose-500" />
              <span>Get Freighter Wallet</span>
            </a>
          )}
        </div>
      </div>

      {/* Feature Highlights Grid */}
      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 md:mt-24">
        <GlassPanel interactive glowColor="purple" className="flex flex-col space-y-4">
          <div className="p-3 bg-purple-500/10 border border-purple-500/20 rounded-xl text-purple-400 w-fit">
            <Compass className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-display font-semibold text-white">Freighter Connected</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Integrate securely using Freighter Wallet. Authorize transactions without ever sharing private seed phrases.
          </p>
        </GlassPanel>

        <GlassPanel interactive glowColor="teal" className="flex flex-col space-y-4">
          <div className="p-3 bg-teal-500/10 border border-teal-500/20 rounded-xl text-teal-400 w-fit">
            <Activity className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-display font-semibold text-white">Horizon Stream</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Check real-time native XLM balances, monitor account states, and request test assets via the friendbot faucet.
          </p>
        </GlassPanel>

        <GlassPanel interactive glowColor="none" className="flex flex-col space-y-4">
          <div className="p-3 bg-slate-500/10 border border-slate-500/20 rounded-xl text-slate-400 w-fit">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-display font-semibold text-white">Immutable Ledger</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Commit transactions to the Stellar Testnet. View transaction hashes, verify ledger results, and log records locally.
          </p>
        </GlassPanel>
      </div>
    </div>
  );
}
