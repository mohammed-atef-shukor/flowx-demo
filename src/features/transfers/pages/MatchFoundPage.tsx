import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle2, ShieldCheck, ArrowRight, ArrowLeftRight, Zap } from 'lucide-react';
import { cn } from '@/shared/utils';
import { useDemoContext } from '@/core/providers/DemoProvider';
import { Sidebar } from 'lucide-react';
export default function MatchFoundPage() {
  const navigate = useNavigate();
  const { activeTx, confirmMatch } = useDemoContext();

  const amountLabel = activeTx ? `${activeTx.amount.toFixed(2)} ${activeTx.currency}` : '750.00 USD';

  return (
    <div className="min-h-screen bg-navy-900 flex text-white overflow-hidden">
      <Sidebar />
      <div className="flex-1 lg:pl-64 flex flex-col">
        <div className="h-16 border-b border-white/5" />
        <main className="flex-1 flex flex-col items-center justify-center p-4 sm:p-10 relative">
          <div className="relative z-10 w-full max-w-2xl text-center">
            <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', damping: 15, stiffness: 100 }} className="w-20 h-20 sm:w-24 sm:h-24 bg-teal-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_50px_rgba(6,182,212,0.4)]">
              <CheckCircle2 size={40} className="text-navy-900 sm:size-48" />
            </motion.div>

            <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="text-3xl sm:text-5xl font-black tracking-tighter mb-4">Match Found!</motion.h1>
            <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }} className="text-base sm:text-lg text-slate-400 mb-10 sm:mb-12 max-w-sm mx-auto leading-relaxed font-medium">We've successfully matched your transfer request with a verified counterparty.</motion.p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 mb-12 relative">
              <div className="w-full sm:w-auto flex-1 bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-[2rem] flex flex-col items-center gap-4">
                <p className="text-sm font-bold tracking-tight">Tariq J.</p>
                <p className="text-[10px] uppercase font-black tracking-[0.2em] text-teal-500">Merchant</p>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="relative w-12 h-12 bg-teal-500/10 rounded-full flex items-center justify-center border border-teal-500/30"><ArrowLeftRight className="text-teal-500" size={20} /></div>
                <div className="px-3 py-1 bg-teal-500 text-navy-900 rounded-full text-[10px] font-black uppercase tracking-widest">Matched</div>
              </div>
              <div className="w-full sm:w-auto flex-1 bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-[2rem] flex flex-col items-center gap-4">
                <Zap className="text-teal-400" size={32} />
                <p className="text-sm font-bold tracking-tight">Agent AL-Z</p>
                <p className="text-[10px] uppercase font-black tracking-[0.2em] text-slate-500">Institution</p>
              </div>
            </div>

            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.7 }} className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 mb-12 flex flex-col sm:flex-row justify-between items-center gap-8">
              <div className="sm:text-left">
                <p className="text-[10px] uppercase font-black tracking-[0.2em] text-slate-500 mb-1">Transfer Capacity</p>
                <p className="text-3xl font-black">{amountLabel}</p>
              </div>
              <button
                onClick={() => {
                  confirmMatch();
                  navigate('/transfer/awaiting-deposit');
                }}
                className="w-full sm:w-auto px-10 py-5 bg-teal-500 text-navy-900 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-teal-400 transition-all shadow-glow flex items-center justify-center gap-3 group"
              >
                Confirm Match
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-slate-500">
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest"><ShieldCheck size={16} className="text-teal-500" />Escrow Protected</div>
              <div className="w-1 h-1 bg-slate-700 rounded-full hidden sm:block" />
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest"><Zap size={16} className="text-teal-500" />Instant Settlement</div>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
}
