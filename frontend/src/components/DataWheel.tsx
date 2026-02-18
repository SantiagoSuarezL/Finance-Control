import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency } from '../utils/format';

const DataWheel = () => {
    const { movements } = useFinance();

    // Group by category for the chart
    const dataMap: Record<string, number> = {};
    movements.forEach(m => {
        const catName = m.category_name || 'Otros';
        dataMap[catName] = (dataMap[catName] || 0) + Math.abs(Number(m.amount));
    });

    const chartData = Object.entries(dataMap).map(([name, value]) => ({ name, value }));

    // Dynamic color mapping based on design system
    const getCatColor = (name: string) => {
        const n = name.toLowerCase();
        if (n.includes('comida')) return '#ffc272ff';
        if (n.includes('entretenimiento')) return '#cb9bffff';
        if (n.includes('sueldo')) return '#77fd77ff';
        if (n.includes('transporte')) return '#fff476ff';
        if (n.includes('hogar')) return '#9dffd1ff';
        if (n.includes('salud')) return '#ff6a6aff';
        return '#f1f5f9';
    };

    const getCatBorder = (name: string) => {
        const n = name.toLowerCase();
        if (n.includes('comida')) return '#ffb14aff';
        if (n.includes('entretenimiento')) return '#c186ffff';
        if (n.includes('sueldo')) return '#5dff96ff';
        if (n.includes('transporte')) return '#ffea4aff';
        if (n.includes('hogar')) return '#60ffadff';
        if (n.includes('salud')) return '#ff4545ff';
        return '#e2e8f0';
    };


    const hasData = chartData.length > 0;

    return (
        <div className="card-glass glass">
            <h3>Rueda de Datos</h3>
            {hasData ? (
                <>
                    <div style={{ width: '100%', height: 250, marginTop: '1rem' }}>
                        <ResponsiveContainer>
                            <PieChart>
                                <Pie
                                    data={chartData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={65}
                                    outerRadius={90}
                                    paddingAngle={5}
                                    dataKey="value"
                                    animationDuration={1500}
                                    stroke="#fff"
                                    strokeWidth={2}
                                >
                                    {chartData.map((entry, index) => (
                                        <Cell
                                            key={`cell-${index}`}
                                            fill={getCatColor(entry.name)}
                                            stroke={getCatBorder(entry.name)}
                                        />
                                    ))}
                                </Pie>
                                <Tooltip
                                    formatter={(value: any) => [formatCurrency(value), 'Monto']}
                                    contentStyle={{ background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>

                    <div style={{ marginTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
                        {chartData.map((d, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', fontWeight: 600, color: '#64748b' }}>
                                <div style={{ width: 12, height: 12, borderRadius: 4, background: getCatColor(d.name), border: `1px solid ${getCatBorder(d.name)}` }}></div>
                                <span>{d.name}</span>
                            </div>
                        ))}
                    </div>
                </>
            ) : (
                <div style={{ height: 250, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                    Sin datos para este periodo
                </div>
            )}
        </div>
    );
};

export default DataWheel;
