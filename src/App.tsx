/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import VerificationPage from './pages/VerificationPage';
import NewTransferPage from './pages/NewTransferPage';
import MatchFoundPage from './pages/MatchFoundPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AwaitingDepositPage from './pages/AwaitingDepositPage';
import TransactionStatusPage from './pages/TransactionStatusPage';
import DisputePage from './pages/DisputePage';
import { DemoProvider } from './context/DemoContext';
import DemoControlPanel from './components/DemoControlPanel';
import NotificationToast from './components/NotificationToast';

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
