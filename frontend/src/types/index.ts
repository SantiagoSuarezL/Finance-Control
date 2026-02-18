export interface Category {
    id: number;
    name: string;
}

export interface Movement {
    id: number;
    amount: string;
    type: 'Ingreso' | 'Gasto';
    date: string;
    description: string;
    category: number;
    category_name?: string;
}

export interface Balance {
    total_incomes: number;
    total_expenses: number;
    current_balance: number;
}

