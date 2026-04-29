import { apiPost } from '@/shared/api/httpClient';
import { AUTH_ENDPOINTS } from '@/shared/api/endpoints';
import { User } from '@/shared/types';

export interface LoginRequest {
    email: string;
    password?: string; // Optional for demo
}

export interface LoginResponse {
    user: User;
    token: string;
}

export const authApi = {
    login: (data: LoginRequest) => apiPost<LoginResponse>(AUTH_ENDPOINTS.LOGIN, data),
    signup: (data: any) => apiPost<LoginResponse>(AUTH_ENDPOINTS.SIGNUP, data),
    logout: () => apiPost<void>(AUTH_ENDPOINTS.LOGOUT, {}),
};
