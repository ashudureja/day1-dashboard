import React from 'react'
import { motion } from 'framer-motion';
import Badge from './Badge';

interface MetricCardProps {
  value: string;
  subValue?: string;
  badgeValue?: string;
  badgeColor?: 'green' | 'red' | 'gray';
  label?: string;
  icon: React.ReactNode;
  showTrend?: boolean;
}

const MetricCard = ({ value, label, badgeValue, badgeColor, icon, subValue }: MetricCardProps) => (
  <motion.div 
    initial={{ opacity: 0,   filter: "blur(50px)",  }}
    animate={{ opacity: 1,  filter: "blur(0px)",}}
    transition={{ duration: 0.6, ease: "circIn" }}
    className="bg-zinc-900/50 relative border border-zinc-800/60 p-5 rounded-xl flex flex-col justify-between  overflow-hidden group hover:border-zinc-700/60 transition-colors"
  >
    <div className="flex justify-between items-start mb-2">
      <div className="flex items-center gap-3">
        <motion.h3 
         
    className="text-3xl font-mono font-semibold text-white tracking-tighter backdrop-blur-sm bg-white/5 px-2 py-1 rounded-lg">
          {value}
        </motion.h3>
        {badgeValue && (
          <div className="backdrop-blur-sm bg-white/5 rounded-lg">
            <Badge type={badgeColor || 'green'}>
              {badgeValue}
            </Badge>
          </div>
        )}
      </div>
      <div className="text-zinc-600 absolute top-2 right-2 p-1.5 bg-zinc-800/50 backdrop-blur-sm rounded-lg group-hover:text-zinc-400 transition-colors">
        {icon}
      </div>
    </div>
    <div className="flex items-center gap-2 text-sm text-zinc-500 font-medium">
      {label && <span>{label}</span>}
      {subValue && <span className="text-zinc-400">{subValue}</span>}
    </div>
    {/* Subtle gradient glow effect */}
    <div className="absolute -top-10 -right-10 w-24 h-24 bg-white/5 blur-2xl rounded-full pointer-events-none" />
  </motion.div>
);

export default MetricCard;