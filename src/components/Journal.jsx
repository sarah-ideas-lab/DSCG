import { Plus } from 'lucide-react';
import { useAccounting } from '../context/AccountingContext';
import { DocumentLayout } from './DocumentLayout';
import { planComptable } from '../planComptable';

export function Journal() {
    const { journalRows, setJournalRows } = useAccounting();

    const updateRow = (id, field, value) => {
        setJournalRows(item =>
            item.map(row => {
                if (row.id !== id) return row;

                const updatedRow = { ...row, [field]: value };

                if (field === 'compte') {
                    const account = planComptable.find(acc => acc.compte === value);
                    if (account) {
                        updatedRow.label = account.libelle;
                    }
                }

                return updatedRow;
            })
        );
    };

    const addRow = () => {
        const newId = Math.max(...journalRows.map(r => r.id)) + 1;
        setJournalRows([...journalRows, { id: newId, date: '', compte: '', label: '', debit: '', credit: '' }]);
    };

    const totalDebit = journalRows.reduce((sum, row) => sum + (parseFloat(row.debit) || 0), 0);
    const totalCredit = journalRows.reduce((sum, row) => sum + (parseFloat(row.credit) || 0), 0);
    const isBalanced = Math.abs(totalDebit - totalCredit) < 0.01;

    return (
        <DocumentLayout
            title="Journal"
            actions={
                <button className="btn btn-outline" onClick={addRow} style={{ padding: '0.25rem 0.5rem', fontSize: '0.875rem' }}>
                    <Plus size={16} /> Ajouter Ligne
                </button>
            }
        >
            <datalist id="account-options">
                {planComptable.map(acc => (
                    <option key={acc.compte} value={acc.compte}>
                        {acc.libelle}
                    </option>
                ))}
            </datalist>

            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                <thead>
                    <tr style={{ borderBottom: '2px solid var(--color-border)', color: 'var(--color-text-muted)' }}>
                        <th style={{ padding: '0.75rem', textAlign: 'left', width: '120px' }}>Date</th>
                        <th style={{ padding: '0.75rem', textAlign: 'left' }}>N° compte</th>
                        <th style={{ padding: '0.75rem', textAlign: 'left' }}>Libellé</th>
                        <th style={{ padding: '0.75rem', textAlign: 'right', width: '150px' }}>Débit</th>
                        <th style={{ padding: '0.75rem', textAlign: 'right', width: '150px' }}>Crédit</th>
                    </tr>
                </thead>
                <tbody>
                    {journalRows.map((row) => (
                        <tr key={row.id} style={{ borderBottom: '1px solid var(--paper-line-color)' }}>
                            <td style={{ padding: '0.5rem' }}>
                                <input
                                    type="text"
                                    value={row.date}
                                    onChange={e => updateRow(row.id, 'date', e.target.value)}
                                    placeholder="JJ/MM"
                                    style={{ width: '100%', border: 'none', background: 'transparent' }}
                                />
                            </td>
                            <td style={{ padding: '0.5rem' }}>
                                <input
                                    type="text"
                                    list="account-options"
                                    value={row.compte}
                                    onChange={e => updateRow(row.id, 'compte', e.target.value)}
                                    placeholder="N° compte"
                                    style={{ width: '100%', border: 'none', background: 'transparent' }}
                                />
                            </td>
                            <td style={{ padding: '0.5rem' }}>
                                <input
                                    type="text"
                                    value={row.label}
                                    onChange={e => updateRow(row.id, 'label', e.target.value)}
                                    placeholder="Description..."
                                    style={{ width: '100%', border: 'none', background: 'transparent' }}
                                />
                            </td>
                            <td style={{ padding: '0.5rem' }}>
                                <input
                                    type="number"
                                    value={row.debit}
                                    onChange={e => updateRow(row.id, 'debit', e.target.value)}
                                    placeholder="0.00"
                                    style={{ width: '100%', border: 'none', background: 'transparent', textAlign: 'right' }}
                                />
                            </td>
                            <td style={{ padding: '0.5rem' }}>
                                <input
                                    type="number"
                                    value={row.credit}
                                    onChange={e => updateRow(row.id, 'credit', e.target.value)}
                                    placeholder="0.00"
                                    style={{ width: '100%', border: 'none', background: 'transparent', textAlign: 'right' }}
                                />
                            </td>
                        </tr>
                    ))}
                </tbody>
                <tfoot>
                    <tr style={{ borderTop: '2px solid var(--color-border)', fontWeight: 'bold', background: 'rgba(0,0,0,0.02)' }}>
                        <td colSpan={2} style={{ padding: '0.75rem', textAlign: 'right' }}>Totaux :</td>
                        <td style={{ padding: '0.75rem', textAlign: 'right', color: isBalanced ? 'var(--color-primary)' : '#ef4444' }}>
                            {totalDebit.toFixed(2)}
                        </td>
                        <td style={{ padding: '0.75rem', textAlign: 'right', color: isBalanced ? 'var(--color-primary)' : '#ef4444' }}>
                            {totalCredit.toFixed(2)}
                        </td>
                    </tr>
                </tfoot>
            </table>
            {!isBalanced && (
                <div style={{ marginTop: '1rem', padding: '0.5rem', background: '#fee2e2', color: '#b91c1c', borderRadius: 'var(--radius-md)', fontSize: '0.875rem', textAlign: 'center' }}>
                    ⚠️ Le journal n'est pas équilibré (Écart: {(totalDebit - totalCredit).toFixed(2)})
                </div>
            )}
        </DocumentLayout>
    );
}
