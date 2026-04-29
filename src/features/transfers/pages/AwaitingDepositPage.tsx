import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/shared/utils';
import Footer from '@/shared/components/layout/Footer';
import Navbar from '@/shared/components/layout/Navbar';
import { useDemoContext } from '@/core/providers/DemoProvider';
import { Sidebar } from 'lucide-react';
export default function AwaitingDepositPage() {
  const navigate = useNavigate();
  const { activeTx, confirmDeposit, triggerTimeout } = useDemoContext();
  const [secondsLeft, setSecondsLeft] = useState(29 * 60 + 45);

  useEffect(() => {
    const timer = setInterval(() => setSecondsLeft((s) => Math.max(s - 1, 0)), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (activeTx?.depositA && activeTx?.depositB) {
      const id = setTimeout(() => navigate(`/transfer/status/${activeTx.id}`), 1500);
      return () => clearTimeout(id);
    }
  }, [activeTx?.depositA, activeTx?.depositB, activeTx?.id, navigate]);

  const timer = useMemo(() => `${String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:${String(secondsLeft % 60).padStart(2, '0')}`, [secondsLeft]);

  if (!activeTx) {
    return <div className="p-8">No active transaction.</div>;
  }

  return (
    <div className="min-h-screen bg-surface-bg flex">
      <Sidebar />
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        <Navbar />
        <main className="pt-24 pb-12 px-4 sm:px-8 lg:px-10 max-w-5xl mx-auto w-full flex-1">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-ambient">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-black">Awaiting Deposits</h1>
              <div className="text-sm font-bold text-slate-500">Timer: {timer}</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="border border-slate-200 rounded-2xl p-4 space-y-2">
                <p className="font-bold">User A (Gaza)</p>
                <p>Pay: {activeTx.amount.toFixed(2)} {activeTx.currency}</p>
                <p>To: FlowX Escrow</p>
                <p>Ref: {activeTx.id}</p>
                <p className={activeTx.depositA ? 'text-teal-600 font-bold' : 'text-amber-600 font-bold'}>{activeTx.depositA ? 'Confirmed' : 'Pending...'}</p>
              </div>
              <div className="border border-slate-200 rounded-2xl p-4 space-y-2">
                <p className="font-bold">User B (Egypt)</p>
                <p>Pay: {activeTx.amount.toFixed(2)} {activeTx.currency}</p>
                <p>To: FlowX Escrow</p>
                <p>[Identity hidden]</p>
                <p className={activeTx.depositB ? 'text-teal-600 font-bold' : 'text-amber-600 font-bold'}>{activeTx.depositB ? 'Confirmed' : 'Pending...'}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button onClick={() => confirmDeposit('A')} className="px-4 py-2 rounded-xl bg-navy-900 text-white font-semibold">Simulate Deposit A</button>
              <button onClick={() => confirmDeposit('B')} className="px-4 py-2 rounded-xl bg-navy-900 text-white font-semibold">Simulate Deposit B</button>
              <button onClick={() => { triggerTimeout(); navigate(`/transfer/status/${activeTx.id}`); }} className="px-4 py-2 rounded-xl bg-amber-100 text-amber-800 font-semibold">Simulate Timeout</button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}
