import React, { useState, useRef, useEffect } from 'react';
import Calendar from './Calendar';

interface CustomDatePickerProps {
    value: string;
    onChange: (date: string) => void;
    label: string;
}

const CustomDatePicker: React.FC<CustomDatePickerProps> = ({ value, onChange, label }) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // Close when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleDateSelect = (date: string) => {
        onChange(date);
        setIsOpen(false);
    };

    const formatDate = (dateStr: string) => {
        if (!dateStr) return 'dd/mm/aaaa';
        const [y, m, d] = dateStr.split('-');
        return `${d}/${m}/${y}`;
    };

    return (
        <div className="custom-datepicker-container" ref={containerRef}>
            <div
                className="custom-datepicker-trigger"
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className="dp-label">{label}</span>
                <span className="dp-value">{formatDate(value)}</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="16" y1="2" x2="16" y2="6"></line>
                    <line x1="8" y1="2" x2="8" y2="6"></line>
                    <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
            </div>

            {isOpen && (
                <div className="calendar-dropdown">
                    <Calendar value={value} onChange={handleDateSelect} />
                </div>
            )}
        </div>
    );
};

export default CustomDatePicker;
