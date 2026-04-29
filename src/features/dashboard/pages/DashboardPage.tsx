import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Plus, CheckCircle2, ShieldCheck, MoreHorizontal, ArrowRight } from 'lucide-react';
import { cn } from '@/shared/utils';
import Footer from '@/shared/components/layout/Footer';
import Navbar from '@/shared/components/layout/Navbar';
import { useDemoContext } from '@/core/providers/DemoProvider';
import Sidebar from '@/shared/components/layout/Sidebar';
import { useDashboardStats } from '../hooks/useDashboardStats';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { transactions } = useDemoContext();
  const { data: apiStats, loading: statsLoading } = useDashboardStats();

  const completedCount = transactions.filter((tx) => tx.status === 'Completed').length;
  const activeCount = transactions.filter((tx) => !['Completed', 'Refunded', 'Failed'].includes(tx.status)).length;
  const escrowTotal = transactions.reduce((sum, tx) => sum + tx.amount, 0);

  const stats = [
    { label: 'Total Balance (Escrow)', value: apiStats ? `$${apiStats.totalTransferred.toFixed(2)}` : `$${escrowTotal.toFixed(2)}` },
    { label: 'Active Requests', value: apiStats ? String(apiStats.activeTransactions) : String(activeCount) },
    { label: 'Completed Transfers', value: apiStats ? String(apiStats.completedTransfers) : String(completedCount) },
    { label: 'Trust Score', value: '98/100' },
  ];

  return (
    <div className="min-h-screen bg-surface-bg flex">
      <Sidebar />
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        <Navbar />
        <main className="pt-20 pb-12 px-4 sm:px-8 lg:px-10 max-w-7xl mx-auto w-full flex-1">
          <header className="flex flex-col gap-6 mb-8 lg:mb-12">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-3 mb-2">
                  <h1 className="text-2xl sm:text-3xl font-bold text-navy-900">Welcome, Tariq</h1>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-teal-50 text-teal-600 rounded-full text-[10px] font-bold ring-1 ring-teal-500/10"><CheckCircle2 size={12} className="fill-teal-500 text-white" />Verified</span>
                </motion.div>
                <p className="text-sm sm:text-base text-slate-500 font-medium leading-relaxed">Here is your institutional summary.</p>
              </div>
              <button onClick={() => navigate('/transfer/new')} className="w-full sm:w-auto px-6 py-4 sm:py-3 bg-navy-900 text-white rounded-xl font-bold text-sm hover:bg-navy-800 transition-all shadow-elevated flex items-center justify-center gap-2 shrink-0">
                <Plus size={18} />New Request
              </button>
            </div>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10">
            {stats.map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-ambient flex flex-col justify-between">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-surface-low flex items-center justify-center"><ShieldCheck className="text-slate-500 h-5 w-5" /></div>
                  <MoreHorizontal size={18} className="text-slate-400" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">{stat.label}</p>
                  <h3 className="text-2xl font-bold text-navy-900">{stat.value}</h3>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-center justify-between"><h3 className="text-lg font-bold text-navy-900">Active Transfer Requests</h3></div>
              {transactions.length === 0 && <div className="bg-white p-6 rounded-2xl border border-slate-100">No transfers yet.</div>}
              {transactions.map((item) => (
                <div key={item.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-ambient group hover:border-teal-500/30 transition-all cursor-pointer" onClick={() => navigate(`/transfer/status/${item.id}`)}>
                  <div className="flex flex-col sm:flex-row justify-between items-start mb-6 gap-6">
                    <div>
                      <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest bg-teal-50 text-teal-600 ring-1 ring-teal-500/10">{item.status}</span>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2">ID: {item.id}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl sm:text-2xl font-black text-navy-900">${item.amount.toFixed(2)} <span className="text-xs font-bold text-slate-400">{item.currency}</span></p>
                      <p className="text-xs text-slate-400">{item.source} <ArrowRight className="inline size-3" /> {item.destination}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-4 space-y-6">
              <h3 className="text-lg font-bold text-navy-900">Recent Activity</h3>
              <div className="bg-white rounded-2xl border border-slate-100 shadow-ambient overflow-hidden">
                <div className="divide-y divide-slate-50">
                  {transactions.slice(0, 5).map((tx) => (
                    <div key={tx.id} className="p-4 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-bold text-navy-900">{tx.id}</p>
                        <p className="text-[11px] text-slate-400 font-bold uppercase">{new Date(tx.createdAt).toLocaleString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-black text-navy-900">${tx.amount.toFixed(2)}</p>
                        <p className={cn('text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full inline-block mt-1', tx.status === 'Completed' ? 'bg-teal-50 text-teal-600' : 'bg-slate-50 text-slate-400')}>{tx.status}</p>
                      </div>
                    </div>
                  ))}
                  {transactions.length === 0 && <div className="p-4 text-sm text-slate-500">No recent activity.</div>}
                </div>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}
