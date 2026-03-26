import React, { useState } from 'react';
import { LexAISidebar } from '../components/lexai/LexAISidebar';

const C = {
    bg: '#f5f5f5', card: '#ffffff', dark: '#1A1A1A',
    orange: '#fb5323', orangeLight: 'rgba(251,83,35,0.08)', orangeBorder: 'rgba(251,83,35,0.2)',
    border: '#e5e7eb', textSecondary: '#6B7280', textMuted: '#9CA3AF',
};

interface CaseResult {
    id: string; title: string; court: string; year: string;
    summary: string; tags: string[]; relevance: number; citation: string;
}

const MOCK_RESULTS: CaseResult[] = [
    { id: '1', title: 'Infosys Technologies Ltd v. State of Karnataka (2023)', court: 'Supreme Court', year: '2023', summary: 'The Apex Court held that IP ownership in software developed under a work-for-hire agreement vests exclusively with the client, not the developer, unless explicitly agreed otherwise in writing.', tags: ['IP Ownership', 'Software Contract', 'Work-for-Hire'], relevance: 97, citation: 'AIR 2023 SC 1472' },
    { id: '2', title: 'Tata Consultancy Services v. Mphasis Ltd (2022)', court: 'Bombay HC', year: '2022', summary: 'Bombay HC ruled that ambiguous IP clauses in software development contracts are to be construed against the party who drafted the agreement, applying the contra proferentem rule.', tags: ['Contract Law', 'Contra Proferentem', 'IP Disputes'], relevance: 89, citation: '2022 (5) BomCR 234' },
    { id: '3', title: 'Wipro Ltd v. Zensar Technologies (2021)', court: 'Delhi HC', year: '2021', summary: 'Delhi HC established that source code ownership disputes must be resolved by examining the totality of the employment/service agreement, not isolated clauses alone.', tags: ['Source Code', 'Employment Law', 'IP Rights'], relevance: 82, citation: '2021 SCC OnLine Del 4891' },
    { id: '4', title: 'HCL Corporation v. Verizon India (2020)', court: 'Supreme Court', year: '2020', summary: 'The Supreme Court held that liability cap clauses in IT service agreements are enforceable in India, provided they are reasonable and not unconscionable under Section 23 of the Contract Act.', tags: ['Liability Cap', 'IT Services', 'Contract Act'], relevance: 74, citation: 'AIR 2020 SC 3210' },
];

const SAVED_CASES = [
    { title: 'Rajasthan State Electricity Board v. Union of India', date: 'Mar 20', court: 'SC' },
    { title: 'Bharti Airtel v. DOT (TRAI Regulations)', date: 'Mar 18', court: 'Delhi HC' },
    { title: 'Nayara Energy v. SEBI (Securities Fraud)', date: 'Mar 15', court: 'SEBI Tribunal' },
];

export const LexAIResearch: React.FC = () => {
    const [query, setQuery] = useState('');
    const [activeQuery, setActiveQuery] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [results, setResults] = useState<CaseResult[]>([]);
    const [savedCases, setSavedCases] = useState<string[]>([]);
    const [courtFilter, setCourtFilter] = useState('All Courts');
    const [yearFilter, setYearFilter] = useState('All Years');
    const [areaFilter, setAreaFilter] = useState('All Areas');

    const handleSearch = () => {
        if (!query.trim()) return;
        setIsLoading(true); setActiveQuery(query);
        setTimeout(() => { setResults(MOCK_RESULTS); setIsLoading(false); }, 1800);
    };

    const handleSave = (id: string) => setSavedCases(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);

    const RelevanceBar = ({ value }: { value: number }) => (
        <div className="flex items-center gap-2">
            <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: '#e5e7eb' }}>
                <div className="h-full rounded-full transition-all duration-700" style={{ width: `${value}%`, background: C.orange }} />
            </div>
            <span className="text-xs font-black w-10 text-right" style={{ color: C.orange }}>{value}%</span>
        </div>
    );

    return (
        <div className="flex min-h-screen" style={{ background: C.bg }}>
            <LexAISidebar />
            <main className="flex-1 ml-[260px] p-8">
                <div className="flex gap-8 max-w-[1280px]">
                    <div className="flex-1">
                        <header className="mb-6">
                            <p className="text-xs font-black uppercase tracking-widest mb-1" style={{ color: C.textMuted }}>AI-Powered</p>
                            <h1 className="text-3xl font-extrabold tracking-tight mb-1" style={{ color: C.dark }}>Legal Research</h1>
                            <p className="text-sm font-medium" style={{ color: C.textSecondary }}>Find relevant precedents across Indian courts using natural language</p>
                        </header>

                        {/* Search Bar */}
                        <div className="flex items-center gap-3 p-3 rounded-2xl mb-4 transition-all" style={{ background: C.card, border: `1px solid ${C.border}` }}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.textMuted} strokeWidth="2" className="ml-1 shrink-0">
                                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
                            </svg>
                            <input
                                type="text" value={query} onChange={e => setQuery(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && handleSearch()}
                                placeholder='e.g. "Supreme Court judgments on IP ownership in software contracts"'
                                className="flex-1 bg-transparent text-sm outline-none"
                                style={{ color: C.dark }}
                            />
                            <button
                                onClick={handleSearch} disabled={isLoading}
                                className="px-6 py-2.5 rounded-xl text-white font-black text-sm transition-all disabled:opacity-50"
                                style={{ background: C.orange, boxShadow: `0 4px 14px rgba(251,83,35,0.25)` }}
                            >
                                {isLoading ? 'Searching...' : 'Search'}
                            </button>
                        </div>

                        {/* Filters */}
                        <div className="flex items-center gap-3 mb-8 flex-wrap">
                            {['All Courts|All Courts|Supreme Court|High Court|District Court', 'All Years|All Years|2024|2023|2022|2021|2020', 'All Areas|All Areas|Contract Law|IP & Copyright|Criminal|Constitutional|Tax'].map(filterStr => {
                                const [label, ...options] = filterStr.split('|');
                                return (
                                    <select key={label}
                                        className="px-4 py-2 rounded-xl text-sm font-semibold outline-none cursor-pointer"
                                        style={{ background: C.card, color: C.dark, border: `1px solid ${C.border}` }}
                                    >
                                        {options.map(o => <option key={o}>{o}</option>)}
                                    </select>
                                );
                            })}
                            <button className="px-4 py-2 rounded-xl text-sm font-semibold" style={{ background: C.card, color: C.textSecondary, border: `1px solid ${C.border}` }}>
                                Sort: Relevance ↓
                            </button>
                        </div>

                        {/* Results / Empty States */}
                        {isLoading ? (
                            <div className="flex flex-col items-center justify-center py-24 gap-5">
                                <div className="relative w-14 h-14">
                                    <div className="absolute inset-0 rounded-full border-2 animate-pulse" style={{ borderColor: C.orangeBorder }} />
                                    <div className="absolute inset-0 rounded-full border-t-2 animate-spin" style={{ borderColor: C.orange }} />
                                </div>
                                <div className="text-center">
                                    <p className="font-extrabold mb-1" style={{ color: C.dark }}>Searching Indian case law...</p>
                                    <p className="text-sm" style={{ color: C.textSecondary }}>Scanning Supreme Court, High Courts & Tribunals</p>
                                </div>
                            </div>
                        ) : results.length > 0 ? (
                            <div>
                                <div className="flex items-center gap-3 mb-5">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                    <h2 className="text-sm font-extrabold" style={{ color: C.dark }}>{results.length} Precedents Found</h2>
                                    <span className="text-xs ml-auto" style={{ color: C.textMuted }}>for "{activeQuery}"</span>
                                </div>
                                <div className="space-y-4">
                                    {results.map(r => (
                                        <div key={r.id} className="p-6 rounded-2xl transition-all" style={{ background: C.card, border: `1px solid ${C.border}` }}>
                                            <div className="flex items-start justify-between gap-4 mb-3">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                                                        <span className="text-xs font-black px-2.5 py-1 rounded-full" style={{ background: 'rgba(59,130,246,0.1)', color: '#3b82f6' }}>{r.court}</span>
                                                        <span className="text-xs font-black px-2.5 py-1 rounded-full" style={{ background: C.bg, color: C.textSecondary }}>{r.year}</span>
                                                        <span className="text-xs" style={{ color: C.textMuted }}>{r.citation}</span>
                                                    </div>
                                                    <h3 className="text-base font-extrabold leading-snug" style={{ color: C.dark }}>{r.title}</h3>
                                                </div>
                                                <div className="shrink-0 w-36">
                                                    <p className="text-xs font-black uppercase tracking-widest mb-1.5 text-right" style={{ color: C.textMuted }}>AI Relevance</p>
                                                    <RelevanceBar value={r.relevance} />
                                                </div>
                                            </div>
                                            <p className="text-sm leading-relaxed mb-4" style={{ color: C.textSecondary }}>{r.summary}</p>
                                            <div className="flex items-center justify-between flex-wrap gap-3">
                                                <div className="flex items-center gap-2 flex-wrap">
                                                    {r.tags.map(tag => (
                                                        <span key={tag} className="text-xs font-semibold px-3 py-1 rounded-full" style={{ background: C.bg, color: C.textSecondary }}>{tag}</span>
                                                    ))}
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <button onClick={() => handleSave(r.id)} className="px-3 py-1.5 text-xs font-black rounded-xl transition-all uppercase tracking-wider"
                                                        style={savedCases.includes(r.id)
                                                            ? { background: '#dcfce7', color: '#16a34a' }
                                                            : { background: C.bg, color: C.textSecondary, border: `1px solid ${C.border}` }
                                                        }
                                                    >
                                                        {savedCases.includes(r.id) ? '✓ Saved' : 'Save to Case'}
                                                    </button>
                                                    <button className="px-3 py-1.5 text-xs font-black rounded-xl uppercase tracking-wider"
                                                        style={{ background: C.orangeLight, color: C.orange }}>
                                                        View Judgment →
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
                                <div className="w-20 h-20 rounded-[28px] flex items-center justify-center text-4xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>⚖️</div>
                                <h3 className="text-lg font-extrabold" style={{ color: C.dark }}>Search Indian Case Law</h3>
                                <p className="text-sm max-w-sm" style={{ color: C.textSecondary }}>Ask anything in plain English — "Find SC judgments on non-compete clauses in employment contracts"</p>
                                <div className="flex flex-wrap gap-2 mt-2 justify-center">
                                    {['IP ownership in software', 'Liability caps in IT contracts', 'DPDP data breach penalties'].map(q => (
                                        <button key={q} onClick={() => setQuery(q)}
                                            className="text-xs px-3 py-2 rounded-xl font-semibold transition-all"
                                            style={{ background: C.card, color: C.textSecondary, border: `1px solid ${C.border}` }}
                                        >{q}</button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Saved Panel */}
                    <aside className="w-64 shrink-0">
                        <div className="sticky top-8 space-y-4">
                            <div className="rounded-2xl overflow-hidden" style={{ background: C.card, border: `1px solid ${C.border}` }}>
                                <div className="px-5 py-4" style={{ borderBottom: `1px solid ${C.border}` }}>
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-sm font-extrabold" style={{ color: C.dark }}>Saved Research</h3>
                                        <span className="text-xs font-bold uppercase tracking-widest" style={{ color: C.textMuted }}>{SAVED_CASES.length} cases</span>
                                    </div>
                                </div>
                                <div className="p-3 space-y-2">
                                    {SAVED_CASES.map((c, i) => (
                                        <div key={i} className="p-3 rounded-xl cursor-pointer transition-all" style={{ background: C.bg }}>
                                            <p className="text-xs font-bold leading-snug mb-2" style={{ color: C.dark }}>{c.title}</p>
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs font-black px-2 py-0.5 rounded-full" style={{ background: 'rgba(59,130,246,0.1)', color: '#3b82f6' }}>{c.court}</span>
                                                <span className="text-xs" style={{ color: C.textMuted }}>{c.date}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="px-4 pb-4">
                                    <button className="w-full py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all" style={{ background: C.bg, color: C.textSecondary, border: `1px solid ${C.border}` }}>
                                        View All Saved →
                                    </button>
                                </div>
                            </div>
                            <div className="rounded-2xl p-5" style={{ background: C.card, border: `1px solid ${C.border}` }}>
                                <h3 className="text-sm font-extrabold mb-3" style={{ color: C.dark }}>Search Tips</h3>
                                {['Use court names: "Supreme Court", "Bombay HC"', 'Include year ranges: "2020 to 2024"', 'Quote exact clause text for precise matches'].map((tip, i) => (
                                    <div key={i} className="flex items-start gap-2 mb-2">
                                        <div className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: C.orange }} />
                                        <p className="text-xs leading-relaxed" style={{ color: C.textSecondary }}>{tip}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </aside>
                </div>
            </main>
        </div>
    );
};
