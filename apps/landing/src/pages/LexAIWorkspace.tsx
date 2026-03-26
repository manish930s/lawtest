import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LexAISidebar } from '../components/lexai/LexAISidebar';

const C = {
    bg: '#f5f5f5', card: '#ffffff', dark: '#1A1A1A',
    orange: '#fb5323', orangeLight: 'rgba(251,83,35,0.08)', orangeBorder: 'rgba(251,83,35,0.2)',
    border: '#e5e7eb', textSecondary: '#6B7280', textMuted: '#9CA3AF',
};

interface WorkspaceDoc {
    id: string; name: string; type: 'judgment' | 'research' | 'summary';
    court?: string; date: string; tags: string[]; pinned?: boolean;
}

const DOCS: WorkspaceDoc[] = [
    { id: '1', name: 'State v. Sharma — IP Ownership Judgment', type: 'judgment', court: 'Supreme Court • 2023', date: 'Mar 20, 2026', tags: ['IP Law', 'Software', 'Work-for-Hire'], pinned: true },
    { id: '2', name: 'Research: Software IP Ownership Cases', type: 'research', date: 'Mar 20, 2026', tags: ['IP Rights', 'Precedents', '4 Cases'] },
    { id: '3', name: 'IP_Rights_Bombay_HC.pdf — Analysis', type: 'judgment', court: 'Bombay HC • 2022', date: 'Mar 21, 2026', tags: ['Contract Law', 'Contra Proferentem'] },
    { id: '4', name: 'Summary: Liability Cap Enforceability in IT', type: 'summary', date: 'Mar 18, 2026', tags: ['Liability', 'IT Contracts', 'Contract Act'], pinned: true },
    { id: '5', name: 'DPDP Compliance Research Notes', type: 'research', date: 'Mar 15, 2026', tags: ['DPDP 2023', 'Data Privacy', 'Compliance'] },
];

const typeConfig = {
    judgment: { label: 'Judgment', bg: 'rgba(59,130,246,0.08)', text: '#3b82f6', icon: '⚖️' },
    research: { label: 'Research', bg: 'rgba(139,92,246,0.08)', text: '#8b5cf6', icon: '🔍' },
    summary: { label: 'Summary', bg: 'rgba(16,185,129,0.08)', text: '#10b981', icon: '📋' },
};

export const LexAIWorkspace: React.FC = () => {
    const [docs, setDocs] = useState<WorkspaceDoc[]>(DOCS);
    const [filter, setFilter] = useState<'all' | 'judgment' | 'research' | 'summary'>('all');
    const [search, setSearch] = useState('');

    const filtered = docs.filter(d => {
        const mf = filter === 'all' || d.type === filter;
        const ms = d.name.toLowerCase().includes(search.toLowerCase()) || d.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
        return mf && ms;
    });

    const pinned = filtered.filter(d => d.pinned);
    const rest = filtered.filter(d => !d.pinned);
    const togglePin = (id: string) => setDocs(p => p.map(d => d.id === id ? { ...d, pinned: !d.pinned } : d));

    const DocCard = ({ doc }: { doc: WorkspaceDoc }) => {
        const tc = typeConfig[doc.type];
        return (
            <div className="p-5 rounded-2xl transition-all group cursor-pointer border" style={{ background: C.card, borderColor: C.border }}>
                <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                        <span className="text-xl">{tc.icon}</span>
                        <span className="text-xs font-black px-2.5 py-1 rounded-full uppercase tracking-wider" style={{ background: tc.bg, color: tc.text }}>{tc.label}</span>
                    </div>
                    <button onClick={e => { e.stopPropagation(); togglePin(doc.id); }} className="opacity-0 group-hover:opacity-100 transition-all p-1 rounded-lg" style={{ color: doc.pinned ? C.orange : C.textMuted }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill={doc.pinned ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                            <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                    </button>
                </div>
                <h3 className="text-sm font-extrabold leading-snug mb-2 transition-colors" style={{ color: C.dark }}>{doc.name}</h3>
                {doc.court && <p className="text-xs font-semibold mb-3" style={{ color: '#3b82f6' }}>{doc.court}</p>}
                <div className="flex items-center gap-2 flex-wrap mb-3">
                    {doc.tags.map(tag => (
                        <span key={tag} className="text-xs font-medium px-2 py-0.5 rounded-full" style={{ background: C.bg, color: C.textSecondary }}>{tag}</span>
                    ))}
                </div>
                <div className="flex items-center justify-between">
                    <span className="text-xs" style={{ color: C.textMuted }}>{doc.date}</span>
                    <Link to={`/lexai/chat/${doc.id}`} onClick={e => e.stopPropagation()} className="opacity-0 group-hover:opacity-100 text-xs font-black uppercase tracking-wider transition-all" style={{ color: C.orange }}>Open Chat →</Link>
                </div>
            </div>
        );
    };

    return (
        <div className="flex min-h-screen" style={{ background: C.bg }}>
            <LexAISidebar />
            <main className="flex-1 ml-[260px] p-8">
                <div className="max-w-[1100px]">
                    {/* Header */}
                    <header className="flex items-start justify-between mb-8">
                        <div>
                            <p className="text-xs font-black uppercase tracking-widest mb-1" style={{ color: C.textMuted }}>Research Library</p>
                            <h1 className="text-3xl font-extrabold tracking-tight mb-1" style={{ color: C.dark }}>Workspace</h1>
                            <p className="text-sm font-medium" style={{ color: C.textSecondary }}>All your saved judgments, research notes, and summaries</p>
                        </div>
                        <Link to="/lexai/upload" className="flex items-center gap-2 px-5 py-3 rounded-[14px] text-white font-black text-sm shadow-lg transition-all" style={{ background: C.orange, boxShadow: `0 8px 24px rgba(251,83,35,0.25)` }}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="12" x2="12" y1="5" y2="19" /><line x1="5" x2="19" y1="12" y2="12" />
                            </svg>
                            Upload Document
                        </Link>
                    </header>

                    {/* Stats */}
                    <div className="grid grid-cols-4 gap-4 mb-8">
                        {[
                            { label: 'Judgments', value: docs.filter(d => d.type === 'judgment').length, icon: '⚖️', color: '#3b82f6' },
                            { label: 'Research Notes', value: docs.filter(d => d.type === 'research').length, icon: '🔍', color: '#8b5cf6' },
                            { label: 'Summaries', value: docs.filter(d => d.type === 'summary').length, icon: '📋', color: '#10b981' },
                            { label: 'Hours Saved', value: '8.5h', icon: '⏱️', color: C.orange },
                        ].map(stat => (
                            <div key={stat.label} className="p-5 rounded-2xl border flex items-center gap-4" style={{ background: C.card, borderColor: C.border }}>
                                <span className="text-2xl">{stat.icon}</span>
                                <div>
                                    <p className="text-2xl font-extrabold tracking-tight" style={{ color: stat.color }}>{stat.value}</p>
                                    <p className="text-xs font-semibold" style={{ color: C.textSecondary }}>{stat.label}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Filters & Search */}
                    <div className="flex items-center gap-4 mb-7">
                        <div className="flex items-center gap-1 p-1 rounded-xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>
                            {(['all', 'judgment', 'research', 'summary'] as const).map(f => (
                                <button key={f} onClick={() => setFilter(f)} className="px-4 py-2 rounded-lg text-xs font-black transition-all capitalize tracking-wide"
                                    style={filter === f ? { background: C.orange, color: 'white' } : { color: C.textSecondary }}
                                >
                                    {f === 'all' ? 'All' : f + 's'}
                                </button>
                            ))}
                        </div>
                        <div className="flex-1 flex items-center gap-3 px-4 py-2.5 rounded-xl border" style={{ background: C.card, borderColor: C.border }}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.textMuted} strokeWidth="2">
                                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
                            </svg>
                            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, tags..."
                                className="bg-transparent text-sm outline-none flex-1" style={{ color: C.dark }}
                            />
                        </div>
                    </div>

                    {/* Pinned */}
                    {pinned.length > 0 && (
                        <div className="mb-8">
                            <div className="flex items-center gap-2 mb-4">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill={C.orange}><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                                <h2 className="text-xs font-black uppercase tracking-widest" style={{ color: C.orange }}>Pinned</h2>
                            </div>
                            <div className="grid grid-cols-2 gap-4">{pinned.map(doc => <DocCard key={doc.id} doc={doc} />)}</div>
                        </div>
                    )}

                    {/* All Documents */}
                    <div>
                        <h2 className="text-xs font-black uppercase tracking-widest mb-4" style={{ color: C.textMuted }}>
                            {filter === 'all' ? 'All Documents' : filter.charAt(0).toUpperCase() + filter.slice(1) + 's'} ({rest.length})
                        </h2>
                        {rest.length > 0 ? (
                            <div className="grid grid-cols-2 gap-4">{rest.map(doc => <DocCard key={doc.id} doc={doc} />)}</div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
                                <span className="text-4xl">📂</span>
                                <p className="text-sm" style={{ color: C.textSecondary }}>No documents found</p>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};
