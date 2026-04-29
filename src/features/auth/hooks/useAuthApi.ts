import { useState, useCallback } from 'react';
import { authApi, LoginRequest } from '../services/authApi';
import { User } from '@/shared/types';

export const useAuthApi = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const login = useCallback(async (data: LoginRequest): Promise<User | null> => {
        setLoading(true);
        setError(null);
        try {
            const response = await authApi.login(data);
            return response.user;
        } catch (err: any) {
            setError(err.message || 'Login failed');
            // Fallback: in a real app, we might return a dummy user if in dev mode
            return null;
        } finally {
            setLoading(false);
        }
    }, []);

    return { login, loading, error };
};
