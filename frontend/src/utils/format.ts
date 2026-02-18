export const formatCurrency = (amount: number | string): string => {
    const value = typeof amount === 'string' ? Number(amount) : amount;
    return new Intl.NumberFormat('es-CO', {
        style: 'decimal',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(value).replace(/^/, '$');
};
