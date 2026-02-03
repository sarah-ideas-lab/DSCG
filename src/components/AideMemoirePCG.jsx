import { useState, useMemo } from 'react';
import { Search, ChevronDown, ChevronRight } from 'lucide-react';
import { PCG_STRUCTURE } from '../planComptable';

export function AideMemoirePCG() {
    const [searchTerm, setSearchTerm] = useState('');
    const [expandedClasses, setExpandedClasses] = useState({});

    const toggleClass = (id) => {
        setExpandedClasses(prev => ({ ...prev, [id]: !prev[id] }));
    };

    // Filter and Auto-Expand Logic
    const filteredData = useMemo(() => {
        if (!searchTerm) return PCG_STRUCTURE;

        const lowerTerm = searchTerm.toLowerCase();

        return PCG_STRUCTURE.map(cls => {
            const matchingAccounts = cls.accounts.filter(acc =>
                acc.code.includes(lowerTerm) || acc.label.toLowerCase().includes(lowerTerm)
            );

            if (matchingAccounts.length > 0) {
                return { ...cls, accounts: matchingAccounts, forceExpand: true };
            }
            return null;
        }).filter(Boolean);
    }, [searchTerm]);

    return (
        <div className="glass-panel no-print" style={{ padding: '1rem', marginTop: '1rem', border: '1px solid #fed7aa', background: '#fff7ed' }}>
            <h3 style={{ fontSize: '1rem', color: '#ea580c', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                💡 Aide-mémoire PCG
            </h3>

            {/* Search Bar */}
            <div style={{ position: 'relative', marginBottom: '0.75rem' }}>
                <Search size={14} style={{ position: 'absolute', left: '0.5rem', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                <input
                    type="text"
                    placeholder="Rechercher un compte..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                        width: '100%',
                        padding: '0.25rem 0.5rem 0.25rem 1.75rem',
                        fontSize: '0.85rem',
                        background: 'white',
                        border: '1px solid #fdba74'
                    }}
                />
            </div>

            {/* Accordion List */}
            <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                {filteredData.length === 0 ? (
                    <div style={{ fontSize: '0.8rem', color: '#6b7280', fontStyle: 'italic' }}>Aucun compte trouvé.</div>
                ) : (
                    filteredData.map(cls => {
                        const isExpanded = searchTerm ? true : expandedClasses[cls.id];

                        return (
                            <div key={cls.id} style={{ marginBottom: '0.5rem' }}>
                                <div
                                    onClick={() => toggleClass(cls.id)}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        fontSize: '0.85rem',
                                        fontWeight: 'bold',
                                        cursor: 'pointer',
                                        color: '#c2410c',
                                        padding: '0.25rem',
                                        borderRadius: '0.25rem',
                                        background: isExpanded ? 'rgba(255,237,213, 0.5)' : 'transparent'
                                    }}
                                >
                                    {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                                    <span style={{ marginLeft: '0.25rem' }}>Classe {cls.id} : {cls.label}</span>
                                </div>

                                {isExpanded && (
                                    <div style={{ marginLeft: '0.5rem', borderLeft: '1px solid #fdba74', paddingLeft: '0.5rem' }}>
                                        {cls.accounts.map(acc => (
                                            <div key={acc.code} style={{ fontSize: '0.8rem', padding: '0.1rem 0', color: '#4b5563' }}>
                                                <span style={{ fontWeight: 600, color: '#ea580c' }}>{acc.code}</span> - {acc.label}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
}
