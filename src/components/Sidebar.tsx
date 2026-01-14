import React from 'react'
import { useState } from 'react';
import { 
  LayoutGrid, Share2, Box, ArrowRightLeft, 
  Server, Shield, Activity, Network, 
  X
} from 'lucide-react'
import { circIn, motion, Variants } from 'framer-motion';

interface SidebarProps {
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (value: boolean) => void;
}

const Sidebar = ({ isMobileMenuOpen, setIsMobileMenuOpen }: SidebarProps) => {

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        
      }
    }
  };

  return (
    <>
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/80 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
      
      <motion.aside 
        initial={{ translateX: "-100%" }} 
        animate={{ translateX: 0 }} 
        transition={{ duration: 0.3, ease: "easeOut" }} 
        className={`
          fixed lg:static inset-y-0 left-0 z-50 w-64 border-r border-dotted border-white/15
          flex flex-col bg-zinc-950/95 lg:bg-zinc-950/50 backdrop-blur-md lg:backdrop-blur-sm
          transition-transform duration-300 ease-in-out
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="h-16 flex items-center justify-between px-6">
          <div className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
            XSENSE
          </div>
          <button 
            className="lg:hidden text-zinc-400 hover:text-white"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <motion.div 
          className="flex-1 overflow-y-auto py-4 space-y-1"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <SectionHeader label="Platform" />
          <SidebarItem icon={LayoutGrid} label="Overview" active />
          <SidebarItem icon={Network} label="Graph" />
          <SidebarItem icon={Box} label="Workspaces" />
          
          <SectionHeader label="Gateway" />
          <SidebarItem icon={ArrowRightLeft} label="Traffic" />
          <SidebarItem icon={Server} label="Upstreams" />
          <SidebarItem icon={Shield} label="Policies" />
          
          <SectionHeader label="Mesh" />
          <SidebarItem icon={Activity} label="Observability" />
          <SidebarItem icon={Share2} label="Topology" />
        </motion.div>

        <div className="p-4 border-t border-zinc-800/60">
          <div className="flex items-center gap-3 hover:bg-zinc-900 p-2 rounded-lg cursor-pointer transition-colors">
            <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center border border-zinc-700">
              <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className='w-full h-full object-cover'></img>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">@staromlynski</p>
              <p className="text-xs text-zinc-500 truncate">x.com</p>
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  )
}

export default Sidebar

const SidebarItem = ({ icon: Icon, label, active = false }: { icon: any, label: string, active?: boolean }) => {
  const itemVariants: Variants = {
    hidden: { 
      opacity: 0, 
     
      filter: "blur(70px)"
    },
    visible: { 
      opacity: 1, 
     
      filter: "blur(0px)",
      transition: {
        duration: 0.3,
        ease: "circIn"
      }
    }
  };

  return (
    <motion.div 
      variants={itemVariants}
      className={`flex items-center gap-3 px-4 py-2 text-sm font-medium rounded-md cursor-pointer transition-colors ${
        active ? 'bg-linear-to-r from-white/30 to transparent text-white border-l-2 border-white' : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900'
      }`}
    >
      <Icon size={18} />
      <span>{label}</span>
    </motion.div>
  );
};

const SectionHeader = ({ label }: { label: string }) => {
  const headerVariants: Variants = {
    hidden: { 
      opacity: 0, 
   
      filter: "blur(50px)"
    },
    visible: { 
      opacity: 1, 
      
      filter: "blur(0px)",
      transition: {
        duration: 0.4,
        ease: "circIn"
      }
    }
  };

  return (
    <motion.div 
      variants={headerVariants}
      className="px-4 mt-6 mb-2 text-xs font-bold tracking-wider text-zinc-600 uppercase"
    >
      {label}
    </motion.div>
  );
};