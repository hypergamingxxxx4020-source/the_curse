import React from 'react';
import { motion } from 'framer-motion';
import { Skull, Heart, HeartCrack, Timer, Sparkles, Zap } from 'lucide-react';
import BetCard from '@/components/betting/BetCard';
import StatsDisplay from '@/components/betting/StatsDisplay';
import VictimsList from '@/components/curse/VictimsList';

const bettingOptions = [
  {
    title: 'Curse Strikes Again',
    description: 'Current relationship ends within 6 months',
    odds: 1.2,
    trend: 'up',
    icon: HeartCrack
  },
  {
    title: 'Against All Odds',
    description: 'Relationship survives past 1 year',
    odds: 15.5,
    trend: 'down',
    icon: Heart
  },
  {
    title: 'Speed Run',
    description: 'Breakup within 30 days',
    odds: 3.8,
    trend: 'up',
    icon: Timer
  },
  {
    title: 'The Miracle',
    description: 'They get engaged',
    odds: 250.0,
    trend: 'down',
    icon: Sparkles
  }
];

export default function PlaceBets() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/20 border border-purple-500/30 mb-6">
          <Zap className="w-4 h-4 text-amber-400" />
          <span className="text-sm text-purple-300">Live Betting Open</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-black mb-4">
          <span className="bg-gradient-to-r from-purple-400 via-violet-400 to-purple-300 bg-clip-text text-transparent">
            Will The Curse Strike?
          </span>
        </h1>
        
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          Place your <span className="text-amber-400 font-bold">FAKE</span> bets on whether Wyatt Seelow's 
          legendary curse will claim another victim. No real money. Just vibes and chaos.
        </p>
        
        <div className="mt-6 flex items-center justify-center gap-2">
          <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-green-400 text-sm font-medium">Current partner: At Risk</span>
        </div>
      </motion.div>
      
      {/* Stats */}
      <div className="mb-10">
        <StatsDisplay />
      </div>
      
      {/* Betting Grid */}
      <div className="grid md:grid-cols-2 gap-6 mb-10">
        {bettingOptions.map((option, index) => (
          <motion.div
            key={option.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <BetCard {...option} />
          </motion.div>
        ))}
      </div>
      
      {/* Victims Timeline */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="p-6 rounded-2xl bg-gradient-to-br from-purple-900/30 to-black/40 border border-purple-500/20"
      >
        <VictimsList />
      </motion.div>
      
      {/* Disclaimer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mt-8 text-center"
      >
        <div className="inline-block p-4 rounded-xl bg-red-500/10 border border-red-500/20">
          <p className="text-red-400 text-sm font-medium">
            🎭 DISCLAIMER: This is a joke app with FAKE currency. No real gambling. 
            Please don't actually bet on people's relationships. That's weird.
          </p>
        </div>
      </motion.div>
    </div>
  );
}