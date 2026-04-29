/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from '../features/auth/pages/LandingPage';
 import DashboardPage from '../features/dashboard/pages/DashboardPage';
 import NewTransferPage from '../features/transfers/pages/NewTransferPage';
import MatchFoundPage from '../features/transfers/pages/MatchFoundPage';
import AdminDashboardPage from '../features/dashboard/pages/AdminDashboardPage';
import AwaitingDepositPage from '../features/transfers/pages/AwaitingDepositPage';
 import DisputePage from '../features/transfers/pages/DisputePage';
import { DemoProvider } from '../core/providers/DemoProvider';
import DemoControlPanel from '@/shared/components/ui/DemoControlPanel';
import NotificationToast from '@/shared/components/feedback/NotificationToast';
import TransactionStatusPage from '../features/transfers/pages/TransactionStatusPage';
import VerificationPage from '../features/auth/pages/VerificationPage';
import SignupPage from '@/features/auth/pages/SignupPage';

export default function App() {
  return (
    <DemoProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/login" element={<SignupPage />} />

          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/verification" element={<VerificationPage />} />
          <Route path="/transfer/new" element={<NewTransferPage />} />
          <Route path="/transfers" element={<DashboardPage />} />
          <Route path="/match-found" element={<MatchFoundPage />} />
          <Route path="/transfer/awaiting-deposit" element={<AwaitingDepositPage />} />
          <Route path="/transfer/status/:txId" element={<TransactionStatusPage />} />
          <Route path="/transfer/dispute/:txId" element={<DisputePage />} />

          <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <DemoControlPanel />
        <NotificationToast />
      </BrowserRouter>
    </DemoProvider>
  );
}

