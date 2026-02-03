import { Plus, Trash2 } from 'lucide-react';
import { useAccounting } from '../context/AccountingContext';
import { DocumentLayout } from './DocumentLayout';

export function Ledger() {
    const { ledgerAccounts, setLedgerAccounts } = useAccounting();

    const addAccount = () => {
        const newId = Math.max(0, ...ledgerAccounts.map(a => a.id)) + 1;
        setLedgerAccounts([...ledgerAccounts, { id: newId, name: 'Nouveau Compte', rows: [{ id: 1, label: '', debit: '', credit: '' }] }]);
    };

    const updateAccountName = (id, name) => {
        setLedgerAccounts(accs => accs.map(a => a.id === id ? { ...a, name } : a));
    };

    const addRow = (accountId) => {
        setLedgerAccounts(accs => accs.map(a => {
            if (a.id === accountId) {
                const newRowId = Math.max(0, ...a.rows.map(r => r.id)) + 1;
                return { ...a, rows: [...a.rows, { id: newRowId, label: '', debit: '', credit: '' }] };
            }
            return a;
        }));
    };

    const updateRow = (accountId, rowId, field, value) => {
        setLedgerAccounts(accs => accs.map(a => {
            if (a.id === accountId) {
                return {
                    ...a,
                    rows: a.rows.map(r => r.id === rowId ? { ...r, [field]: value } : r)
                };
            }
            return a;
        }));
    };

    const deleteAccount = (id) => {
        if (confirm('Supprimer ce compte ?')) {
            setLedgerAccounts(accs => accs.filter(a => a.id !== id));
        }
    };

    return (
        <DocumentLayout
            title="Grand Livre"
            actions={
                <button className="btn btn-primary" onClick={addAccount} style={{ padding: '0.25rem 0.75rem', fontSize: '0.875rem' }}>
                    <Plus size={16} /> Nouveau Compte
                </button>
            }
        >
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                {ledgerAccounts.map(account => {
                    const totalDebit = account.rows.reduce((sum, r) => sum + (parseFloat(r.debit) || 0), 0);
                    const totalCredit = account.rows.reduce((sum, r) => sum + (parseFloat(r.credit) || 0), 0);
                    const balance = totalDebit - totalCredit;

                    return (
                        <div key={account.id} className="glass-panel" style={{ padding: '1rem', border: '1px solid var(--color-border)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <input
                                    value={account.name}
                                    onChange={e => updateAccountName(account.id, e.target.value)}
                                    style={{ fontWeight: 'bold', border: 'none', background: 'transparent', width: '70%', fontSize: '1.1rem' }}
                                />
                                <button onClick={() => deleteAccount(account.id)} style={{ color: '#ef4444', background: 'none', border: 'none' }}><Trash2 size={16} /></button>
                            </div>

                            <div style={{ border: '1px solid var(--color-text-main)', display: 'flex', flexDirection: 'column' }}>
                                <div style={{ display: 'flex', borderBottom: '1px solid var(--color-text-main)', fontWeight: 'bold', fontSize: '0.8rem', textAlign: 'center', background: '#f1f5f9' }}>
                                    <div style={{ flex: 1, padding: '0.25rem', borderRight: '1px solid var(--color-text-main)' }}>DÉBIT</div>
                                    <div style={{ flex: 1, padding: '0.25rem' }}>CRÉDIT</div>
                                </div>
                                {account.rows.map(row => (
                                    <div key={row.id} style={{ display: 'flex', borderBottom: '1px solid #e2e8f0', fontSize: '0.9rem' }}>
                                        <div style={{ flex: 1, borderRight: '1px solid var(--color-text-main)', padding: '0' }}>
                                            <input
                                                placeholder="Montant..."
                                                value={row.debit}
                                                onChange={e => updateRow(account.id, row.id, 'debit', e.target.value)}
                                                style={{ width: '100%', border: 'none', textAlign: 'right', padding: '0.25rem' }}
                                            />
                                        </div>
                                        <div style={{ flex: 1, padding: '0' }}>
                                            <input
                                                placeholder="Montant..."
                                                value={row.credit}
                                                onChange={e => updateRow(account.id, row.id, 'credit', e.target.value)}
                                                style={{ width: '100%', border: 'none', textAlign: 'right', padding: '0.25rem' }}
                                            />
                                        </div>
                                    </div>
                                ))}
                                <button onClick={() => addRow(account.id)} style={{ width: '100%', padding: '0.25rem', background: '#f8fafc', border: 'none', color: 'var(--color-primary)', fontSize: '0.8rem' }}>+ Ligne</button>
                            </div>

                            <div style={{ marginTop: '0.5rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', fontWeight: 'bold' }}>
                                <span>Solde:</span>
                                <span style={{ color: balance >= 0 ? 'var(--color-text-main)' : '#ef4444' }}>
                                    {balance >= 0 ? `D ${balance.toFixed(2)}` : `C ${Math.abs(balance).toFixed(2)}`}
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </DocumentLayout>
    );
}
