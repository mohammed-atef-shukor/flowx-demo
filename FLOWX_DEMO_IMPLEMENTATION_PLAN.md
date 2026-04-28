# FlowX Demo Implementation Plan

> **Goal:** Wire up the React/Vite frontend so every scenario in `FLOWX_WORKFLOW_SIMULATION_STEPS.md` works as a live 5-8 min demo — no backend needed.
> **Corridor:** Gaza ↔ Egypt | **Stack:** React 19 · React Router v7 · Motion · Tailwind v4

---

## Architecture

All state lives in a `DemoContext` (React Context + `useReducer`). A floating **Demo Control Panel** (`Ctrl+Shift+D`) lets the presenter trigger transitions live.

```
App.tsx
├── DemoProvider                   ← global state
│   ├── /login  (SignupPage)
│   ├── /dashboard  (DashboardPage)
│   ├── /transfer/new  (NewTransferPage)
│   ├── /match-found  (MatchFoundPage)
│   ├── /transfer/awaiting-deposit  ← NEW
│   ├── /transfer/status/:txId      ← NEW
│   ├── /transfer/dispute/:txId     ← NEW
│   └── /admin/dashboard  (AdminDashboardPage)
└── <DemoControlPanel />            ← NEW overlay
    <NotificationToast />           ← NEW overlay
```

---

## Phase 0 — Shared Infrastructure

### Task 0.1 — CREATE `src/lib/demoStore.ts`

```ts
export type TxStatus =
  | 'Pending Request' | 'Match Found' | 'Awaiting Deposits'
  | 'Deposit Confirmed Partially' | 'Both Deposits Confirmed'
  | 'Processing Payouts' | 'Completed'
  | 'Under Review' | 'Failed' | 'Refunded' | 'Disputed';

export interface Transaction {
  id: string;
  source: 'Gaza' | 'Egypt';
  destination: 'Gaza' | 'Egypt';
  amount: number;
  currency: 'USD' | 'EGP' | 'ILS';
  status: TxStatus;
  feePercent: number;        // default 2
  exchangeRate: number;      // default 1.0
  receivableAmount: number;  // amount * (1 - fee/100)
  createdAt: string;
  depositA: boolean;
  depositB: boolean;
  disputeReason?: string;
  auditLog: { time: string; actor: string; action: string }[];
}

export const DEMO_CONFIG = {
  feePercent: 2,
  exchangeRate: 1.0,
  rateLockMinutes: 15,
  paymentWindowMinutes: 30,
};

export const DEMO_USERS = {
  userA: { name: 'Tariq J.',   side: 'Gaza',  kyc: 'Verified' },
  userB: { name: 'Agent AL-Z', side: 'Egypt', kyc: 'Verified' },
};
```

---

### Task 0.2 — CREATE `src/context/DemoContext.tsx`

Expose via `useDemoContext()` hook.

**State shape:**
```ts
{
  transactions: Transaction[];
  activeTxId: string | null;
  config: typeof DEMO_CONFIG;
  notifications: { id: string; message: string }[];
}
```

**Actions / methods:**

| Method | Status transition | Toast |
|--------|-------------------|-------|
| `createTransaction(amount, currency)` | → `Pending Request` | "Request created" |
| `autoMatch()` | → `Match Found` | "Match found!" |
| `confirmMatch()` | → `Awaiting Deposits` | "Awaiting deposits" |
| `confirmDeposit('A')` | depositA=true → maybe `Deposit Confirmed Partially` | "User A deposit confirmed" |
| `confirmDeposit('B')` | depositB=true → if both → `Both Deposits Confirmed` | "User B deposit confirmed" |
| `processPayouts()` | → `Processing Payouts` then `Completed` after 3 s | "Transfer completed!" |
| `openDispute(reason)` | → `Disputed` | "Dispute opened" |
| `resolveDispute('Completed'\|'Refunded')` | → outcome | "Dispute resolved" |
| `flagRisk()` | → `Under Review` | "Flagged for review" |
| `adminApprove()` | → resumes payout | "Admin approved" |
| `adminRefund()` | → `Refunded` | "Refund issued" |
| `triggerTimeout()` | → `Under Review` | "Payment window expired" |
| `setConfig(partial)` | updates fee/FX | — |
| `resetDemo()` | clears all transactions | "Demo reset" |

Every method appends to `tx.auditLog` with `{ time, actor, action }`.

---

### Task 0.3 — EDIT `src/App.tsx`

```tsx
import { DemoProvider } from './context/DemoContext';
import AwaitingDepositPage from './pages/AwaitingDepositPage';
import TransactionStatusPage from './pages/TransactionStatusPage';
import DisputePage from './pages/DisputePage';
import DemoControlPanel from './components/DemoControlPanel';
import NotificationToast from './components/NotificationToast';

export default function App() {
  return (
    <DemoProvider>
      <BrowserRouter>
        <Routes>
          {/* existing routes unchanged */}
          <Route path="/transfer/awaiting-deposit" element={<AwaitingDepositPage />} />
          <Route path="/transfer/status/:txId"     element={<TransactionStatusPage />} />
          <Route path="/transfer/dispute/:txId"    element={<DisputePage />} />
        </Routes>
        <DemoControlPanel />
        <NotificationToast />
      </BrowserRouter>
    </DemoProvider>
  );
}
```

---

## Phase 1 — Happy Path

### Task 1.1 — EDIT `src/pages/NewTransferPage.tsx`

**Bugs to fix:**
- `navigate('/new-transfer')` → `navigate('/transfer/new')` (wrong path in sidebar too)

**Step additions:**
- Step 1: Destination selector — preselect "Palestine (Gaza)" and "Egypt" for demo.
- Step 2: Amount input, currency selector, payment method. Pre-fill `750 USD`.
- **Add Step 3 — Review Panel** (new, currently missing):
  ```
  Amount:          750.00 USD
  Fee (2%):        -15.00 USD
  Net Receivable:  735.00 USD
  Exchange Rate:   1 USD = 1 USD
  Payment Window:  30 minutes
  ```
  "Confirm Request" button → calls `createTransaction(750, 'USD')` + `autoMatch()` → navigate `/match-found`.

---

### Task 1.2 — EDIT `src/pages/MatchFoundPage.tsx`

- Read `activeTx` from `useDemoContext()`.
- Show real amount/fee from context instead of hardcoded `$750.00`.
- "Confirm Match" → calls `confirmMatch()` → navigate `/transfer/awaiting-deposit`.

---

### Task 1.3 — CREATE `src/pages/AwaitingDepositPage.tsx`

**Layout:**
```
┌─── Awaiting Deposits ──────────── [Timer: 29:45] ───┐
│                                                      │
│  ┌─ User A (Gaza) ───┐   ┌─ User B (Egypt) ───────┐ │
│  │ Pay: $750 USD     │   │ Pay: $750 USD           │ │
│  │ To: FlowX Escrow  │   │ To: FlowX Escrow        │ │
│  │ Ref: TR-8924      │   │ [Identity hidden]       │ │
│  │ [✓ Confirmed]     │   │ [Pending...]            │ │
│  └───────────────────┘   └─────────────────────────┘ │
│                                                      │
│  [Simulate Deposit A]        [Simulate Deposit B]    │
│  [⚡ Simulate Timeout]                               │
└──────────────────────────────────────────────────────┘
```

- Status badge updates live.
- When both confirmed → auto-navigate to `/transfer/status/:txId` after 1.5 s.
- Timeout button → `triggerTimeout()` → navigate to status page showing `Under Review`.

---

### Task 1.4 — CREATE `src/pages/TransactionStatusPage.tsx`

**Progress stepper (5 steps):**
```
Submitted → Match Found → Escrow → Processing Payouts → Completed
```

- Reads `activeTx` from context; stepper position derived from `tx.status`.
- On `Completed`: green success animation + summary card (TX ID, amounts, timestamp).
- **"Open Dispute"** button — visible when status is `Both Deposits Confirmed` or earlier.
- **Admin panel** (demo mode only): "Process Payouts" / "Refund" / "Approve" buttons.
- **Under Review panel** (shown when status = `Under Review`):
  ```
  ⚠️ Payment window expired.
  [ Refund User A ]   [ Hold for Rematch ]
  ```
- **Full audit log table** at bottom.

---

### Task 1.5 — EDIT `src/pages/DashboardPage.tsx`

**Two changes:**
1. Fix button: `navigate('/new-transfer')` → `navigate('/transfer/new')` (line 76)
2. Replace static `activeTransfers` and `recentActivity` arrays with `useDemoContext().transactions`

---

### Task 1.6 — EDIT `src/components/Sidebar.tsx`

Fix "New Transfer" link: `href: '/new-transfer'` → `href: '/transfer/new'`

---

## Phase 2 — Admin Dashboard

### Task 2.1 — EDIT `src/pages/AdminDashboardPage.tsx`

**Add sections:**

**A. Demo Config Bar** (collapsible, top of page):
```
FX Rate: [1.0___] USD  |  Fee: [2__]%  |  [Apply]   [Reset Demo]
```
Calls `setConfig(...)` and `resetDemo()` from context.

**B. Live Transaction Log** table (below verification queue):
| TX ID | User | Amount | Status | Actions |
|-------|------|--------|--------|---------|
| TR-8924 | Tariq J. | $750 | Awaiting Deposits | [View] |

Status badge colors per `TxStatus`.

**C. Disputed Transactions** panel (shown when any tx is `Disputed`):
- Shows reason, audit log, gateway refs.
- Buttons: `[ Mark Completed ]` `[ Full Refund ]`

**D. Risk Queue** (shown when any tx is `Under Review` due to risk flag):
| TX ID | Flag Reason | Actions |
|-------|-------------|---------|
| TR-9001 | High amount | [Approve] [Reject] [Request Docs] |

**E. Update static stats** to read from context:
- `Total Volume` = sum of `Completed` transactions
- `Pending Verifications` = count `Under Review` transactions

---

## Phase 3 — Overlay Components

### Task 3.1 — CREATE `src/components/DemoControlPanel.tsx`

Floating button bottom-right. Toggle with `Ctrl+Shift+D`.

```
┌─── 🎮 Demo Panel ──────────────────────┐
│ Deposits:  [User A ✓]  [User B ✓]      │
│ Advance:   [Process Payout]             │
│ Exceptions:[Timeout] [Dispute] [Risk]   │
│ Admin:     [Approve] [Refund]           │
│ ────────────────────────────────────── │
│            [Reset Demo]                 │
└────────────────────────────────────────┘
```

---

### Task 3.2 — CREATE `src/components/NotificationToast.tsx`

Motion-animated toasts in top-right corner. Reads `notifications` array from context. Auto-dismiss after 4 s.

---

## Phase 4 — Dispute & Risk Pages

### Task 4.1 — CREATE `src/pages/DisputePage.tsx`

Simple form:
- "Reason for dispute" — textarea
- "Evidence reference" — text input (e.g. `GW-REF-9021`)
- Submit → `openDispute(reason)` → redirect to `/transfer/status/:txId`

---

## Acceptance Checklist Wiring

| # | Rule | Enforced in |
|---|------|-------------|
| 1 | No `Completed` before both deposits | `processPayouts()` guards `depositA && depositB` |
| 2 | Contact details hidden | `MatchFoundPage` + `AwaitingDepositPage` show no email/phone for counterparty |
| 3 | Every status visible to user + admin | `TransactionStatusPage` stepper + Admin TX log |
| 4 | Admin overrides logged | Every admin call appends to `auditLog` |
| 5 | Fees + FX shown before confirm | Step 3 review in `NewTransferPage` |
| 6 | Cancel only before deposit | Cancel button hidden when `status >= 'Awaiting Deposits'` |
| 7 | Notifications for key events | `NotificationToast` driven by context |

---

## File Change Summary

| File | Action |
|------|--------|
| `src/lib/demoStore.ts` | **CREATE** |
| `src/context/DemoContext.tsx` | **CREATE** |
| `src/App.tsx` | **EDIT** — add provider + 3 routes + 2 overlays |
| `src/pages/NewTransferPage.tsx` | **EDIT** — fix path bug, add step 3 review, wire context |
| `src/pages/MatchFoundPage.tsx` | **EDIT** — read context, fix navigation |
| `src/pages/AwaitingDepositPage.tsx` | **CREATE** |
| `src/pages/TransactionStatusPage.tsx` | **CREATE** |
| `src/pages/DashboardPage.tsx` | **EDIT** — fix path bug, read context |
| `src/pages/AdminDashboardPage.tsx` | **EDIT** — demo controls, tx log, dispute/risk panels |
| `src/pages/DisputePage.tsx` | **CREATE** |
| `src/components/Sidebar.tsx` | **EDIT** — fix `/new-transfer` → `/transfer/new` |
| `src/components/DemoControlPanel.tsx` | **CREATE** |
| `src/components/NotificationToast.tsx` | **CREATE** |

---

## Recommended Coding Order

```
1. demoStore.ts
2. DemoContext.tsx
3. App.tsx
4. NotificationToast.tsx
5. DemoControlPanel.tsx
6. NewTransferPage.tsx (edit)
7. MatchFoundPage.tsx (edit)
8. AwaitingDepositPage.tsx (new)
9. TransactionStatusPage.tsx (new)
10. DashboardPage.tsx (edit)
11. Sidebar.tsx (edit)
12. AdminDashboardPage.tsx (edit)
13. DisputePage.tsx (new)
```

---

## Demo Script (5-8 min)

| Time | Action | URL |
|------|--------|-----|
| 0:00 | Admin panel — set FX=1.0, Fee=2%, show Gaza↔Egypt corridor | `/admin/dashboard` |
| 0:45 | Login as User A | `/login` |
| 1:00 | New transfer: $750 USD, Gaza → Egypt | `/transfer/new` |
| 1:45 | Step 3 review: show fee & FX, confirm | `/transfer/new` |
| 2:00 | Match Found screen | `/match-found` |
| 2:20 | Confirm match | `/transfer/awaiting-deposit` |
| 2:40 | Simulate User A deposit | (button) |
| 3:00 | Simulate User B deposit → both confirmed | (button) |
| 3:20 | Process payouts → Completed, show audit log | `/transfer/status/:id` |
| 3:50 | Admin view — metrics updated, logs visible | `/admin/dashboard` |
| 4:30 | Reset demo, new tx, trigger timeout | Demo Panel |
| 5:10 | Admin refund — show audit log | `/admin/dashboard` |
| 5:45 | *(Optional)* Dispute flow briefly | `/transfer/dispute/:id` |
| 6:30 | *(Optional)* Risk-flagged high-amount tx | Admin Risk Queue |
