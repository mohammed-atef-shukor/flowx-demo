import { useState, useEffect, useCallback } from 'react';
import { transfersApi } from '../services/transfersApi';
import { Transaction } from '@/shared/utils/demoStoreUtils';
import { useDemoContext } from '@/core/providers/DemoProvider';

export const useTransfers = () => {
    const [data, setData] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const { transactions: demoTransactions } = useDemoContext();

    const fetchTransfers = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const transfers = await transfersApi.getAll();
            setData(transfers);
        } catch (err: any) {
            setError(err.message || 'Failed to fetch transfers');
            setData(demoTransactions); // Fallback
        } finally {
            setLoading(false);
        }
    }, [demoTransactions]);

    useEffect(() => {
        fetchTransfers();
    }, [fetchTransfers]);

    const createTransfer = async (txData: Partial<Transaction>) => {
        setLoading(true);
        try {
            return await transfersApi.create(txData);
        } catch (err: any) {
            setError(err.message || 'Failed to create transfer');
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return { data, loading, error, refetch: fetchTransfers, createTransfer };
};
