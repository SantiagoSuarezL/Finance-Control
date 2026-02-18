import React, { createContext, useState, useEffect, useContext } from 'react';
import { getMovements, getCategories, getBalance, createMovement, createCategory, updateMovement, deleteMovement } from '../services/api';
import type { Movement, Category, Balance } from '../types';
import type { ReactNode } from 'react';

interface FinanceContextType {
    movements: Movement[];
    categories: Category[];
    balance: Balance;
    filters: { category: string; min_date: string; max_date: string };
    setFilters: React.Dispatch<React.SetStateAction<{ category: string; min_date: string; max_date: string }>>;
    reloadData: () => void;
    addMovement: (data: Partial<Movement>) => Promise<void>;
    editMovement: (id: number, data: Partial<Movement>) => Promise<void>;
    removeMovement: (id: number) => Promise<void>;
    addCategory: (data: Partial<Category>) => Promise<void>;
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export const FinanceProvider = ({ children }: { children: ReactNode }) => {
    const [movements, setMovements] = useState<Movement[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [balance, setBalance] = useState<Balance>({ total_incomes: 0, total_expenses: 0, current_balance: 0 });
    const [filters, setFilters] = useState({ category: '', min_date: '', max_date: '' });

    const fetchData = async () => {
        try {
            const cleanFilters: any = {};
            if (filters.category) cleanFilters.category = filters.category;
            if (filters.min_date) cleanFilters.min_date = filters.min_date;
            if (filters.max_date) cleanFilters.max_date = filters.max_date;

            const [movRes, catRes, balRes] = await Promise.all([
                getMovements(cleanFilters),
                getCategories(),
                getBalance(),
            ]);

            setMovements(movRes.data);
            setCategories(catRes.data);
            setBalance(balRes.data);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    useEffect(() => {
        fetchData();
    }, [filters]);

    const addMovement = async (data: Partial<Movement>) => {
        await createMovement(data);
        await fetchData();
    };

    const editMovement = async (id: number, data: Partial<Movement>) => {
        await updateMovement(id, data);
        await fetchData();
    };

    const removeMovement = async (id: number) => {
        await deleteMovement(id);
        await fetchData();
    };

    const addCategory = async (data: Partial<Category>) => {
        await createCategory(data);
        await fetchData();
    };

    return (
        <FinanceContext.Provider value={{ movements, categories, balance, filters, setFilters, reloadData: fetchData, addMovement, editMovement, removeMovement, addCategory }}>
            {children}
        </FinanceContext.Provider>
    );
};

export const useFinance = () => {
    const context = useContext(FinanceContext);
    if (!context) {
        throw new Error('useFinance must be used within a FinanceProvider');
    }
    return context;
};
