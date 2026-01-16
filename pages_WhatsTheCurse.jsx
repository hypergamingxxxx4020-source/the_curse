import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  Skull, 
  Eye, 
  Moon, 
  Stars, 
  AlertTriangle,
  Lock,
  Sparkles
} from 'lucide-react';

export default function WhatsTheCurse() {
  const [secretPhrase, setSecretPhrase] = useState('');
  const [showError, setShowError] = useState(false);
  const navigate = useNavigate();
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (secretPhrase.toLowerCase().trim() === 'seelow toes') {
      navigate(createPageUrl('SecretTruth'));
    } else {
      setShowError(true);
      setTimeout(() => setShowError(false), 2000);
    }
  };
  
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="inline-block p-4 rounded-full bg-purple-500/20 border border-purple-500/30 mb-6">
          <Skull className="w-12 h-12 text-purple-400 float" />
        </div>
        
        <h1 className="text-4xl md:text-5xl font-black mb-4">
          <span className="bg-gradient-to-r from-purple-400 to-violet-300 bg-clip-text text-transparent">
            What is The Curse?
          </span>
        </h1>
      </motion.div>
      
      {/* Lore Sections */}
      <div className="space-y-8 mb-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="p-6 rounded-2xl bg-gradient-to-br from-purple-900/40 to-black/60 border border-purple-500/20"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-purple-500/20">
              <Moon className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white mb-2">The Legend</h2>
              <p className="text-gray-300 leading-relaxed">
                They say some people are blessed with luck in love. Wyatt Seelow... is not one of those people. 
                What started as coincidence has become legend. Every romantic partner who gets close to Wyatt 
                seems to undergo a mysterious... transformation.
              </p>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="p-6 rounded-2xl bg-gradient-to-br from-purple-900/40 to-black/60 border border-purple-500/20"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-amber-500/20">
              <AlertTriangle className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white mb-2">The Pattern</h2>
              <p className="text-gray-300 leading-relaxed">
                The statistics don't lie. 100% of Wyatt's past relationships have ended with the partner 
                experiencing a profound change in their life direction. Some call it coincidence. 
                Others call it... <span className="text-purple-400 font-bold">THE CURSE</span>.
              </p>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="p-6 rounded-2xl bg-gradient-to-br from-purple-900/40 to-black/60 border border-purple-500/20"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-violet-500/20">
              <Stars className="w-6 h-6 text-violet-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white mb-2">The Current Situation</h2>
              <p className="text-gray-300 leading-relaxed">
                A new brave soul has entered Wyatt's life. The betting pools are open. 
                Will this one break the curse? Or will they too fall victim to its 
                mysterious power? Only time will tell...
              </p>
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Secret Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="p-8 rounded-2xl bg-gradient-to-br from-black/80 to-purple-900/30 border border-purple-500/30 text-center"
      >
        <div className="inline-block p-3 rounded-full bg-purple-500/20 border border-purple-500/30 mb-4">
          <Lock className="w-8 h-8 text-purple-400" />
        </div>
        
        <h3 className="text-2xl font-bold text-white mb-2">
          Do You Know The Truth?
        </h3>
        
        <p className="text-gray-400 mb-6 max-w-md mx-auto">
          Only those who truly know the curse's secret can access the forbidden knowledge. 
          Enter the sacred phrase to reveal all...
        </p>
        
        <form onSubmit={handleSubmit} className="max-w-sm mx-auto">
          <div className="flex gap-2">
            <Input
              type="text"
              placeholder="Enter the secret phrase..."
              value={secretPhrase}
              onChange={(e) => setSecretPhrase(e.target.value)}
              className="bg-black/60 border-purple-500/30 text-white placeholder:text-gray-500 text-center"
            />
            <Button
              type="submit"
              className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700"
            >
              <Eye className="w-4 h-4" />
            </Button>
          </div>
          
          <AnimatePresence>
            {showError && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-red-400 text-sm mt-3"
              >
                That's not the sacred phrase... Try again.
              </motion.p>
            )}
          </AnimatePresence>
        </form>
        
        <p className="text-gray-600 text-xs mt-6">
          Hint: Those who know Wyatt's full name might find a clue in its... lowest parts.
        </p>
      </motion.div>
      
      {/* Fun Stats */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-8 grid grid-cols-3 gap-4 text-center"
      >
        <div className="p-4 rounded-xl bg-purple-900/20 border border-purple-500/10">
          <p className="text-3xl font-black text-purple-400">5+</p>
          <p className="text-gray-500 text-sm">Victims</p>
        </div>
        <div className="p-4 rounded-xl bg-purple-900/20 border border-purple-500/10">
          <p className="text-3xl font-black text-amber-400">100%</p>
          <p className="text-gray-500 text-sm">Success Rate</p>
        </div>
        <div className="p-4 rounded-xl bg-purple-900/20 border border-purple-500/10">
          <p className="text-3xl font-black text-red-400">∞</p>
          <p className="text-gray-500 text-sm">Power Level</p>
        </div>
      </motion.div>
    </div>
  );
}