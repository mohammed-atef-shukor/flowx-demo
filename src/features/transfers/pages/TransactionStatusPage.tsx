import React from 'react';
import { Link, useParams } from 'react-router-dom';

import { cn } from '@/shared/utils';
import Footer from '@/shared/components/layout/Footer';
import Navbar from '@/shared/components/layout/Navbar';
import { useDemoContext } from '@/core/providers/DemoProvider';
import Sidebar from '@/shared/components/layout/Sidebar';

const steps = ['Submitted', 'Match Found', 'Escrow', 'Processing Payouts', 'Completed'];

function stepIndex(status: string): number {
  if (status === 'Pending Request') return 0;
  if (status === 'Match Found') return 1;
  if (status === 'Awaiting Deposits' || status === 'Deposit Confirmed Partially' || status === 'Both Deposits Confirmed') return 2;
  if (status === 'Processing Payouts' || status === 'Under Review' || status === 'Disputed') return 3;
  return 4;
}

export default function TransactionStatusPage() {
  const { txId } = useParams();
  const { transactions, activeTx, processPayouts, adminRefund, adminApprove, cancelTransaction } = useDemoContext();
  const tx = transactions.find((item) => item.id === txId) ?? activeTx;

  if (!tx) {
    return <div className="p-8">Transaction not found.</div>;
  }

  const current = stepIndex(tx.status);

  return (
    <div className="min-h-screen bg-surface-bg flex">
      <Sidebar />
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        <Navbar />
        <main className="pt-24 pb-12 px-4 sm:px-8 lg:px-10 max-w-5xl mx-auto w-full flex-1 space-y-6">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-ambient space-y-6">
            <div className="flex items-center justify-between gap-4">
              <h1 className="text-2xl font-black">Transaction Status</h1>
              <span className="px-3 py-1 rounded-full text-xs font-black bg-slate-100">{tx.status}</span>
            </div>

            <div className="flex justify-between items-center gap-2">
              {steps.map((s, i) => (
                <div key={s} className="flex-1 text-center">
                  <div className={cn('w-7 h-7 mx-auto rounded-full text-xs font-bold flex items-center justify-center', i <= current ? 'bg-teal-600 text-white' : 'bg-slate-200 text-slate-500')}>{i + 1}</div>
                  <p className="text-[10px] mt-2 font-bold uppercase tracking-wider">{s}</p>
                </div>
              ))}
            </div>

            {tx.status === 'Completed' && (
              <div className="p-4 rounded-2xl bg-teal-50 border border-teal-100">
                <p className="font-bold text-teal-700">Transfer Completed</p>
                <p className="text-sm">TX ID: {tx.id} | Amount: {tx.amount.toFixed(2)} {tx.currency} | Created: {new Date(tx.createdAt).toLocaleString()}</p>
              </div>
            )}

            {['Pending Request', 'Match Found', 'Awaiting Deposits', 'Deposit Confirmed Partially', 'Both Deposits Confirmed'].includes(tx.status) && (
              <Link to={`/transfer/dispute/${tx.id}`} className="inline-block px-4 py-2 rounded-xl bg-red-100 text-red-700 font-semibold">Open Dispute</Link>
            )}

            {['Pending Request', 'Match Found'].includes(tx.status) && (
              <button onClick={cancelTransaction} className="inline-block ml-2 px-4 py-2 rounded-xl bg-slate-200 text-slate-700 font-semibold">
                Cancel Request
              </button>
            )}

            {tx.status === 'Under Review' && (
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-2">
                <p className="font-bold text-amber-800">Payment window expired.</p>
                <div className="flex gap-2">
                  <button onClick={adminRefund} className="px-3 py-2 rounded-lg bg-white border border-amber-300 text-amber-800 font-semibold">Refund User A</button>
                  <button onClick={adminApprove} className="px-3 py-2 rounded-lg bg-white border border-amber-300 text-amber-800 font-semibold">Hold for Rematch</button>
                </div>
              </div>
            )}

            <div className="border-t border-slate-100 pt-4">
              <p className="text-sm font-black mb-3">Admin Actions</p>
              <div className="flex flex-wrap gap-2">
                <button onClick={processPayouts} className="px-3 py-2 rounded-lg bg-navy-900 text-white font-semibold">Process Payouts</button>
                <button onClick={adminRefund} className="px-3 py-2 rounded-lg bg-rose-100 text-rose-700 font-semibold">Refund</button>
                <button onClick={adminApprove} className="px-3 py-2 rounded-lg bg-emerald-100 text-emerald-700 font-semibold">Approve</button>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-ambient">
            <h2 className="text-lg font-black mb-4">Audit Log</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-slate-500">
                    <th className="py-2 pr-4">Time</th>
                    <th className="py-2 pr-4">Actor</th>
                    <th className="py-2">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {tx.auditLog.map((log, idx) => (
                    <tr key={`${log.time}-${idx}`} className="border-t border-slate-100">
                      <td className="py-2 pr-4">{new Date(log.time).toLocaleString()}</td>
                      <td className="py-2 pr-4">{log.actor}</td>
                      <td className="py-2">{log.action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}
