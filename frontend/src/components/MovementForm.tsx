import { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency } from '../utils/format';
import { X } from 'lucide-react';
import Calendar from './Calendar';
import type { Movement } from '../types';

const MovementForm = ({ onClose, initialMovement }: { onClose: () => void; initialMovement?: Movement | null }) => {
    const { categories, addMovement, editMovement } = useFinance();
    const [formData, setFormData] = useState({
        amount: initialMovement ? String(initialMovement.amount) : '',
        type: initialMovement ? initialMovement.type : 'Ingreso',
        date: initialMovement ? initialMovement.date : new Date().toISOString().split('T')[0],
        description: initialMovement ? initialMovement.description : '',
        category: initialMovement ? initialMovement.category_name : '',
    });

    // Category Tags with Emojis matching mockup
    const categoryTags = [
        { name: 'Sueldo', emoji: '💰' },
        { name: 'Educación', emoji: '🎓' },
        { name: 'Comida', emoji: '🍔' },
        { name: 'Entretenimiento', emoji: '🎮' },
        { name: 'Transporte', emoji: '🚌' },
        { name: 'Regalos', emoji: '🎁' },
        { name: 'Salud', emoji: '❤️' },
        { name: 'Hogar', emoji: '🏠' },
        { name: 'Compras', emoji: '🛍️' },
        { name: 'Trabajo', emoji: '💼' },
        { name: 'Café', emoji: '☕' },
        { name: 'Otros', emoji: '💬' },
    ];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (Number(formData.amount) <= 0) {
            alert('El monto debe ser mayor a 0');
            return;
        }

        // Find category ID by name if it exists in the global categories
        const cat = categories.find(c => c.name === formData.category);
        const finalData = {
            ...formData,
            category: cat ? cat.id : formData.category
        };

        if (initialMovement) {
            await editMovement(initialMovement.id, finalData as unknown as Partial<Movement>);
        } else {
            await addMovement(finalData as unknown as Partial<Movement>);
        }
        onClose();
    };

    const handleDayClick = (dateStr: string) => {
        setFormData({ ...formData, date: dateStr });
    };

    return (
        <div className="modal-overlay modal-overlay-glass" onClick={onClose}>
            <div className="modal-content glass modal-glass-content" style={{ maxWidth: '480px' }} onClick={(e) => e.stopPropagation()}>
                <div className="modal-scroll-viewport">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1e293b' }}>
                            {initialMovement ? 'Editar Movimiento' : 'Nuevo Movimiento'}
                        </h2>
                        <button onClick={onClose} style={{ background: '#f1f5f9', color: '#94a3b8', borderRadius: '50%', width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <X size={18} />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                            <div style={{ flex: 1 }}>
                                <label style={{ fontSize: '0.65rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '0.5rem', display: 'block' }}>Monto ($)</label>
                                <input
                                    type="number"
                                    step="0.01"
                                    required
                                    className="input-glass"
                                    style={{ fontSize: '1.25rem', fontWeight: 700, padding: '0.8rem 1.2rem', color: '#64748b' }}
                                    placeholder="$ 0.00"
                                    value={formData.amount}
                                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                                />
                                <div style={{ minHeight: '1.5rem', marginTop: '0.4rem' }}>
                                    {formData.amount && Number(formData.amount) > 0 && (
                                        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#3b82f6', display: 'block' }}>
                                            Equivale a: {formatCurrency(formData.amount)}
                                        </span>
                                    )}
                                </div>
                            </div>
                            <div style={{ width: '160px' }}>
                                <label style={{ fontSize: '0.65rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '0.5rem', display: 'block' }}>Tipo</label>
                                <div className="type-segmented" style={{ height: '54px', display: 'grid', alignItems: 'center' }}>
                                    <button
                                        type="button"
                                        className={`segment-btn ${formData.type === 'Ingreso' ? 'active ingreso' : ''}`}
                                        style={{ height: '100%', fontWeight: 700 }}
                                        onClick={() => setFormData({ ...formData, type: 'Ingreso' })}
                                    >
                                        Ingreso
                                    </button>
                                    <button
                                        type="button"
                                        className={`segment-btn ${formData.type === 'Gasto' ? 'active gasto' : ''}`}
                                        style={{ height: '100%', fontWeight: 700 }}
                                        onClick={() => setFormData({ ...formData, type: 'Gasto' })}
                                    >
                                        Gasto
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div>
                            <label style={{ fontSize: '0.65rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '0.5rem', display: 'block' }}>Fecha</label>
                            <div style={{ borderRadius: '20px', overflow: 'hidden', border: '1px solid #f1f5f9' }}>
                                <Calendar value={formData.date} onChange={handleDayClick} />
                            </div>
                        </div>

                        <div>
                            <label style={{ fontSize: '0.65rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '0.5rem', display: 'block' }}>Categoría</label>
                            <div className="categories-tags">
                                {categoryTags.map(cat => (
                                    <div
                                        key={cat.name}
                                        className={`cat-pill ${formData.category === cat.name ? `active ${cat.name.toLowerCase()}` : ''}`}
                                        onClick={() => setFormData({ ...formData, category: cat.name })}
                                    >
                                        <span className="emoji">{cat.emoji}</span>
                                        <span>{cat.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label style={{ fontSize: '0.65rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '0.5rem', display: 'block' }}>Descripción</label>
                            <textarea
                                className="input-glass"
                                style={{ borderRadius: '18px', resize: 'none', minHeight: '80px', fontSize: '0.875rem' }}
                                placeholder="¿Cuéntanos en qué gastaste o de dónde viene este ingreso?"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '1rem', marginTop: '0.5rem' }}>
                            <button type="button" onClick={onClose} className="btn-grey" style={{ paddingLeft: '2rem', paddingRight: '2rem' }}>
                                Cancelar
                            </button>
                            <button type="submit" className="btn-blue" style={{ boxShadow: '0 10px 15px -3px rgba(99, 102, 241, 0.3)' }}>
                                {initialMovement ? 'Guardar Cambios' : 'Guardar Movimiento'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default MovementForm;
