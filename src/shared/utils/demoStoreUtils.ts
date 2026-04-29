export type TxStatus =
  | 'Pending Request'
  | 'Match Found'
  | 'Awaiting Deposits'
  | 'Deposit Confirmed Partially'
  | 'Both Deposits Confirmed'
  | 'Processing Payouts'
  | 'Completed'
  | 'Under Review'
  | 'Failed'
  | 'Refunded'
  | 'Disputed';

export interface Transaction {
  id: string;
  source: 'Gaza' | 'Egypt';
  destination: 'Gaza' | 'Egypt';
  amount: number;
  currency: 'USD' | 'EGP' | 'ILS';
  status: TxStatus;
  feePercent: number;
  exchangeRate: number;
  receivableAmount: number;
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
  userA: { name: 'Tariq J.', side: 'Gaza', kyc: 'Verified' },
  userB: { name: 'Agent AL-Z', side: 'Egypt', kyc: 'Verified' },
} as const;

export type NotificationItem = {
  id: string;
  message: string;
};
