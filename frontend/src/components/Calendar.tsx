import React, { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CalendarProps {
    value: string;
    onChange: (date: string) => void;
}

const Calendar: React.FC<CalendarProps> = ({ value, onChange }) => {
    const [currentViewDate, setCurrentViewDate] = useState(
        value ? new Date(value + 'T12:00:00') : new Date()
    );

    const monthNames = [
        'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];

    const daysOfWeek = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa', 'Do'];

    const calendarDays = useMemo(() => {
        const year = currentViewDate.getFullYear();
        const month = currentViewDate.getMonth();

        const firstDayOfMonth = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        // Adjust for Monday start (0: Mon, ..., 6: Sun)
        const startOffset = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;

        const days = [];

        // Days from prev month
        const prevMonthLastDay = new Date(year, month, 0).getDate();
        for (let i = startOffset - 1; i >= 0; i--) {
            days.push({
                day: prevMonthLastDay - i,
                muted: true,
                date: ''
            });
        }

        // Days from current month
        for (let i = 1; i <= daysInMonth; i++) {
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
            days.push({ day: i, date: dateStr, muted: false });
        }

        // Days from next month to fill grid (usually 42 cells)
        const remaining = 42 - days.length;
        for (let i = 1; i <= remaining; i++) {
            days.push({ day: i, muted: true, date: '' });
        }

        return days;
    }, [currentViewDate]);

    const changeMonth = (offset: number) => {
        setCurrentViewDate(new Date(currentViewDate.getFullYear(), currentViewDate.getMonth() + offset, 1));
    };

    return (
        <div className="custom-calendar-popup">
            <div className="calendar-header-blue">
                <button type="button" onClick={() => changeMonth(-1)}><ChevronLeft size={16} /></button>
                <span>{monthNames[currentViewDate.getMonth()]} {currentViewDate.getFullYear()}</span>
                <button type="button" onClick={() => changeMonth(1)}><ChevronRight size={16} /></button>
            </div>
            <div className="calendar-body">
                <div className="calendar-week-days">
                    {daysOfWeek.map(d => <div key={d}>{d}</div>)}
                </div>
                <div className="calendar-days-grid">
                    {calendarDays.map((d, i) => (
                        <div
                            key={i}
                            className={`calendar-cell ${d.muted ? 'muted' : ''} ${value && value === d.date ? 'active' : ''}`}
                            onClick={() => d.date && onChange(d.date)}
                        >
                            {d.day}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Calendar;
