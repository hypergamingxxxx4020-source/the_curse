import React from 'react';
import { motion } from 'framer-motion';
import { Skull, Calendar, AlertTriangle } from 'lucide-react';

const victims = [
  { name: 'Partner #1', duration: '4 months', year: '2021', status: 'cursed' },
  { name: 'Partner #2', duration: '2 months', year: '2022', status: 'cursed' },
  { name: 'Partner #3', duration: '5 months', year: '2022', status: 'cursed' },
  { name: 'Partner #4', duration: '3 months', year: '2023', status: 'cursed' },
  { name: 'Partner #5', duration: '1 month', year: '2023', status: 'cursed' },
  { name: 'Current Partner', duration: '???', year: '2024', status: 'active' },
];

export default function VictimsList() {
  return (
    <div className="space-y-3">
      <h3 className="text-lg font-bold text-purple-300 flex items-center gap-2">
        <Skull className="w-5 h-5" />
        The Cursed Timeline
      </h3>
      
      <div className="space-y-2">
        {victims.map((victim, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`flex items-center justify-between p-3 rounded-xl border ${
              victim.status === 'active' 
                ? 'bg-amber-500/10 border-amber-500/30' 
                : 'bg-purple-900/20 border-purple-500/20'
            }`}
          >
            <div className="flex items-center gap-3">
              {victim.status === 'active' ? (
                <AlertTriangle className="w-4 h-4 text-amber-400 animate-pulse" />
              ) : (
                <Skull className="w-4 h-4 text-purple-400" />
              )}
              <span className={victim.status === 'active' ? 'text-amber-300 font-bold' : 'text-gray-300'}>
                {victim.name}
              </span>
            </div>
            
            <div className="flex items-center gap-4 text-sm">
              <span className="text-gray-400">{victim.duration}</span>
              <span className="flex items-center gap-1 text-gray-500">
                <Calendar className="w-3 h-3" />
                {victim.year}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}