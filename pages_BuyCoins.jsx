import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { 
  Coins, 
  Sparkles, 
  Crown, 
  Zap, 
  Gift,
  Check,
  Star,
  Skull
} from 'lucide-react';
import { toast } from 'sonner';

const coinPackages = [
  {
    id: 'starter',
    name: 'Starter Pack',
    coins: 500,
    price: '$0.00',
    originalPrice: '$4.99',
    icon: Coins,
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'from-blue-500/20 to-cyan-500/20',
    borderColor: 'border-blue-500/30',
    popular: false,
    features: ['500 Curse Coins', 'Basic betting access']
  },
  {
    id: 'popular',
    name: 'Curse Bundle',
    coins: 2500,
    price: '$0.00',
    originalPrice: '$19.99',
    icon: Sparkles,
    color: 'from-purple-500 to-violet-500',
    bgColor: 'from-purple-500/20 to-violet-500/20',
    borderColor: 'border-purple-500/30',
    popular: true,
    features: ['2,500 Curse Coins', 'Exclusive skull badge', 'Priority betting']
  },
  {
    id: 'premium',
    name: 'Mega Curse',
    coins: 10000,
    price: '$0.00',
    originalPrice: '$49.99',
    icon: Crown,
    color: 'from-amber-500 to-orange-500',
    bgColor: 'from-amber-500/20 to-orange-500/20',
    borderColor: 'border-amber-500/30',
    popular: false,
    features: ['10,000 Curse Coins', 'VIP curse insider', 'Golden skull badge', 'Early curse alerts']
  },
  {
    id: 'whale',
    name: 'Curse Whale',
    coins: 50000,
    price: '$0.00',
    originalPrice: '$199.99',
    icon: Skull,
    color: 'from-pink-500 to-rose-500',
    bgColor: 'from-pink-500/20 to-rose-500/20',
    borderColor: 'border-pink-500/30',
    popular: false,
    features: ['50,000 Curse Coins', 'Legendary status', 'Custom curse predictions', 'Direct line to Wyatt']
  }
];

export default function BuyCoins() {
  const [purchasing, setPurchasing] = useState(null);
  const [ownedCoins, setOwnedCoins] = useState(1000);

  const handlePurchase = (pkg) => {
    setPurchasing(pkg.id);
    
    setTimeout(() => {
      setOwnedCoins(prev => prev + pkg.coins);
      toast.success(
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <span>You got {pkg.coins.toLocaleString()} FREE Curse Coins!</span>
        </div>
      );
      setPurchasing(null);
    }, 1500);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/20 border border-amber-500/30 mb-6">
          <Gift className="w-4 h-4 text-amber-400" />
          <span className="text-sm text-amber-300">Everything is FREE!</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-black mb-4">
          <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-amber-300 bg-clip-text text-transparent">
            Buy Curse Coins
          </span>
        </h1>
        
        <p className="text-gray-400 max-w-xl mx-auto">
          Get more fake coins to place more fake bets. 
          <span className="text-amber-400 font-bold"> All packages are 100% FREE</span> because this isn't real gambling!
        </p>

        {/* Current Balance */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-3 mt-6 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-900/40 to-black/40 border border-purple-500/20"
        >
          <Coins className="w-6 h-6 text-amber-400" />
          <div className="text-left">
            <p className="text-xs text-gray-400">Your Balance</p>
            <p className="text-2xl font-bold text-white">{ownedCoins.toLocaleString()}</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Packages Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {coinPackages.map((pkg, index) => (
          <motion.div
            key={pkg.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`relative rounded-2xl bg-gradient-to-br ${pkg.bgColor} border ${pkg.borderColor} p-6 ${
              pkg.popular ? 'ring-2 ring-purple-500 ring-offset-2 ring-offset-[#0d0a12]' : ''
            }`}
          >
            {pkg.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-purple-500 to-violet-500 text-xs font-bold text-white flex items-center gap-1">
                <Star className="w-3 h-3" /> MOST POPULAR
              </div>
            )}

            <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${pkg.color} mb-4`}>
              <pkg.icon className="w-6 h-6 text-white" />
            </div>

            <h3 className="text-xl font-bold text-white mb-1">{pkg.name}</h3>
            
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-3xl font-black text-amber-400">{pkg.coins.toLocaleString()}</span>
              <span className="text-gray-400 text-sm">coins</span>
            </div>

            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl font-bold text-green-400">{pkg.price}</span>
              <span className="text-gray-500 line-through text-sm">{pkg.originalPrice}</span>
            </div>

            <ul className="space-y-2 mb-6">
              {pkg.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-green-400" />
                  {feature}
                </li>
              ))}
            </ul>

            <Button
              onClick={() => handlePurchase(pkg)}
              disabled={purchasing === pkg.id}
              className={`w-full bg-gradient-to-r ${pkg.color} hover:opacity-90 font-bold`}
            >
              {purchasing === pkg.id ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Getting Coins...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  Get Free Coins
                </div>
              )}
            </Button>
          </motion.div>
        ))}
      </div>

      {/* Daily Bonus */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="p-6 rounded-2xl bg-gradient-to-r from-green-500/10 via-emerald-500/10 to-green-500/10 border border-green-500/20 text-center"
      >
        <Gift className="w-10 h-10 text-green-400 mx-auto mb-3" />
        <h3 className="text-xl font-bold text-white mb-2">Daily Free Bonus!</h3>
        <p className="text-gray-400 mb-4">Come back every day to claim 100 free Curse Coins!</p>
        <Button
          onClick={() => {
            setOwnedCoins(prev => prev + 100);
            toast.success('Claimed 100 daily bonus coins! 🎁');
          }}
          className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 font-bold"
        >
          <Gift className="w-4 h-4 mr-2" />
          Claim Daily Bonus
        </Button>
      </motion.div>

      {/* Disclaimer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mt-8 text-center"
      >
        <div className="inline-block p-4 rounded-xl bg-purple-500/10 border border-purple-500/20">
          <p className="text-purple-300 text-sm">
            💜 All coins are completely FREE and have no real-world value. 
            This is a parody app - no actual transactions occur.
          </p>
        </div>
      </motion.div>
    </div>
  );
}