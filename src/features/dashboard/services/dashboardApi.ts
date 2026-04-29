import { apiGet } from '@/shared/api/httpClient';
import { DASHBOARD_ENDPOINTS } from '@/shared/api/endpoints';
import { Transaction } from '@/shared/utils/demoStoreUtils';

export interface DashboardStats {
    totalTransferred: number;
    activeTransactions: number;
    completedTransfers: number;
    averageFee: number;
}

export const dashboardApi = {
    getStats: () => apiGet<DashboardStats>(DASHBOARD_ENDPOINTS.STATS),
    getTransactions: () => apiGet<Transaction[]>(DASHBOARD_ENDPOINTS.TRANSACTIONS),
};
