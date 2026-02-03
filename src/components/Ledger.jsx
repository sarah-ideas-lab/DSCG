import { useAccounting } from '../context/AccountingContext';
import { DocumentLayout } from './DocumentLayout';
import { planComptable } from '../planComptable';

export function Ledger() {
    const { journalRows } = useAccounting();

    // Group journal rows by account number
    const accounts = journalRows.reduce((acc, row) => {
        if (!row.compte) return acc;

        if (!acc[row.compte]) {
            // Find account name from planComptable or use the one from the row if available
            const planDetails = planComptable.find(p => p.compte === row.compte);
            const accountName = planDetails ? planDetails.libelle : (row.label || 'Compte Inconnu');

            acc[row.compte] = {
                id: row.compte,
                number: row.compte,
                name: accountName,
                rows: []
            };
        }

        // Only add if there is a debit or credit amount
        if (row.debit || row.credit) {
            acc[row.compte].rows.push({
                id: row.id,
                date: row.date,
                label: row.label,
                debit: row.debit,
                credit: row.credit
            });
        }

        return acc;
    }, {});

    // Sort accounts by number
    const sortedAccounts = Object.values(accounts).sort((a, b) => a.number.localeCompare(b.number));

    return (
        <DocumentLayout
            title="Grand Livre"
            actions={
                <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', fontStyle: 'italic' }}>
                    Généré automatiquement depuis le Journal
                </div>
            }
        >
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                {sortedAccounts.length === 0 ? (
                    <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '2rem', color: 'var(--color-text-muted)' }}>
                        Aucune écriture comptable trouvée dans le journal.
                    </div>
                ) : (
                    sortedAccounts.map(account => {
                        const totalDebit = account.rows.reduce((sum, r) => sum + (parseFloat(r.debit) || 0), 0);
                        const totalCredit = account.rows.reduce((sum, r) => sum + (parseFloat(r.credit) || 0), 0);
                        const balance = totalDebit - totalCredit;

                        return (
                            <div key={account.id} className="glass-panel" style={{ padding: '1rem', border: '1px solid var(--color-border)' }}>
                                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.5rem', borderBottom: '2px solid var(--color-primary)', paddingBottom: '0.25rem' }}>
                                    <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 'bold' }}>
                                        {account.number} - {account.name}
                                    </h3>
                                </div>

                                <div style={{ border: '1px solid var(--color-text-main)', display: 'flex', flexDirection: 'column' }}>
                                    <div style={{ display: 'flex', borderBottom: '1px solid var(--color-text-main)', fontWeight: 'bold', fontSize: '0.8rem', textAlign: 'center', background: '#f1f5f9' }}>
                                        <div style={{ flex: 1, padding: '0.25rem', borderRight: '1px solid var(--color-text-main)' }}>DÉBIT</div>
                                        <div style={{ flex: 1, padding: '0.25rem' }}>CRÉDIT</div>
                                    </div>
                                    {account.rows.map(row => (
                                        <div key={row.id} style={{ display: 'flex', borderBottom: '1px solid #e2e8f0', fontSize: '0.9rem' }}>
                                            <div style={{ flex: 1, borderRight: '1px solid var(--color-text-main)', padding: '0.25rem', textAlign: 'right' }}>
                                                {row.debit && parseFloat(row.debit).toFixed(2)}
                                            </div>
                                            <div style={{ flex: 1, padding: '0.25rem', textAlign: 'right' }}>
                                                {row.credit && parseFloat(row.credit).toFixed(2)}
                                            </div>
                                        </div>
                                    ))}
                                    {/* Empty row for spacing if needed */}
                                    {account.rows.length === 0 && (
                                        <div style={{ height: '30px', borderBottom: '1px solid #e2e8f0' }}></div>
                                    )}
                                </div>

                                <div style={{ marginTop: '0.5rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', fontWeight: 'bold' }}>
                                    <span>Solde:</span>
                                    <span style={{ color: balance >= 0 ? 'var(--color-text-main)' : '#ef4444' }}>
                                        {balance >= 0 ? `D ${balance.toFixed(2)}` : `C ${Math.abs(balance).toFixed(2)}`}
                                    </span>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </DocumentLayout>
    );
}
