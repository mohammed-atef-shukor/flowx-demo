import { apiGet, apiPost } from '@/shared/api/httpClient';
import { REQUESTS_ENDPOINTS } from '@/shared/api/endpoints';

export interface FlowRequest {
    id: string;
    type: 'buy' | 'sell';
    amount: number;
    currency: string;
    status: string;
    createdAt: string;
}

export const requestsApi = {
    getAll: () => apiGet<FlowRequest[]>(REQUESTS_ENDPOINTS.GET_ALL),
    create: (data: Partial<FlowRequest>) => apiPost<FlowRequest>(REQUESTS_ENDPOINTS.CREATE, data),
    cancel: (id: string) => apiPost<void>(REQUESTS_ENDPOINTS.CANCEL(id), {}),
};
