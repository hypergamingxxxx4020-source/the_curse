import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from './utils';
import { Skull, Home, HelpCircle, Coins, LogIn } from 'lucide-react';

export default function Layout({ children, currentPageName }) {
  const isSecretPage = currentPageName === 'SecretTruth';
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0d0a12] via-[#1a1025] to-[#0d0a12] text-white">
      <style>{`
        @keyframes flicker {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
        .flicker {
          animation: flicker 3s ease-in-out infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
      
      {!isSecretPage && (
        <nav className="border-b border-purple-900/30 backdrop-blur-sm bg-black/20 sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link to={createPageUrl('Home')} className="flex items-center gap-2 group">
                <div className="relative">
                  <Skull className="w-8 h-8 text-purple-400 group-hover:text-purple-300 transition-colors flicker" />
                  <div className="absolute inset-0 bg-purple-500/20 blur-xl rounded-full" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-violet-300 bg-clip-text text-transparent">
                  THE CURSE
                </span>
              </Link>
              
              <div className="flex items-center gap-6">
                <Link 
                  to={createPageUrl('Home')}
                  className={`flex items-center gap-2 text-sm font-medium transition-all hover:text-purple-300 ${
                    currentPageName === 'Home' ? 'text-purple-400' : 'text-gray-400'
                  }`}
                >
                  <Home className="w-4 h-4" />
                  <span className="hidden sm:inline">Home</span>
                </Link>
                <Link 
                  to={createPageUrl('PlaceBets')}
                  className={`flex items-center gap-2 text-sm font-medium transition-all hover:text-purple-300 ${
                    currentPageName === 'PlaceBets' ? 'text-purple-400' : 'text-gray-400'
                  }`}
                >
                  <Skull className="w-4 h-4" />
                  <span className="hidden sm:inline">Place Bets</span>
                </Link>
                <Link 
                  to={createPageUrl('WhatsTheCurse')}
                  className={`flex items-center gap-2 text-sm font-medium transition-all hover:text-purple-300 ${
                    currentPageName === 'WhatsTheCurse' ? 'text-purple-400' : 'text-gray-400'
                  }`}
                >
                  <HelpCircle className="w-4 h-4" />
                  <span className="hidden sm:inline">What's The Curse?</span>
                </Link>
                <Link 
                  to={createPageUrl('BuyCoins')}
                  className={`flex items-center gap-2 text-sm font-medium transition-all hover:text-amber-300 ${
                    currentPageName === 'BuyCoins' ? 'text-amber-400' : 'text-gray-400'
                  }`}
                >
                  <Coins className="w-4 h-4" />
                  <span className="hidden sm:inline">Buy Coins</span>
                </Link>
                <Link 
                  to={createPageUrl('SignIn')}
                  className={`flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-lg transition-all ${
                    currentPageName === 'SignIn' 
                      ? 'bg-purple-500 text-white' 
                      : 'bg-purple-500/20 text-purple-300 hover:bg-purple-500/30'
                  }`}
                >
                  <LogIn className="w-4 h-4" />
                  <span className="hidden sm:inline">Sign In</span>
                </Link>
              </div>
            </div>
          </div>
        </nav>
      )}
      
      <main>
        {children}
      </main>
      
      {!isSecretPage && (
        <footer className="border-t border-purple-900/30 py-6 mt-12">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <p className="text-gray-500 text-xs">
              ⚠️ This is a FAKE gambling app. No real money involved. For entertainment only.
            </p>
            <p className="text-gray-600 text-xs mt-1">
              The Curse of Wyatt Seelow © {new Date().getFullYear()}
            </p>
          </div>
        </footer>
      )}
    </div>
  );
}