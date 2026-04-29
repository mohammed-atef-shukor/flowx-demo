import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDemoContext } from '@/core/providers/DemoProvider';
import { cn } from '@/shared/utils';
 export default function DemoControlPanel() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const {
    activeTx,
    confirmDeposit,
    processPayouts,
    triggerTimeout,
    openDispute,
    flagRisk,
    adminApprove,
    adminRefund,
    resetDemo,
  } = useDemoContext();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-[85] px-4 py-2 bg-navy-900 text-white rounded-full text-xs font-black tracking-widest uppercase shadow-elevated"
      >
        Demo
      </button>
    );
  }

  const txId = activeTx?.id;

  return (
    <div className="fixed bottom-5 right-5 z-[85] w-[320px] bg-white border border-slate-200 rounded-2xl shadow-elevated p-4 space-y-3 text-xs">
      <div className="flex items-center justify-between">
        <h3 className="font-black uppercase tracking-wider text-navy-900">Demo Panel</h3>
        <button type="button" onClick={() => setOpen(false)} className="text-slate-400 font-bold">Close</button>
      </div>
      <div className="text-slate-500">Active: {txId ?? 'None'}</div>
      <div className="grid grid-cols-2 gap-2">
        <button onClick={() => confirmDeposit('A')} className="px-2 py-2 rounded-lg bg-slate-100 font-semibold">User A Deposit</button>
        <button onClick={() => confirmDeposit('B')} className="px-2 py-2 rounded-lg bg-slate-100 font-semibold">User B Deposit</button>
        <button onClick={processPayouts} className="px-2 py-2 rounded-lg bg-teal-500/20 text-teal-700 font-semibold">Process Payout</button>
        <button onClick={triggerTimeout} className="px-2 py-2 rounded-lg bg-amber-100 text-amber-700 font-semibold">Timeout</button>
        <button onClick={() => openDispute('Manual dispute from panel')} className="px-2 py-2 rounded-lg bg-red-100 text-red-700 font-semibold">Dispute</button>
        <button onClick={flagRisk} className="px-2 py-2 rounded-lg bg-orange-100 text-orange-700 font-semibold">Risk</button>
        <button onClick={adminApprove} className="px-2 py-2 rounded-lg bg-emerald-100 text-emerald-700 font-semibold">Approve</button>
        <button onClick={adminRefund} className="px-2 py-2 rounded-lg bg-rose-100 text-rose-700 font-semibold">Refund</button>
      </div>
      <div className="flex gap-2">
        <button onClick={resetDemo} className="flex-1 px-3 py-2 rounded-lg bg-navy-900 text-white font-bold uppercase tracking-wider">Reset Demo</button>
        <button
          onClick={() => txId && navigate(`/transfer/status/${txId}`)}
          disabled={!txId}
          className="px-3 py-2 rounded-lg bg-slate-100 font-semibold disabled:opacity-50"
        >
          View
        </button>
      </div>
    </div>
  );
}
