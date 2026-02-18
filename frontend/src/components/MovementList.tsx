import { useEffect, useRef } from 'react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency } from '../utils/format';
import CustomDatePicker from './CustomDatePicker';
import type { Movement } from '../types';

import { DollarSign, ShoppingBag, Coffee, Film, Utensils, Bus, Gift, Heart, Home, GraduationCap, Briefcase, X, Pencil, Trash2 } from 'lucide-react';

interface MovementListProps {
    onEdit: (m: Movement) => void;
}

const MovementList = ({ onEdit }: MovementListProps) => {
    const { movements, categories, filters, setFilters, removeMovement } = useFinance();
    const catFiltersRef = useRef<HTMLDivElement>(null);

    // Handle horizontal scroll with mouse wheel
    useEffect(() => {
        const el = catFiltersRef.current;
        if (!el) return;

        const onWheel = (e: WheelEvent) => {
            if (e.deltaY === 0) return;
            e.preventDefault();
            el.scrollTo({
                left: el.scrollLeft + e.deltaY,
                behavior: 'auto'
            });
        };

        el.addEventListener('wheel', onWheel);
        return () => el.removeEventListener('wheel', onWheel);
    }, []);

    const getIcon = (catName: string = '') => {
        const name = catName.toLowerCase();
        if (name.includes('comida')) return <Utensils size={18} />;
        if (name.includes('entretenimiento')) return <Film size={18} />;
        if (name.includes('compra')) return <ShoppingBag size={18} />;
        if (name.includes('café')) return <Coffee size={18} />;
        if (name.includes('transporte')) return <Bus size={18} />;
        if (name.includes('regalo')) return <Gift size={18} />;
        if (name.includes('salud')) return <Heart size={18} />;
        if (name.includes('hogar')) return <Home size={18} />;
        if (name.includes('educación')) return <GraduationCap size={18} />;
        if (name.includes('trabajo')) return <Briefcase size={18} />;
        if (name.includes('otros')) return <DollarSign size={18} />;
        return <DollarSign size={18} />;
    };

    const getIconBg = (type: string) => {
        return type === 'Ingreso' ? '#dcfce7' : '#fef2f2';
    };

    const getIconColor = (type: string) => {
        return type === 'Ingreso' ? '#166534' : '#991b1b';
    };

    const sortedMovements = [...movements].sort((a, b) =>
        new Date(b.date + 'T12:00:00').getTime() - new Date(a.date + 'T12:00:00').getTime()
    );

    const handleCategoryFilter = (catId: string) => {
        setFilters({ ...filters, category: filters.category === catId ? '' : catId });
    };

    const clearDateFilters = () => {
        setFilters({ ...filters, min_date: '', max_date: '' });
    };

    const handleDelete = async (id: number) => {
        if (window.confirm('¿Está seguro de que desea eliminar este movimiento?')) {
            await removeMovement(id);
        }
    };

    return (
        <div className="card-glass glass transactions-card">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                    <h3 style={{ margin: 0 }}>Movimientos</h3>
                    <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center', flexWrap: 'wrap' }}>
                        <CustomDatePicker
                            label="Desde"
                            value={filters.min_date}
                            onChange={(val) => setFilters({ ...filters, min_date: val })}
                        />
                        <CustomDatePicker
                            label="Hasta"
                            value={filters.max_date}
                            onChange={(val) => setFilters({ ...filters, max_date: val })}
                        />
                        {(filters.min_date || filters.max_date) && (
                            <button
                                onClick={clearDateFilters}
                                className="filter-btn-pill active"
                                style={{ padding: '0.4rem', minWidth: '32px', height: '32px', borderRadius: '8px' }}
                                title="Limpiar filtros"
                            >
                                <X size={16} />
                            </button>
                        )}
                    </div>
                </div>
            </div>

            <div className="cat-filters" ref={catFiltersRef}>
                <div
                    className={`cat-filter-chip ${!filters.category ? 'active' : ''}`}
                    onClick={() => setFilters({ ...filters, category: '' })}
                >
                    Todos
                </div>
                {categories.map(cat => (
                    <div
                        key={cat.id}
                        className={`cat-filter-chip ${filters.category === String(cat.id) ? 'active' : ''}`}
                        onClick={() => handleCategoryFilter(String(cat.id))}
                    >
                        {cat.name}
                    </div>
                ))}
            </div>

            <div className="tx-list">
                {sortedMovements.map((m) => (
                    <div key={m.id} className="tx-item" style={{ alignItems: 'center' }}>
                        <div className="tx-info" style={{ alignItems: 'center' }}>
                            <div
                                className="tx-icon"
                                style={{
                                    background: getIconBg(m.type),
                                    color: getIconColor(m.type),
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexShrink: 0
                                }}
                            >
                                {getIcon(m.category_name)}
                            </div>
                            <div className="tx-details">
                                <span className="name" style={{ fontWeight: 600 }}>{m.description || 'Sin descripción'}</span>
                                <span className="cat" style={{ fontSize: '0.75rem', opacity: 0.8 }}>
                                    {m.category_name} • {new Date(m.date + 'T12:00:00').toLocaleDateString('es-ES', { day: '2-digit', month: 'short' })}
                                </span>
                            </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div className={`tx-amount ${m.type === 'Ingreso' ? 'text-green' : 'text-red'}`} style={{ fontWeight: 700 }}>
                                {m.type === 'Ingreso' ? '+' : '-'}{formatCurrency(m.amount)}
                            </div>
                            <div className="tx-actions">
                                <button className="action-btn btn-edit" onClick={() => onEdit(m)}>
                                    <Pencil size={14} />
                                </button>
                                <button className="action-btn btn-delete" onClick={() => handleDelete(m.id)}>
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
                {movements.length === 0 && (
                    <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>
                        No hay movimientos registrados.
                    </p>
                )}
            </div>
        </div>
    );
};

export default MovementList;
