import { apiGet, apiPost, apiPut, apiDelete } from '@/shared/api/httpClient';
import { AGENTS_ENDPOINTS } from '@/shared/api/endpoints';

export interface Agent {
    id: string;
    name: string;
    location: string;
    rating: number;
    status: 'active' | 'inactive';
}

export const agentsApi = {
    getAll: () => apiGet<Agent[]>(AGENTS_ENDPOINTS.GET_ALL),
    getById: (id: string) => apiGet<Agent>(AGENTS_ENDPOINTS.GET_BY_ID(id)),
    create: (data: Partial<Agent>) => apiPost<Agent>(AGENTS_ENDPOINTS.CREATE, data),
    update: (id: string, data: Partial<Agent>) => apiPut<Agent>(AGENTS_ENDPOINTS.UPDATE(id), data),
    delete: (id: string) => apiDelete<void>(AGENTS_ENDPOINTS.DELETE(id)),
};
