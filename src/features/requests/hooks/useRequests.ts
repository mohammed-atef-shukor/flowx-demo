import { useState, useEffect, useCallback } from 'react';
import { requestsApi, FlowRequest } from '../services/requestsApi';

export const useRequests = () => {
    const [data, setData] = useState<FlowRequest[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchRequests = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const requests = await requestsApi.getAll();
            setData(requests);
        } catch (err: any) {
            setError(err.message || 'Failed to fetch requests');
            // No demo context for requests yet, using empty array
            setData([]);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchRequests();
    }, [fetchRequests]);

    const createRequest = async (requestData: Partial<FlowRequest>) => {
        setLoading(true);
        try {
            return await requestsApi.create(requestData);
        } catch (err: any) {
            setError(err.message || 'Failed to create request');
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return { data, loading, error, refetch: fetchRequests, createRequest };
};
