import { useState } from 'react';
import { FinanceProvider } from './context/FinanceContext';
import Dashboard from './components/Dashboard';
import MovementList from './components/MovementList';
import MovementForm from './components/MovementForm';
import Sidebar, { HeaderTop } from './components/Sidebar';
import DataWheel from './components/DataWheel';
import { Plus } from 'lucide-react';
import type { Movement } from './types';
import './App.css';

function AppContent() {
  const [showForm, setShowForm] = useState(false);
  const [editingMovement, setEditingMovement] = useState<Movement | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className={`app-layout ${isSidebarOpen ? 'sidebar-open' : ''}`}>
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <main className="main-content">
        <HeaderTop onMenuClick={() => setIsSidebarOpen(true)} />

        <div className="dashboard-container">
          <div className="col-left">
            <div className="glass card-glass add-movement-banner">
              <h2>Añadir Movimiento</h2>
              <button
                className="btn-add-plus"
                onClick={() => setShowForm(true)}
              >
                <Plus size={24} />
              </button>
            </div>

            <Dashboard />
          </div>

          <div className="col-right">
            <MovementList onEdit={(m) => {
              setEditingMovement(m);
              setShowForm(true);
            }} />
            <DataWheel />
          </div>
        </div>

        {showForm && (
          <MovementForm
            onClose={() => {
              setShowForm(false);
              setEditingMovement(null);
            }}
            initialMovement={editingMovement}
          />
        )}
      </main>
    </div>
  );
}

function App() {
  return (
    <FinanceProvider>
      <AppContent />
    </FinanceProvider>
  );
}

export default App;
