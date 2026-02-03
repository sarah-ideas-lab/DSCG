import { createContext, useContext, useState } from 'react';

const AccountingContext = createContext();

export function AccountingProvider({ children }) {
    // Journal State
    const [journalRows, setJournalRows] = useState(
        Array(20).fill(null).map((_, i) => ({ id: i + 1, date: '', label: '', debit: '', credit: '' }))
    );

    // Ledger State (Grand Livre)
    const [ledgerAccounts, setLedgerAccounts] = useState([
        { id: 1, name: 'Capital (101)', rows: [{ id: 1, label: '', debit: '', credit: '' }] },
        { id: 2, name: 'Banque (512)', rows: [{ id: 1, label: '', debit: '', credit: '' }] },
        { id: 3, name: 'Achats Marchandises (607)', rows: [{ id: 1, label: '', debit: '', credit: '' }] },
        { id: 4, name: 'Ventes Marchandises (707)', rows: [{ id: 1, label: '', debit: '', credit: '' }] },
        { id: 5, name: 'Fournisseurs (401)', rows: [{ id: 1, label: '', debit: '', credit: '' }] },
        { id: 6, name: 'Clients (411)', rows: [{ id: 1, label: '', debit: '', credit: '' }] },
    ]);

    // Balance Sheet State
    const [balanceItems, setBalanceItems] = useState({
        assets: [{ id: 1, name: '', amount: '' }, { id: 2, name: '', amount: '' }, { id: 3, name: '', amount: '' }],
        liabilities: [{ id: 1, name: '', amount: '' }, { id: 2, name: '', amount: '' }, { id: 3, name: '', amount: '' }],
    });

    // Income Statement State (Compte de Résultat)
    const [incomeItems, setIncomeItems] = useState({
        expenses: [{ id: 1, name: '', amount: '' }, { id: 2, name: '', amount: '' }, { id: 3, name: '', amount: '' }],
        revenue: [{ id: 1, name: '', amount: '' }, { id: 2, name: '', amount: '' }, { id: 3, name: '', amount: '' }],
    });

    const resetAll = () => {
        if (confirm('Voulez-vous vraiment tout effacer et recommencer ?')) {
            // Reset Journal
            setJournalRows(Array(20).fill(null).map((_, i) => ({ id: i + 1, date: '', label: '', debit: '', credit: '' })));

            // Reset Ledger (Keep structure, clear rows)
            setLedgerAccounts(accs => accs.map(a => ({
                ...a,
                rows: [{ id: 1, label: '', debit: '', credit: '' }]
            })));

            // Reset Balance
            setBalanceItems({
                assets: [{ id: 1, name: '', amount: '' }, { id: 2, name: '', amount: '' }, { id: 3, name: '', amount: '' }],
                liabilities: [{ id: 1, name: '', amount: '' }, { id: 2, name: '', amount: '' }, { id: 3, name: '', amount: '' }],
            });

            // Reset Income Statement
            setIncomeItems({
                expenses: [{ id: 1, name: '', amount: '' }, { id: 2, name: '', amount: '' }, { id: 3, name: '', amount: '' }],
                revenue: [{ id: 1, name: '', amount: '' }, { id: 2, name: '', amount: '' }, { id: 3, name: '', amount: '' }],
            });
        }
    };

    const value = {
        journalRows, setJournalRows,
        ledgerAccounts, setLedgerAccounts,
        balanceItems, setBalanceItems,
        incomeItems, setIncomeItems,
        resetAll
    };

    return (
        <AccountingContext.Provider value={value}>
            {children}
        </AccountingContext.Provider>
    );
}

export function useAccounting() {
    return useContext(AccountingContext);
}
