import { Plus } from 'lucide-react';
import { useAccounting } from '../context/AccountingContext';
import { DocumentLayout } from './DocumentLayout';

export function BalanceSheet() {
    const { balanceItems, setBalanceItems } = useAccounting();

    // Helper to add a row to a specific section
    const addItem = (category, section) => {
        const list = balanceItems[category][section];
        const newId = Math.max(0, ...list.map(i => i.id)) + 1;

        setBalanceItems({
            ...balanceItems,
            [category]: {
                ...balanceItems[category],
                [section]: [...list, { id: newId, name: '', amount: '' }]
            }
        });
    };

    // Helper to update a row
    const updateItem = (category, section, id, field, value) => {
        setBalanceItems({
            ...balanceItems,
            [category]: {
                ...balanceItems[category],
                [section]: balanceItems[category][section].map(i => i.id === id ? { ...i, [field]: value } : i)
            }
        });
    };

    // Helper to calculate section total
    const getSectionTotal = (items) => items.reduce((sum, i) => sum + (parseFloat(i.amount) || 0), 0);

    // Calculate Totals
    const totalActifImmo = getSectionTotal(balanceItems.assets.immobilise);
    const totalActifCirc = getSectionTotal(balanceItems.assets.circulant);
    const totalActifReg = getSectionTotal(balanceItems.assets.regularisation);
    const totalAssets = totalActifImmo + totalActifCirc + totalActifReg;

    const totalCapitaux = getSectionTotal(balanceItems.liabilities.capitaux);
    const totalProvisions = getSectionTotal(balanceItems.liabilities.provisions);
    const totalDettes = getSectionTotal(balanceItems.liabilities.dettes);
    const totalLiabilities = totalCapitaux + totalProvisions + totalDettes;

    const balanced = Math.abs(totalAssets - totalLiabilities) < 0.01;

    const RenderSubSection = ({ title, items, onAdd, onUpdate }) => (
        <div style={{ marginBottom: '1.5rem' }}>
            <h4 style={{
                fontSize: '0.9rem',
                textTransform: 'uppercase',
                color: 'var(--color-text-muted)',
                borderBottom: '1px solid var(--color-border)',
                paddingBottom: '0.25rem',
                marginBottom: '0.5rem',
                display: 'flex',
                justifyContent: 'space-between'
            }}>
                {title}
                <span>{getSectionTotal(items).toFixed(2)}</span>
            </h4>
            {items.map(item => (
                <div key={item.id} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.25rem' }}>
                    <input
                        value={item.name}
                        onChange={e => onUpdate(item.id, 'name', e.target.value)}
                        placeholder="Libellé..."
                        style={{ flex: 2, padding: '0.25rem' }}
                    />
                    <input
                        type="number"
                        value={item.amount}
                        onChange={e => onUpdate(item.id, 'amount', e.target.value)}
                        placeholder="0.00"
                        style={{ flex: 1, textAlign: 'right', padding: '0.25rem' }}
                    />
                </div>
            ))}
            <button onClick={onAdd} style={{ fontSize: '0.75rem', color: 'var(--color-primary)', background: 'none', border: 'none', cursor: 'pointer', marginTop: '0.25rem' }}>+ Ajouter ligne</button>
        </div>
    );

    return (
        <DocumentLayout
            title="Bilan Comptable (Modèle Standard)"
            actions={
                <div style={{ padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-md)', background: balanced ? '#dcfce7' : '#fee2e2', color: balanced ? '#166534' : '#b91c1c', fontSize: '0.875rem', fontWeight: 600 }}>
                    {balanced ? 'ÉQUILIBRÉ' : `ÉCART: ${(totalAssets - totalLiabilities).toFixed(2)}`}
                </div>
            }
        >
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', height: '100%', overflow: 'hidden' }}>

                {/* ACTIF */}
                <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                    <div style={{ padding: '0.75rem', background: '#0ea5e9', color: 'white', borderTopLeftRadius: 'var(--radius-lg)', borderTopRightRadius: 'var(--radius-lg)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h3 style={{ margin: 0 }}>ACTIF</h3>
                        <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{totalAssets.toFixed(2)} €</span>
                    </div>
                    <div style={{ padding: '1rem', overflowY: 'auto', flex: 1 }}>
                        <RenderSubSection
                            title="Actif Immobilisé"
                            items={balanceItems.assets.immobilise}
                            onAdd={() => addItem('assets', 'immobilise')}
                            onUpdate={(id, f, v) => updateItem('assets', 'immobilise', id, f, v)}
                        />
                        <RenderSubSection
                            title="Actif Circulant"
                            items={balanceItems.assets.circulant}
                            onAdd={() => addItem('assets', 'circulant')}
                            onUpdate={(id, f, v) => updateItem('assets', 'circulant', id, f, v)}
                        />
                        <RenderSubSection
                            title="Comptes de Régularisation"
                            items={balanceItems.assets.regularisation}
                            onAdd={() => addItem('assets', 'regularisation')}
                            onUpdate={(id, f, v) => updateItem('assets', 'regularisation', id, f, v)}
                        />
                    </div>
                </div>

                {/* PASSIF */}
                <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                    <div style={{ padding: '0.75rem', background: '#e11d48', color: 'white', borderTopLeftRadius: 'var(--radius-lg)', borderTopRightRadius: 'var(--radius-lg)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h3 style={{ margin: 0 }}>PASSIF</h3>
                        <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{totalLiabilities.toFixed(2)} €</span>
                    </div>
                    <div style={{ padding: '1rem', overflowY: 'auto', flex: 1 }}>
                        <RenderSubSection
                            title="Capitaux Propres"
                            items={balanceItems.liabilities.capitaux}
                            onAdd={() => addItem('liabilities', 'capitaux')}
                            onUpdate={(id, f, v) => updateItem('liabilities', 'capitaux', id, f, v)}
                        />
                        <RenderSubSection
                            title="Provisions"
                            items={balanceItems.liabilities.provisions}
                            onAdd={() => addItem('liabilities', 'provisions')}
                            onUpdate={(id, f, v) => updateItem('liabilities', 'provisions', id, f, v)}
                        />
                        <RenderSubSection
                            title="Dettes"
                            items={balanceItems.liabilities.dettes}
                            onAdd={() => addItem('liabilities', 'dettes')}
                            onUpdate={(id, f, v) => updateItem('liabilities', 'dettes', id, f, v)}
                        />
                    </div>
                </div>

            </div>
        </DocumentLayout>
    );
}
