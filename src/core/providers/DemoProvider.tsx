import React, { createContext, useContext, useMemo, useReducer } from 'react';
import { Transaction, DEMO_CONFIG, NotificationItem, TxStatus, DEMO_USERS } from '@/shared/utils/demoStoreUtils';
 
type DemoState = {
  transactions: Transaction[];
  activeTxId: string | null;
  config: typeof DEMO_CONFIG;
  notifications: NotificationItem[];
};

type DemoContextValue = DemoState & {
  activeTx: Transaction | null;
  createTransaction: (amount: number, currency: Transaction['currency']) => void;
  cancelTransaction: () => void;
  autoMatch: () => void;
  confirmMatch: () => void;
  confirmDeposit: (party: 'A' | 'B') => void;
  processPayouts: () => void;
  openDispute: (reason: string) => void;
  resolveDispute: (outcome: 'Completed' | 'Refunded') => void;
  flagRisk: () => void;
  adminApprove: () => void;
  adminRefund: () => void;
  triggerTimeout: () => void;
  setConfig: (partial: Partial<typeof DEMO_CONFIG>) => void;
  resetDemo: () => void;
  dismissNotification: (id: string) => void;
};

type Action =
  | { type: 'CREATE_TX'; payload: { amount: number; currency: Transaction['currency'] } }
  | { type: 'SET_STATUS'; payload: { status: TxStatus; actor: string; action: string } }
  | { type: 'CONFIRM_MATCH' }
  | { type: 'CONFIRM_DEPOSIT'; payload: { party: 'A' | 'B' } }
  | { type: 'SET_CONFIG'; payload: Partial<typeof DEMO_CONFIG> }
  | { type: 'RESET_DEMO' }
  | { type: 'ADD_NOTIFICATION'; payload: string }
  | { type: 'DISMISS_NOTIFICATION'; payload: string };

const DemoContext = createContext<DemoContextValue | undefined>(undefined);

const initialState: DemoState = {
  transactions: [],
  activeTxId: null,
  config: DEMO_CONFIG,
  notifications: [],
};

function nowIso() {
  return new Date().toISOString();
}

function addAudit(tx: Transaction, actor: string, action: string): Transaction {
  return {
    ...tx,
    auditLog: [...tx.auditLog, { time: nowIso(), actor, action }],
  };
}

function nextTxId(count: number): string {
  return `TR-${String(8924 + count).padStart(4, '0')}`;
}

function addNotification(state: DemoState, message: string): DemoState {
  return {
    ...state,
    notifications: [...state.notifications, { id: crypto.randomUUID(), message }],
  };
}

function updateActiveTx(
  state: DemoState,
  updater: (tx: Transaction) => Transaction
): DemoState {
  if (!state.activeTxId) {
    return state;
  }
  return {
    ...state,
    transactions: state.transactions.map((tx) =>
      tx.id === state.activeTxId ? updater(tx) : tx
    ),
  };
}

function demoReducer(state: DemoState, action: Action): DemoState {
  switch (action.type) {
    case 'CREATE_TX': {
      const { amount, currency } = action.payload;
      const feeAmount = amount * (state.config.feePercent / 100);
      const tx: Transaction = {
        id: nextTxId(state.transactions.length),
        source: 'Gaza',
        destination: 'Egypt',
        amount,
        currency,
        status: 'Pending Request',
        feePercent: state.config.feePercent,
        exchangeRate: state.config.exchangeRate,
        receivableAmount: Number((amount - feeAmount).toFixed(2)),
        createdAt: nowIso(),
        depositA: false,
        depositB: false,
        auditLog: [{ time: nowIso(), actor: DEMO_USERS.userA.name, action: 'Request created' }],
      };
      return addNotification(
        {
          ...state,
          transactions: [tx, ...state.transactions],
          activeTxId: tx.id,
        },
        'Request created'
      );
    }
    case 'SET_STATUS': {
      const next = updateActiveTx(state, (tx) => addAudit({ ...tx, status: action.payload.status }, action.payload.actor, action.payload.action));
      return addNotification(next, action.payload.action);
    }
    case 'CONFIRM_MATCH': {
      const next = updateActiveTx(state, (tx) =>
        addAudit({ ...tx, status: 'Awaiting Deposits' }, DEMO_USERS.userA.name, 'Awaiting deposits')
      );
      return addNotification(next, 'Awaiting deposits');
    }
    case 'CONFIRM_DEPOSIT': {
      const next = updateActiveTx(state, (tx) => {
        const depositA = action.payload.party === 'A' ? true : tx.depositA;
        const depositB = action.payload.party === 'B' ? true : tx.depositB;
        const both = depositA && depositB;
        const status: TxStatus = both ? 'Both Deposits Confirmed' : 'Deposit Confirmed Partially';
        const actor = action.payload.party === 'A' ? DEMO_USERS.userA.name : DEMO_USERS.userB.name;
        const label = action.payload.party === 'A' ? 'User A deposit confirmed' : 'User B deposit confirmed';
        return addAudit({ ...tx, depositA, depositB, status }, actor, label);
      });
      return addNotification(
        next,
        action.payload.party === 'A' ? 'User A deposit confirmed' : 'User B deposit confirmed'
      );
    }
    case 'SET_CONFIG':
      return { ...state, config: { ...state.config, ...action.payload } };
    case 'RESET_DEMO':
      return {
        ...initialState,
        notifications: [...state.notifications, { id: crypto.randomUUID(), message: 'Demo reset' }],
      };
    case 'ADD_NOTIFICATION':
      return addNotification(state, action.payload);
    case 'DISMISS_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter((n) => n.id !== action.payload),
      };
    default:
      return state;
  }
}

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(demoReducer, initialState);

  const value = useMemo<DemoContextValue>(() => {
    const activeTx = state.transactions.find((tx) => tx.id === state.activeTxId) ?? null;

    return {
      ...state,
      activeTx,
      createTransaction(amount, currency) {
        dispatch({ type: 'CREATE_TX', payload: { amount, currency } });
      },
      cancelTransaction() {
        if (!activeTx) {
          return;
        }
        const cancellable = activeTx.status === 'Pending Request' || activeTx.status === 'Match Found';
        if (!cancellable) {
          dispatch({ type: 'ADD_NOTIFICATION', payload: 'Cancellation is only available before deposits' });
          return;
        }
        dispatch({
          type: 'SET_STATUS',
          payload: { status: 'Failed', actor: DEMO_USERS.userA.name, action: 'Request cancelled by user' },
        });
      },
      autoMatch() {
        dispatch({
          type: 'SET_STATUS',
          payload: { status: 'Match Found', actor: 'FlowX Matcher', action: 'Match found!' },
        });
      },
      confirmMatch() {
        dispatch({ type: 'CONFIRM_MATCH' });
      },
      confirmDeposit(party) {
        dispatch({ type: 'CONFIRM_DEPOSIT', payload: { party } });
      },
      processPayouts() {
        if (!activeTx || !activeTx.depositA || !activeTx.depositB) {
          dispatch({ type: 'ADD_NOTIFICATION', payload: 'Both deposits must be confirmed first' });
          return;
        }
        dispatch({
          type: 'SET_STATUS',
          payload: {
            status: 'Processing Payouts',
            actor: 'FlowX Settlement',
            action: 'Processing payouts',
          },
        });
        setTimeout(() => {
          dispatch({
            type: 'SET_STATUS',
            payload: {
              status: 'Completed',
              actor: 'FlowX Settlement',
              action: 'Transfer completed!',
            },
          });
        }, 3000);
      },
      openDispute(reason) {
        const next = reason?.trim() ? `Dispute opened: ${reason}` : 'Dispute opened';
        dispatch({
          type: 'SET_STATUS',
          payload: { status: 'Disputed', actor: DEMO_USERS.userA.name, action: next },
        });
      },
      resolveDispute(outcome) {
        dispatch({
          type: 'SET_STATUS',
          payload: {
            status: outcome,
            actor: 'Admin',
            action: 'Dispute resolved',
          },
        });
      },
      flagRisk() {
        dispatch({
          type: 'SET_STATUS',
          payload: { status: 'Under Review', actor: 'Risk Engine', action: 'Flagged for review' },
        });
      },
      adminApprove() {
        dispatch({
          type: 'SET_STATUS',
          payload: {
            status: 'Both Deposits Confirmed',
            actor: 'Admin',
            action: 'Admin approved',
          },
        });
      },
      adminRefund() {
        dispatch({
          type: 'SET_STATUS',
          payload: { status: 'Refunded', actor: 'Admin', action: 'Refund issued' },
        });
      },
      triggerTimeout() {
        dispatch({
          type: 'SET_STATUS',
          payload: {
            status: 'Under Review',
            actor: 'System',
            action: 'Payment window expired',
          },
        });
      },
      setConfig(partial) {
        dispatch({ type: 'SET_CONFIG', payload: partial });
      },
      resetDemo() {
        dispatch({ type: 'RESET_DEMO' });
      },
      dismissNotification(id) {
        dispatch({ type: 'DISMISS_NOTIFICATION', payload: id });
      },
    };
  }, [state]);

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemoContext() {
  const context = useContext(DemoContext);
  if (!context) {
    throw new Error('useDemoContext must be used within DemoProvider');
  }
  return context;
}
