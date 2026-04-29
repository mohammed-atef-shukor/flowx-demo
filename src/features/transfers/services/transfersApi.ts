import { apiGet, apiPost, apiPatch } from '@/shared/api/httpClient';
import { TRANSFERS_ENDPOINTS } from '@/shared/api/endpoints';
import { Transaction } from '@/shared/utils/demoStoreUtils';

export const transfersApi = {
    getAll: () => apiGet<Transaction[]>(TRANSFERS_ENDPOINTS.GET_ALL),
    getById: (id: string) => apiGet<Transaction>(TRANSFERS_ENDPOINTS.GET_BY_ID(id)),
    create: (data: Partial<Transaction>) => apiPost<Transaction>(TRANSFERS_ENDPOINTS.CREATE, data),
    cancel: (id: string) => apiPost<void>(TRANSFERS_ENDPOINTS.CANCEL(id), {}),
    confirmDeposit: (id: string, party: 'A' | 'B') => apiPost<Transaction>(TRANSFERS_ENDPOINTS.CONFIRM_DEPOSIT(id), { party }),
};
