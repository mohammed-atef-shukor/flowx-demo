import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ArrowLeft, Wallet, Building, CreditCard, AlertCircle, ShieldCheck, Sidebar } from 'lucide-react';
import { cn } from '@/shared/utils';
import Footer from '@/shared/components/layout/Footer';
import Navbar from '@/shared/components/layout/Navbar';


export default function NewTransferPage() {
  const navigate = useNavigate();
  const { createTransaction, autoMatch, config } = useDemoContext();
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState('750');
  const [currency, setCurrency] = useState<'USD' | 'EGP' | 'ILS'>('USD');
  const [destination, setDestination] = useState<'Gaza' | 'Egypt'>('Egypt');

  const amountNum = Number(amount || '0');
  const fee = useMemo(() => amountNum * (config.feePercent / 100), [amountNum, config.feePercent]);
  const receivable = useMemo(() => amountNum - fee, [amountNum, fee]);

  const confirmRequest = () => {
    createTransaction(amountNum, currency);
    autoMatch();
    navigate('/match-found');
  };

  return (
    <div className="min-h-screen bg-surface-bg flex">
      <Sidebar />
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        <Navbar />
        <main className="pt-20 pb-12 px-4 sm:px-8 lg:px-10 flex items-center justify-center min-h-[calc(100vh-64px)] w-full flex-1">
          <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-2xl bg-white rounded-[2.5rem] border border-slate-100 shadow-elevated p-6 sm:p-10 mb-12">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-navy-900 leading-tight tracking-tight">Create Request</h1>
                <p className="text-xs sm:text-sm font-bold text-slate-400 uppercase tracking-widest mt-1">Step {step} of 3: {step === 1 ? 'Destination' : step === 2 ? 'Details' : 'Review'}</p>
              </div>
              <div className="flex gap-2">
                {[1, 2, 3].map((s) => (
                  <div key={s} className={cn('h-1.5 w-8 rounded-full transition-all duration-500', s === step ? 'bg-teal-500 w-12' : s < step ? 'bg-teal-600/20' : 'bg-slate-100')} />
                ))}
              </div>
            </div>

            {step === 1 && (
              <div className="space-y-8 py-4">
                <div className="space-y-4">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Select Destination</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[{ name: 'Palestine (Gaza)', code: 'Gaza' }, { name: 'Egypt', code: 'Egypt' }].map((dest) => (
                      <button
                        key={dest.code}
                        className={cn(
                          'flex items-center gap-4 p-4 border rounded-xl transition-all text-left group',
                          destination === dest.code ? 'border-teal-500 bg-teal-50' : 'border-slate-200 hover:bg-slate-50 hover:border-teal-500/50'
                        )}
                        onClick={() => {
                          setDestination(dest.code as 'Gaza' | 'Egypt');
                          setStep(2);
                        }}
                      >
                        <div className="w-10 h-10 rounded-full bg-slate-100 overflow-hidden shrink-0 border border-slate-200" />
                        <span className="text-sm font-bold text-navy-900">{dest.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-surface-low border border-slate-100 rounded-xl flex gap-3">
                  <AlertCircle className="text-teal-500 shrink-0" size={20} />
                  <p className="text-xs font-medium text-slate-600 leading-relaxed">FlowX demo corridor is configured for Gaza ↔ Egypt with institutional escrow protection.</p>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8 py-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Amount to Receive</label>
                  <div className="relative group">
                    <div className="absolute left-6 top-1/2 -translate-y-1/2">
                      <span className="text-2xl font-bold text-navy-900">$</span>
                    </div>
                    <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full bg-surface-low border-2 border-slate-100 rounded-2xl py-6 pl-14 pr-32 text-4xl font-bold text-navy-900 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/5 outline-none transition-all placeholder:text-slate-200" />
                    <select value={currency} onChange={(e) => setCurrency(e.target.value as 'USD' | 'EGP' | 'ILS')} className="absolute right-6 top-1/2 -translate-y-1/2 bg-white px-3 py-1.5 rounded-lg border border-slate-100 shadow-sm text-sm font-bold text-navy-900">
                      <option value="USD">USD</option>
                      <option value="EGP">EGP</option>
                      <option value="ILS">ILS</option>
                    </select>
                  </div>
                  <div className="flex justify-between items-center px-1">
                    <p className="text-xs font-medium text-teal-600 flex items-center gap-1">
                      <ShieldCheck size={14} /> Low fee guaranteed
                    </p>
                    <p className="text-xs font-medium text-slate-400">Current Rate: 1.00 USD = {config.exchangeRate.toFixed(2)} USD</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Payment Method (Release from Escrow)</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[{ id: 'wallet', label: 'FlowX Wallet', icon: Wallet }, { id: 'bank', label: 'Bank Transfer', icon: Building }, { id: 'card', label: 'Credit Card', icon: CreditCard }].map((method) => (
                      <button key={method.id} className={cn('p-4 border rounded-xl flex flex-col items-center gap-2 transition-all', method.id === 'wallet' ? 'border-teal-500 bg-teal-50 ring-4 ring-teal-500/10 text-teal-600' : 'border-slate-200 hover:bg-slate-50 text-slate-500')}>
                        <method.icon size={24} />
                        <span className="text-[11px] font-bold uppercase tracking-wider">{method.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                  <button onClick={() => setStep(1)} className="flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-navy-900 transition-colors">
                    <ArrowLeft size={18} />
                    Back
                  </button>
                  <button onClick={() => setStep(3)} className="flex items-center justify-center gap-2 px-10 py-4 bg-navy-900 text-white rounded-xl font-bold text-lg hover:bg-navy-800 transition-all shadow-elevated">
                    Review Request
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6 space-y-3 text-sm">
                  <div className="flex justify-between"><span>Amount:</span><span className="font-bold">{amountNum.toFixed(2)} {currency}</span></div>
                  <div className="flex justify-between"><span>Fee ({config.feePercent}%):</span><span className="font-bold">-{fee.toFixed(2)} {currency}</span></div>
                  <div className="flex justify-between"><span>Net Receivable:</span><span className="font-bold">{receivable.toFixed(2)} {currency}</span></div>
                  <div className="flex justify-between"><span>Exchange Rate:</span><span className="font-bold">1 USD = {config.exchangeRate.toFixed(2)} USD</span></div>
                  <div className="flex justify-between"><span>Payment Window:</span><span className="font-bold">{config.paymentWindowMinutes} minutes</span></div>
                  <div className="flex justify-between"><span>Destination:</span><span className="font-bold">{destination}</span></div>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <button onClick={() => setStep(2)} className="flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-navy-900 transition-colors"><ArrowLeft size={18} />Back</button>
                  <button onClick={confirmRequest} className="flex items-center justify-center gap-2 px-8 py-3 bg-teal-600 text-white rounded-xl font-bold hover:bg-teal-500 transition-all shadow-elevated">Confirm Request<ArrowRight size={18} /></button>
                </div>
              </div>
            )}
          </motion.div>
        </main>
        <Footer />
      </div>
    </div>
  );
}
function useDemoContext(): { createTransaction: any; autoMatch: any; config: any; } {
  throw new Error('Function not implemented.');
}

