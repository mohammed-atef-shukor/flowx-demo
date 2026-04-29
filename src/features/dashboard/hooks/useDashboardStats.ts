import { useState, useEffect, useCallback } from 'react';
import { dashboardApi, DashboardStats } from '../services/dashboardApi';
import { useDemoContext } from '@/core/providers/DemoProvider';

export const useDashboardStats = () => {
    const [data, setData] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const { transactions } = useDemoContext(); // Demo fallback

    const fetchStats = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const stats = await dashboardApi.getStats();
            setData(stats);
        } catch (err: any) {
            setError(err.message || 'Failed to fetch stats');
            // Fallback to demo data calculations
            const totalTransferred = transactions
                .filter(tx => tx.status === 'Completed')
                .reduce((sum, tx) => sum + tx.amount, 0);

            setData({
                totalTransferred,
                activeTransactions: transactions.filter(tx => tx.status !== 'Completed' && tx.status !== 'Failed').length,
                completedTransfers: transactions.filter(tx => tx.status === 'Completed').length,
                averageFee: 2.0, // Default demo fee
            });
        } finally {
            setLoading(false);
        }
    }, [transactions]);

    useEffect(() => {
        fetchStats();
    }, [fetchStats]);

    return { data, loading, error, refetch: fetchStats };
};
