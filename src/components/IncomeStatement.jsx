import { Plus } from 'lucide-react';
import { useAccounting } from '../context/AccountingContext';
import { DocumentLayout } from './DocumentLayout';

export function IncomeStatement() {
    const { incomeItems, setIncomeItems } = useAccounting();

    const addItem = (category, type) => {
        const list = incomeItems[category][type];
        const newId = Math.max(0, ...list.map(i => i.id)) + 1;

        setIncomeItems({
            ...incomeItems,
            [category]: {
                ...incomeItems[category],
                [type]: [...list, { id: newId, name: '', amount: '' }]
            }
        });
    };

    const updateItem = (category, type, id, field, value) => {
        setIncomeItems({
            ...incomeItems,
            [category]: {
                ...incomeItems[category],
                [type]: incomeItems[category][type].map(i => i.id === id ? { ...i, [field]: value } : i)
            }
        });
    };

    const getSectionTotal = (items) => items.reduce((sum, i) => sum + (parseFloat(i.amount) || 0), 0);

    // Totals Calculation
    const expCharges = getSectionTotal(incomeItems.exploitation.charges);
    const expProduits = getSectionTotal(incomeItems.exploitation.produits);
    const resultExploitation = expProduits - expCharges;

    const finCharges = getSectionTotal(incomeItems.financier.charges);
    const finProduits = getSectionTotal(incomeItems.financier.produits);
    const resultFinancier = finProduits - finCharges;

    const excCharges = getSectionTotal(incomeItems.exceptionnel.charges);
    const excProduits = getSectionTotal(incomeItems.exceptionnel.produits);
    const resultExceptionnel = excProduits - excCharges;

    const netResult = resultExploitation + resultFinancier + resultExceptionnel;

    const RenderCategory = ({ title, charges, produits, result, categoryKey }) => (
        <div className="glass-panel" style={{ marginBottom: '1.5rem', padding: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '2px solid var(--color-border)', paddingBottom: '0.5rem' }}>
                <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--color-primary)' }}>{title}</h3>
                <span style={{ fontWeight: 'bold' }}>Résultat : <span style={{ color: result >= 0 ? '#166534' : '#b91c1c' }}>{result.toFixed(2)}</span></span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                {/* CHARGES */}
                <div>
                    <h4 style={{ fontSize: '0.85rem', color: '#ef4444', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Charges ({getSectionTotal(charges).toFixed(2)})</h4>
                    {charges.map(item => (
                        <div key={item.id} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.25rem' }}>
                            <input value={item.name} onChange={e => updateItem(categoryKey, 'charges', item.id, 'name', e.target.value)} placeholder="Intitulé..." style={{ flex: 2, padding: '0.25rem', fontSize: '0.9rem' }} />
                            <input type="number" value={item.amount} onChange={e => updateItem(categoryKey, 'charges', item.id, 'amount', e.target.value)} placeholder="0.00" style={{ flex: 1, textAlign: 'right', padding: '0.25rem', fontSize: '0.9rem' }} />
                        </div>
                    ))}
                    <button onClick={() => addItem(categoryKey, 'charges')} style={{ fontSize: '0.75rem', color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer' }}>+ Charge</button>
                </div>

                {/* PRODUITS */}
                <div>
                    <h4 style={{ fontSize: '0.85rem', color: '#166534', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Produits ({getSectionTotal(produits).toFixed(2)})</h4>
                    {produits.map(item => (
                        <div key={item.id} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.25rem' }}>
                            <input value={item.name} onChange={e => updateItem(categoryKey, 'produits', item.id, 'name', e.target.value)} placeholder="Intitulé..." style={{ flex: 2, padding: '0.25rem', fontSize: '0.9rem' }} />
                            <input type="number" value={item.amount} onChange={e => updateItem(categoryKey, 'produits', item.id, 'amount', e.target.value)} placeholder="0.00" style={{ flex: 1, textAlign: 'right', padding: '0.25rem', fontSize: '0.9rem' }} />
                        </div>
                    ))}
                    <button onClick={() => addItem(categoryKey, 'produits')} style={{ fontSize: '0.75rem', color: '#166534', background: 'none', border: 'none', cursor: 'pointer' }}>+ Produit</button>
                </div>
            </div>
        </div>
    );

    return (
        <DocumentLayout
            title="Compte de Résultat"
            actions={
                <div style={{ padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-md)', background: netResult >= 0 ? '#dcfce7' : '#fee2e2', color: netResult >= 0 ? '#166534' : '#b91c1c', fontSize: '1rem', fontWeight: 700 }}>
                    RÉSULTAT NET: {netResult.toFixed(2)} €
                </div>
            }
        >
            <div style={{ paddingBottom: '2rem' }}>
                <RenderCategory
                    title="1. Exploitation"
                    charges={incomeItems.exploitation.charges}
                    produits={incomeItems.exploitation.produits}
                    result={resultExploitation}
                    categoryKey="exploitation"
                />
                <RenderCategory
                    title="2. Financier"
                    charges={incomeItems.financier.charges}
                    produits={incomeItems.financier.produits}
                    result={resultFinancier}
                    categoryKey="financier"
                />
                <RenderCategory
                    title="3. Exceptionnel"
                    charges={incomeItems.exceptionnel.charges}
                    produits={incomeItems.exceptionnel.produits}
                    result={resultExceptionnel}
                    categoryKey="exceptionnel"
                />
            </div>
        </DocumentLayout>
    );
}
