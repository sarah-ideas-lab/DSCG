import { useState } from 'react'
import { BookOpen, Repeat, StickyNote, Calculator, TrendingUp, PieChart } from 'lucide-react'
import { useAccounting } from './context/AccountingContext'
import { Journal } from './components/Journal'
import { Ledger } from './components/Ledger'
import { BalanceSheet } from './components/BalanceSheet'
import { IncomeStatement } from './components/IncomeStatement'

import { AideMemoirePCG } from './components/AideMemoirePCG';

function App() {
  const [activeTab, setActiveTab] = useState('journal');
  const { resetAll } = useAccounting();

  const renderContent = () => {
    switch (activeTab) {
      case 'journal': return <Journal />;
      case 'ledger': return <Ledger />;
      case 'balance': return <BalanceSheet />;
      case 'income': return <IncomeStatement />;
      default: return <Journal />;
    }
  };

  return (
    <div className="layout-container">
      <header className="no-print" style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Calculator className="text-primary" /> Pratique Comptable
          </h1>
          <p style={{ color: 'var(--color-text-muted)' }}>Espace d'entraînement libre DSCG/DCG</p>
        </div>
        <button className="btn btn-outline" onClick={resetAll}>
          <Repeat size={18} />
          Tout Réinitialiser
        </button>
      </header>

      <div className="content-grid" style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '2rem', alignItems: 'start' }}>
        <aside className="no-print" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <nav className="glass-panel" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <button
              className={`btn ${activeTab === 'journal' ? 'btn-primary' : 'btn-outline'}`}
              style={{ justifyContent: 'flex-start', border: 'none' }}
              onClick={() => setActiveTab('journal')}
            >
              <StickyNote size={18} /> Journal
            </button>
            <button
              className={`btn ${activeTab === 'ledger' ? 'btn-primary' : 'btn-outline'}`}
              style={{ justifyContent: 'flex-start', border: 'none' }}
              onClick={() => setActiveTab('ledger')}
            >
              <BookOpen size={18} /> Grand Livre
            </button>
            <button
              className={`btn ${activeTab === 'balance' ? 'btn-primary' : 'btn-outline'}`}
              style={{ justifyContent: 'flex-start', border: 'none' }}
              onClick={() => setActiveTab('balance')}
            >
              <TrendingUp size={18} /> Bilan
            </button>
            <button
              className={`btn ${activeTab === 'income' ? 'btn-primary' : 'btn-outline'}`}
              style={{ justifyContent: 'flex-start', border: 'none' }}
              onClick={() => setActiveTab('income')}
            >
              <PieChart size={18} /> Compte de Résultat
            </button>
          </nav>

          <AideMemoirePCG />
        </aside>

        <main style={{ minHeight: '600px' }}>
          {renderContent()}
        </main>
      </div>
    </div>
  )
}

export default App
