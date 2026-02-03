import { createContext, useContext, useState } from 'react';

const AccountingContext = createContext();

export function AccountingProvider({ children }) {
    // Journal State
    // Note: 'compte' field added based on user preference
    const [journalRows, setJournalRows] = useState(
        Array(20).fill(null).map((_, i) => ({ id: i + 1, date: '', compte: '', label: '', debit: '', credit: '' }))
    );

    // Ledger State (Grand Livre)
    const [ledgerAccounts, setLedgerAccounts] = useState([
        { id: 1, name: 'Capital (101)', rows: [{ id: 1, compte: '', label: '', debit: '', credit: '' }] },
        { id: 2, name: 'Banque (512)', rows: [{ id: 1, compte: '', label: '', debit: '', credit: '' }] },
        { id: 3, name: 'Achats Marchandises (607)', rows: [{ id: 1, compte: '', label: '', debit: '', credit: '' }] },
        { id: 4, name: 'Ventes Marchandises (707)', rows: [{ id: 1, compte: '', label: '', debit: '', credit: '' }] },
        { id: 5, name: 'Fournisseurs (401)', rows: [{ id: 1, compte: '', label: '', debit: '', credit: '' }] },
        { id: 6, name: 'Clients (411)', rows: [{ id: 1, compte: '', label: '', debit: '', credit: '' }] },
    ]);

    // Balance Sheet State - Structured Standard Model
    const initialBalance = {
        assets: {
            immobilise: [{ id: 1, name: 'Immobilisations Incorporelles', amount: '' }, { id: 2, name: 'Immobilisations Corporelles', amount: '' }, { id: 3, name: 'Immobilisations Financières', amount: '' }],
            circulant: [{ id: 1, name: 'Stocks et En-cours', amount: '' }, { id: 2, name: 'Créances Clients', amount: '' }, { id: 3, name: 'Disponibilités', amount: '' }],
            regularisation: [{ id: 1, name: 'Comptes de Régularisation', amount: '' }]
        },
        liabilities: {
            capitaux: [{ id: 1, name: 'Capital Social', amount: '' }, { id: 2, name: 'Réserves', amount: '' }, { id: 3, name: 'Résultat de l\'exercice', amount: '' }],
            provisions: [{ id: 1, name: 'Provisions pour risques', amount: '' }],
            dettes: [{ id: 1, name: 'Emprunts', amount: '' }, { id: 2, name: 'Dettes Fournisseurs', amount: '' }, { id: 3, name: 'Dettes Fiscales/Sociales', amount: '' }]
        }
    };
    const [balanceItems, setBalanceItems] = useState(initialBalance);

    // Income Statement State - Structured Standard Model
    const initialIncome = {
        exploitation: {
            charges: [{ id: 1, name: 'Achats de marchandises', amount: '' }, { id: 2, name: 'Charges externes', amount: '' }, { id: 3, name: 'Impôts et taxes', amount: '' }, { id: 4, name: 'Charges de personnel', amount: '' }, { id: 5, name: 'Dotations aux amortissements', amount: '' }],
            produits: [{ id: 1, name: 'Ventes de marchandises', amount: '' }, { id: 2, name: 'Production vendue', amount: '' }, { id: 3, name: 'Subventions d\'exploitation', amount: '' }]
        },
        financier: {
            charges: [{ id: 1, name: 'Intérêts et charges assimilées', amount: '' }],
            produits: [{ id: 1, name: 'Produits financiers', amount: '' }]
        },
        exceptionnel: {
            charges: [{ id: 1, name: 'Charges exceptionnelles', amount: '' }],
            produits: [{ id: 1, name: 'Produits exceptionnels', amount: '' }]
        }
    };
    const [incomeItems, setIncomeItems] = useState(initialIncome);

    const resetAll = () => {
        if (confirm('Voulez-vous vraiment tout effacer et recommencer ?')) {
            // Reset Journal
            setJournalRows(Array(20).fill(null).map((_, i) => ({ id: i + 1, date: '', compte: '', label: '', debit: '', credit: '' })));

            // Reset Ledger
            setLedgerAccounts(accs => accs.map(a => ({
                ...a,
                rows: [{ id: 1, compte: '', label: '', debit: '', credit: '' }]
            })));

            // Reset Balance (Restores initial structure)
            setBalanceItems(initialBalance);

            // Reset Income Statement (Restores initial structure)
            setIncomeItems(initialIncome);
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
