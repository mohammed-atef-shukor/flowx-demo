import { useState, useEffect, useCallback } from 'react';
import { agentsApi, Agent } from '../services/agentsApi';

export const useAgents = () => {
    const [data, setData] = useState<Agent[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchAgents = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const agents = await agentsApi.getAll();
            setData(agents);
        } catch (err: any) {
            setError(err.message || 'Failed to fetch agents');
            setData([]);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchAgents();
    }, [fetchAgents]);

    return { data, loading, error, refetch: fetchAgents };
};
