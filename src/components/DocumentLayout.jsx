import { Trash2, Printer } from 'lucide-react';

export function DocumentLayout({ title, children, actions }) {
    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', paddingBottom: '0.5rem', borderBottom: '2px solid var(--color-border)' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--color-primary)' }}>{title}</h3>
                <div className="no-print" style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn btn-outline" onClick={handlePrint} title="Imprimer">
                        <Printer size={18} />
                    </button>
                    {actions}
                </div>
            </div>

            <div style={{ flex: 1, overflow: 'auto' }}>
                {children}
            </div>
        </div>
    );
}
