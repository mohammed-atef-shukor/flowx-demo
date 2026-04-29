import React, { useMemo, useState } from 'react';
import { Shield, Users, Activity, Filter, Search } from 'lucide-react';
import { cn } from '@/shared/utils';
import Footer from '@/shared/components/layout/Footer';
import Navbar from '@/shared/components/layout/Navbar';
import { useDemoContext } from '@/core/providers/DemoProvider';
import { Sidebar } from 'lucide-react';

export default function AdminDashboardPage() {
  const { transactions, config, setConfig, resetDemo, resolveDispute, adminApprove, adminRefund } = useDemoContext();
  const [fxRate, setFxRate] = useState(config.exchangeRate);
  const [fee, setFee] = useState(config.feePercent);

  const completedVolume = useMemo(
    () => transactions.filter((tx) => tx.status === 'Completed').reduce((sum, tx) => sum + tx.amount, 0),
    [transactions]
  );
  const underReviewCount = transactions.filter((tx) => tx.status === 'Under Review').length;

  const disputed = transactions.filter((tx) => tx.status === 'Disputed');
  const risk = transactions.filter((tx) => tx.status === 'Under Review');

  const adminStats = [
    { label: 'Total Volume', value: `$${completedVolume.toFixed(2)}`, icon: Activity },
    { label: 'Active Merchants', value: '1,284', icon: Users },
    { label: 'Pending Verifications', value: String(underReviewCount), icon: Shield, urgent: underReviewCount > 0 },
    { label: 'System Health', value: '99.98%', icon: Activity },
  ];

  return (
    <div className="flex min-h-screen bg-surface-bg text-navy-900">
      <Sidebar />
      <div className="flex-1 flex flex-col lg:pl-64 min-h-screen">
        <Navbar />
        <main className="pt-20 pb-12 px-4 sm:px-8 lg:px-10 max-w-7xl mx-auto w-full flex-1 space-y-8">
          <section className="bg-white rounded-2xl border border-slate-100 p-4 sm:p-6 shadow-sm">
            <details open>
              <summary className="font-black cursor-pointer">Demo Config</summary>
              <div className="mt-4 flex flex-wrap items-end gap-3">
                <label className="text-xs font-bold">FX Rate
                  <input type="number" step="0.01" value={fxRate} onChange={(e) => setFxRate(Number(e.target.value))} className="block mt-1 rounded-lg border border-slate-300 p-2" />
                </label>
                <label className="text-xs font-bold">Fee %
                  <input type="number" step="0.1" value={fee} onChange={(e) => setFee(Number(e.target.value))} className="block mt-1 rounded-lg border border-slate-300 p-2" />
                </label>
                <button onClick={() => setConfig({ exchangeRate: fxRate, feePercent: fee })} className="px-4 py-2 rounded-lg bg-navy-900 text-white font-bold">Apply</button>
                <button onClick={resetDemo} className="px-4 py-2 rounded-lg bg-slate-100 font-bold">Reset Demo</button>
              </div>
            </details>
          </section>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {adminStats.map((stat) => (
              <div key={stat.label} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', stat.urgent ? 'bg-amber-100 text-amber-700' : 'bg-teal-50 text-teal-600')}><stat.icon size={20} /></div>
                </div>
                <h3 className="text-2xl font-black text-navy-900">{stat.value}</h3>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>

          <section className="bg-white rounded-[2rem] border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-50 flex items-center justify-between">
              <h2 className="text-xl font-bold">Merchant Verification</h2>
              <div className="flex items-center gap-2">
                <Search size={16} className="text-slate-400" />
                <Filter size={16} className="text-slate-400" />
              </div>
            </div>
            <div className="p-6 text-sm text-slate-500">Institutional queue remains static in demo mode.</div>
          </section>

          <section className="bg-white rounded-[2rem] border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-50"><h2 className="text-xl font-bold">Live Transaction Log</h2></div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50/50">
                  <tr>
                    <th className="px-6 py-3 text-left">TX ID</th>
                    <th className="px-6 py-3 text-left">User</th>
                    <th className="px-6 py-3 text-left">Amount</th>
                    <th className="px-6 py-3 text-left">Status</th>
                    <th className="px-6 py-3 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((tx) => (
                    <tr key={tx.id} className="border-t border-slate-100">
                      <td className="px-6 py-3">{tx.id}</td>
                      <td className="px-6 py-3">Tariq J.</td>
                      <td className="px-6 py-3">${tx.amount.toFixed(2)}</td>
                      <td className="px-6 py-3"><span className="px-2 py-1 rounded-full text-xs bg-slate-100">{tx.status}</span></td>
                      <td className="px-6 py-3">View</td>
                    </tr>
                  ))}
                  {transactions.length === 0 && <tr><td className="px-6 py-4 text-slate-500" colSpan={5}>No transactions</td></tr>}
                </tbody>
              </table>
            </div>
          </section>

          {disputed.length > 0 && (
            <section className="bg-rose-50 border border-rose-200 rounded-2xl p-6 space-y-4">
              <h3 className="text-lg font-black text-rose-800">Disputed Transactions</h3>
              {disputed.map((tx) => (
                <div key={tx.id} className="bg-white rounded-xl p-4 border border-rose-100 space-y-2">
                  <p className="font-bold">{tx.id} | {tx.disputeReason ?? 'No reason attached'}</p>
                  <p className="text-xs text-slate-500">Gateway ref: GW-REF-9021</p>
                  <div className="flex gap-2">
                    <button onClick={() => resolveDispute('Completed')} className="px-3 py-2 rounded-lg bg-emerald-100 text-emerald-700 font-semibold">Mark Completed</button>
                    <button onClick={() => resolveDispute('Refunded')} className="px-3 py-2 rounded-lg bg-rose-100 text-rose-700 font-semibold">Full Refund</button>
                  </div>
                </div>
              ))}
            </section>
          )}

          {risk.length > 0 && (
            <section className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
              <h3 className="text-lg font-black text-amber-800 mb-3">Risk Queue</h3>
              <table className="w-full text-sm">
                <thead>
                  <tr>
                    <th className="text-left py-2">TX ID</th>
                    <th className="text-left py-2">Flag Reason</th>
                    <th className="text-left py-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {risk.map((tx) => (
                    <tr key={tx.id} className="border-t border-amber-200">
                      <td className="py-2">{tx.id}</td>
                      <td className="py-2">High amount</td>
                      <td className="py-2">
                        <div className="flex gap-2">
                          <button onClick={adminApprove} className="px-3 py-1 rounded bg-emerald-100 text-emerald-700">Approve</button>
                          <button onClick={adminRefund} className="px-3 py-1 rounded bg-rose-100 text-rose-700">Reject</button>
                          <button className="px-3 py-1 rounded bg-white border border-amber-300 text-amber-800">Request Docs</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}
        </main>
        <Footer />
      </div>
    </div>
  );
}
