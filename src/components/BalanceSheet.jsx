import { Plus } from 'lucide-react';
import { useAccounting } from '../context/AccountingContext';
import { DocumentLayout } from './DocumentLayout';

export function BalanceSheet() {
    const { balanceItems, setBalanceItems } = useAccounting();

    const addItem = (type) => {
        const list = balanceItems[type];
        const newId = Math.max(0, ...list.map(i => i.id)) + 1;
        setBalanceItems({
            ...balanceItems,
            [type]: [...list, { id: newId, name: '', amount: '' }]
        });
    };

    const updateItem = (type, id, field, value) => {
        setBalanceItems({
            ...balanceItems,
            [type]: balanceItems[type].map(i => i.id === id ? { ...i, [field]: value } : i)
        });
    };

    const totalAssets = balanceItems.assets.reduce((sum, i) => sum + (parseFloat(i.amount) || 0), 0);
    const totalLiabilities = balanceItems.liabilities.reduce((sum, i) => sum + (parseFloat(i.amount) || 0), 0);
    const balanced = Math.abs(totalAssets - totalLiabilities) < 0.01;

    const renderSection = (title, type, items, total, color = 'var(--color-primary)') => (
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
            title="Bilan"
            actions={
                <div style={{ padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-md)', background: balanced ? '#dcfce7' : '#fee2e2', color: balanced ? '#166534' : '#b91c1c', fontSize: '0.875rem', fontWeight: 600 }}>
                    {balanced ? 'ÉQUILIBRÉ' : `ÉCART: ${(totalAssets - totalLiabilities).toFixed(2)}`}
                </div>
            }
        >
            <div style={{ display: 'flex', gap: '2rem', height: '100%' }}>
                {renderSection('ACTIF', 'assets', balanceItems.assets, totalAssets, '#0ea5e9')}
                {renderSection('PASSIF', 'liabilities', balanceItems.liabilities, totalLiabilities, '#e11d48')}
            </div>
        </DocumentLayout>
    );
}
