import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  Skull, 
  Eye, 
  ArrowLeft,
  Sparkles,
  AlertTriangle,
  Heart
} from 'lucide-react';
import { Button } from "@/components/ui/button";

export default function SecretTruth() {
  const [revealed, setRevealed] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => setRevealed(true), 2000);
    return () => clearTimeout(timer);
  }, []);
  
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full">
        {/* Dramatic Intro */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center mb-8"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", duration: 1 }}
            className="inline-block p-6 rounded-full bg-gradient-to-br from-purple-600/30 to-pink-600/30 border border-purple-500/50 mb-6"
          >
            <Eye className="w-16 h-16 text-purple-400" />
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-3xl md:text-5xl font-black mb-4"
          >
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-300 bg-clip-text text-transparent">
              YOU FOUND IT
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-gray-400 text-lg"
          >
            The forbidden truth has been revealed to you...
          </motion.p>
        </motion.div>
        
        {/* The Secret */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: revealed ? 1 : 0, scale: revealed ? 1 : 0.9 }}
          transition={{ delay: 2, duration: 0.5 }}
          className="p-8 rounded-3xl bg-gradient-to-br from-purple-900/60 via-pink-900/40 to-black/80 border border-purple-500/30 text-center"
        >
          <div className="flex justify-center gap-2 mb-6">
            <Sparkles className="w-6 h-6 text-pink-400" />
            <AlertTriangle className="w-6 h-6 text-amber-400" />
            <Sparkles className="w-6 h-6 text-pink-400" />
          </div>
          
          <h2 className="text-2xl md:text-3xl font-black text-white mb-6">
            THE TRUE NATURE OF THE CURSE
          </h2>
          
          <div className="space-y-4 text-left max-w-lg mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: revealed ? 1 : 0, x: revealed ? 0 : -20 }}
              transition={{ delay: 2.5 }}
              className="p-4 rounded-xl bg-black/40 border border-pink-500/20"
            >
              <p className="text-gray-300 leading-relaxed">
                <span className="text-pink-400 font-bold">The Pattern:</span> Every girl Wyatt dates 
                undergoes a mysterious transformation shortly after their relationship ends...
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: revealed ? 1 : 0, x: revealed ? 0 : 20 }}
              transition={{ delay: 3 }}
              className="p-4 rounded-xl bg-black/40 border border-purple-500/20"
            >
              <p className="text-gray-300 leading-relaxed">
                <span className="text-purple-400 font-bold">The Transformation:</span> They discover 
                they're actually...
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 20 }}
              transition={{ delay: 3.5 }}
              className="p-6 rounded-xl bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-blue-500/20 border border-purple-500/30"
            >
              <p className="text-2xl md:text-3xl font-black text-center">
                <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                  🏳️‍🌈 A GAY FURRY 🐺
                </span>
              </p>
            </motion.div>
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: revealed ? 1 : 0 }}
            transition={{ delay: 4 }}
            className="mt-8"
          >
            <p className="text-gray-400 italic mb-6">
              "Dating Wyatt doesn't break your heart... it helps you find your true self."
            </p>
            
            <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
              <Heart className="w-4 h-4 text-pink-500" />
              <span>100% conversion rate and counting</span>
              <Heart className="w-4 h-4 text-pink-500" />
            </div>
          </motion.div>
        </motion.div>
        
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.5 }}
          className="mt-8 text-center"
        >
          <Link to={createPageUrl('Home')}>
            <Button variant="outline" className="border-purple-500/30 text-purple-400 hover:bg-purple-500/10">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Return to the Betting Floor
            </Button>
          </Link>
          
          <p className="text-gray-600 text-xs mt-4">
            🤫 This secret is yours to keep... or share with fellow curse enthusiasts
          </p>
        </motion.div>
      </div>
    </div>
  );
}