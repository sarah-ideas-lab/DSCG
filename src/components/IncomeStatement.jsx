import { Plus } from 'lucide-react';
import { useAccounting } from '../context/AccountingContext';
import { DocumentLayout } from './DocumentLayout';

export function IncomeStatement() {
    const { incomeItems, setIncomeItems } = useAccounting();

    const addItem = (type) => {
        const list = incomeItems[type];
        const newId = Math.max(0, ...list.map(i => i.id)) + 1;
        setIncomeItems({
            ...incomeItems,
            [type]: [...list, { id: newId, name: '', amount: '' }]
        });
    };

    const updateItem = (type, id, field, value) => {
        setIncomeItems({
            ...incomeItems,
            [type]: incomeItems[type].map(i => i.id === id ? { ...i, [field]: value } : i)
        });
    };

    const totalExpenses = incomeItems.expenses.reduce((sum, i) => sum + (parseFloat(i.amount) || 0), 0);
    const totalRevenue = incomeItems.revenue.reduce((sum, i) => sum + (parseFloat(i.amount) || 0), 0);
    const result = totalRevenue - totalExpenses;

    const renderSection = (title, type, items, total, color) => (
        <div className="glass-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '1rem', background: color, color: 'white', borderTopLeftRadius: 'var(--radius-lg)', borderTopRightRadius: 'var(--radius-lg)', display: 'flex', justifyContent: 'space-between' }}>
                <h3>{title}</h3>
                <span>{total.toFixed(2)} €</span>
            </div>
            <div style={{ padding: '1rem', flex: 1, overflow: 'auto' }}>
                {items.map(item => (
                    <div key={item.id} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                        <input
                            value={item.name}
                            onChange={e => updateItem(type, item.id, 'name', e.target.value)}
                            placeholder="Poste..."
                            style={{ flex: 2 }}
                        />
                        <input
                            type="number"
                            value={item.amount}
                            onChange={e => updateItem(type, item.id, 'amount', e.target.value)}
                            placeholder="0.00"
                            style={{ flex: 1, textAlign: 'right' }}
                        />
                    </div>
                ))}
                <button className="btn btn-outline" onClick={() => addItem(type)} style={{ width: '100%', marginTop: '0.5rem', borderStyle: 'dashed' }}>
                    <Plus size={16} /> Ajouter
                </button>
            </div>
        </div>
    );

    return (
        <DocumentLayout
            title="Compte de Résultat"
            actions={
                <div style={{ padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-md)', background: result >= 0 ? '#dcfce7' : '#fee2e2', color: result >= 0 ? '#166534' : '#b91c1c', fontSize: '0.875rem', fontWeight: 600 }}>
                    {result >= 0 ? `BÉNÉFICE: ${result.toFixed(2)}` : `PERTE: ${result.toFixed(2)}`}
                </div>
            }
        >
            <div style={{ display: 'flex', gap: '2rem', height: '100%' }}>
                {renderSection('CHARGES', 'expenses', incomeItems.expenses, totalExpenses, '#ef4444')} {/* Red for Charges */}
                {renderSection('PRODUITS', 'revenue', incomeItems.revenue, totalRevenue, '#22c55e')} {/* Green for Produits */}
            </div>
        </DocumentLayout>
    );
}
