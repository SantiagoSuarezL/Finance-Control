import { useState, useEffect, useRef } from 'react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency } from '../utils/format';

import { LineChart, Line, ResponsiveContainer, YAxis, XAxis, Tooltip } from 'recharts';

const Dashboard = () => {
    const { balance, movements, filters, setFilters } = useFinance();
    const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    const [activeMonthIdx, setActiveMonthIdx] = useState(new Date().getMonth());
    const monthSelectorRef = useRef<HTMLDivElement>(null);

    // Handle horizontal scroll with mouse wheel for months
    useEffect(() => {
        const el = monthSelectorRef.current;
        if (!el) return;

        const onWheel = (e: WheelEvent) => {
            if (e.deltaY === 0) return;
            e.preventDefault();
            el.scrollTo({
                left: el.scrollLeft + (e.deltaY * 2),
                behavior: 'smooth'
            });
        };

        el.addEventListener('wheel', onWheel, { passive: false });
        return () => el.removeEventListener('wheel', onWheel);
    }, []);

    // Group by month for the chart
    const monthlyData = months.map((month, idx) => {
        const total = movements
            .filter(m => new Date(m.date).getMonth() === idx)
            .reduce((acc, m) => acc + (Number(m.amount) * (m.type === 'Ingreso' ? 1 : -1)), 0);
        return { name: month, value: total };
    });

    // Auto-scroll active month into view
    useEffect(() => {
        const selector = monthSelectorRef.current;
        if (!selector) return;
        const activeBtn = selector.children[activeMonthIdx] as HTMLElement;
        if (activeBtn) {
            selector.scrollTo({
                left: activeBtn.offsetLeft - (selector.offsetWidth / 2) + (activeBtn.offsetWidth / 2),
                behavior: 'smooth'
            });
        }
    }, [activeMonthIdx]);

    const handleMonthClick = (idx: number) => {
        setActiveMonthIdx(idx);
        const year = new Date().getFullYear();
        const minDate = new Date(year, idx, 1).toISOString().split('T')[0];
        const maxDate = new Date(year, idx + 1, 0).toISOString().split('T')[0];
        setFilters({ ...filters, min_date: minDate, max_date: maxDate });
    };

    return (
        <div className="card-glass glass balance-card-xl">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h3>Balance General</h3>
                    <p className="main-balance">{formatCurrency(balance.current_balance)}</p>
                </div>
            </div>

            <div className="balance-sub">
                <p className="text-green">Ingresos: +{formatCurrency(balance.total_incomes)}</p>
                <p className="text-red">Gastos: -{formatCurrency(balance.total_expenses)}</p>
            </div>

            <div style={{ width: '100%', height: 180, marginTop: '2.5rem' }}>
                <ResponsiveContainer style={{ overflow: 'visible' }}>
                    <LineChart data={monthlyData} margin={{ top: 10, bottom: 15, left: 10, right: 10 }}>
                        <Tooltip
                            contentStyle={{ background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                        />
                        <Line
                            type="monotone"
                            dataKey="value"
                            stroke="#3b82f6"
                            strokeWidth={4}
                            dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }}
                            activeDot={false}
                            animationDuration={1500}
                        />
                        <XAxis
                            dataKey="name"
                            hide
                        />
                        <YAxis hide domain={['auto', 'auto']} />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            <div className="month-selector" ref={monthSelectorRef}>
                {months.map((m, i) => (
                    <button
                        key={m}
                        className={`month-btn ${i === activeMonthIdx ? 'active' : ''}`}
                        onClick={() => handleMonthClick(i)}
                    >
                        {m}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default Dashboard;
