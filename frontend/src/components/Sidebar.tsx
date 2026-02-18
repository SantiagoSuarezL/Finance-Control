import React from 'react';
import { Home, ArrowLeftRight, PieChart, BarChart3, Settings, User, Menu, X } from 'lucide-react';

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
    return (
        <>
            {/* Overlay for mobile */}
            <div className={`sidebar-overlay ${isOpen ? 'active' : ''}`} onClick={onClose} />

            <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
                <div className="sidebar-header">
                    <div className="logo">Finance<br />Control</div>
                    <button className="mobile-close" onClick={onClose}><X size={24} /></button>
                </div>

                <nav className="nav-menu">
                    <div className="nav-item active">
                        <Home size={20} />
                        <span>Inicio</span>
                    </div>
                    <div className="nav-item">
                        <ArrowLeftRight size={20} />
                        <span>Transacciones</span>
                    </div>
                    <div className="nav-item">
                        <PieChart size={20} />
                        <span>Presupuesto</span>
                    </div>
                    <div className="nav-item">
                        <BarChart3 size={20} />
                        <span>Reportes</span>
                    </div>
                    <div className="nav-item">
                        <Settings size={20} />
                        <span>Configuración</span>
                    </div>
                </nav>
            </aside>
        </>
    );
};

export const HeaderTop = ({ onMenuClick }: { onMenuClick: () => void }) => {
    return (
        <div className="header-top">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <button className="menu-hamburger" onClick={onMenuClick}>
                    <Menu size={24} />
                </button>
                <h1>Dashboard</h1>
            </div>
            <div className="header-actions">
                <button className="icon-btn glass"><User size={20} /></button>
                <button className="icon-btn glass"><Settings size={20} /></button>
            </div>
        </div>
    );
};

export default Sidebar;
