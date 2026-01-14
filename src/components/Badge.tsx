import React from 'react'

const Badge = ({ children, type }: { children: React.ReactNode, type: 'green' | 'red' | 'gray' }) => {
const styles =
    type === 'green'
      ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
      : type === 'red'
      ? 'bg-rose-500/10 text-rose-500 border-rose-500/20'
      : 'bg-gray-500/10 text-gray-500 border-gray-500/20';

  return (
    <span className={`px-2 py-0.5 text-xs font-medium rounded border ${styles} flex items-center gap-1`}>
      {children}
    </span>
  );
};

export default Badge