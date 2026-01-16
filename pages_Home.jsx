import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Skull, ArrowRight, Sparkles, AlertTriangle, TrendingUp } from 'lucide-react';
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 py-12">
      {/* Floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-20 left-10 text-4xl opacity-20"
        >
          💀
        </motion.div>
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 5, repeat: Infinity, delay: 1 }}
          className="absolute top-40 right-20 text-3xl opacity-20"
        >
          💔
        </motion.div>
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: 2 }}
          className="absolute bottom-40 left-20 text-3xl opacity-20"
        >
          🎰
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-3xl relative z-10"
      >
        {/* Logo */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.8 }}
          className="inline-block mb-8"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-purple-500/30 blur-3xl rounded-full" />
            <div className="relative p-6 rounded-full bg-gradient-to-br from-purple-900/60 to-black/80 border border-purple-500/30">
              <Skull className="w-20 h-20 text-purple-400 flicker" />
            </div>
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-5xl md:text-7xl font-black mb-4"
        >
          <span className="bg-gradient-to-r from-purple-400 via-violet-400 to-purple-300 bg-clip-text text-transparent">
            THE CURSE
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-xl md:text-2xl text-gray-400 mb-2"
        >
          of Wyatt Seelow
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex items-center justify-center gap-2 mb-8"
        >
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-purple-500/50" />
          <Sparkles className="w-4 h-4 text-purple-400" />
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-purple-500/50" />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-gray-300 text-lg md:text-xl mb-8 max-w-xl mx-auto"
        >
          Will his current partner escape the legendary curse? 
          Place your <span className="text-amber-400 font-bold">FAKE</span> bets and find out.
        </motion.p>

        {/* Stats preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-10"
        >
          <div className="px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20">
            <span className="text-purple-400 font-bold">100%</span>
            <span className="text-gray-400 ml-2">Curse Rate</span>
          </div>
          <div className="px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20">
            <span className="text-amber-400 font-bold">5+</span>
            <span className="text-gray-400 ml-2">Victims</span>
          </div>
          <div className="px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20">
            <span className="text-red-400 font-bold">ACTIVE</span>
            <span className="text-gray-400 ml-2">Current Target</span>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link to={createPageUrl('PlaceBets')}>
            <Button 
              size="lg"
              className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-black font-bold px-8 py-6 text-lg rounded-xl"
            >
              <TrendingUp className="w-5 h-5 mr-2" />
              Place Your Bets
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
          
          <Link to={createPageUrl('WhatsTheCurse')}>
            <Button 
              size="lg"
              variant="outline"
              className="border-purple-500/30 text-purple-400 hover:bg-purple-500/10 px-8 py-6 text-lg rounded-xl"
            >
              <AlertTriangle className="w-5 h-5 mr-2" />
              Learn The Curse
            </Button>
          </Link>
        </motion.div>

        {/* Disclaimer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="text-gray-600 text-sm mt-12"
        >
          ⚠️ 100% fake gambling. No real money. Just chaos and entertainment.
        </motion.p>
      </motion.div>
    </div>
  );
}