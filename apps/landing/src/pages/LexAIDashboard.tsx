import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LexAISidebar } from '../components/lexai/LexAISidebar';

// StartupKavach brand colors
const C = {
    bg: '#f5f5f5',          // Light grey bg - matches landing page feel
    card: '#ffffff',         // White cards
    cardHover: '#fafafa',
    dark: '#1A1A1A',        // Brand dark
    orange: '#fb5323',      // Brand orange
    orangeLight: 'rgba(251,83,35,0.08)',
    orangeBorder: 'rgba(251,83,35,0.2)',
    border: '#e5e7eb',      // Light border
    textPrimary: '#1A1A1A',
    textSecondary: '#6B7280',
    textMuted: '#9CA3AF',
};

interface Document {
    id: string;
    name: string;
    court: string;
    uploadDate: string;
    status: 'Analyzed' | 'Processing' | 'Pending';
    pages: number;
}

const DOCUMENTS: Document[] = [
    { id: 'doc1', name: 'State_v_Sharma_SC_2023.pdf', court: 'Supreme Court', uploadDate: 'Mar 20, 2026', status: 'Analyzed', pages: 48 },
    { id: 'doc2', name: 'IP_Rights_Bombay_HC.pdf', court: 'Bombay HC', uploadDate: 'Mar 21, 2026', status: 'Processing', pages: 32 },
    { id: 'doc3', name: 'DPDP_Compliance_Guidelines_2023.pdf', court: 'MeitY', uploadDate: 'Mar 18, 2026', status: 'Analyzed', pages: 87 },
    { id: 'doc4', name: 'Employment_Contract_Template_v3.pdf', court: 'N/A', uploadDate: 'Mar 15, 2026', status: 'Pending', pages: 15 },
];

const ACTIVITY = [
    { icon: '🤖', title: 'AI completed analysis', desc: 'State v. Sharma — identified 2 critical IP clauses', time: '2 min ago' },
    { icon: '🔍', title: 'Precedents found', desc: '4 similar cases for IP ownership disputes', time: '15 min ago' },
    { icon: '📄', title: 'Document uploaded', desc: 'IP_Rights_Bombay_HC.pdf — processing started', time: '1 hr ago' },
    { icon: '💾', title: 'Research saved', desc: 'Liability Cap Enforceability — saved to workspace', time: '3 hrs ago' },
    { icon: '📊', title: 'Summary generated', desc: 'DPDP Compliance report ready for export', time: 'Yesterday' },
];

const statusConfig = {
    Analyzed: { bg: '#dcfce7', text: '#16a34a', dot: '#16a34a', label: 'Analyzed' },
    Processing: { bg: 'rgba(251,83,35,0.08)', text: '#fb5323', dot: '#fb5323', label: 'Processing...' },
    Pending: { bg: '#f3f4f6', text: '#9ca3af', dot: '#d1d5db', label: 'Pending' },
};

export const LexAIDashboard: React.FC = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<'all' | 'analyzed' | 'processing' | 'pending'>('all');
    const [docs, setDocs] = useState<Document[]>(DOCUMENTS);

    useEffect(() => {
        const customDocs = JSON.parse(localStorage.getItem('lexai_custom_docs') || '[]');
        if (customDocs.length > 0) {
            setDocs([...customDocs, ...DOCUMENTS]);
        }
    }, []);

    const filtered = docs.filter(d => activeTab === 'all' || d.status.toLowerCase() === activeTab);

    return (
        <div className="flex min-h-screen" style={{ background: C.bg }}>
            <LexAISidebar />
            <main className="flex-1 ml-[260px] p-8">
                <div className="flex gap-6 max-w-[1400px]">
                    {/* Main */}
                    <div className="flex-1">
                        {/* Header */}
                        <header className="flex items-start justify-between mb-8">
                            <div>
                                <p className="text-xs font-black uppercase tracking-widest mb-1" style={{ color: C.textMuted }}>Sunday, March 22, 2026</p>
                                <h1 className="text-3xl font-extrabold tracking-tight mb-1" style={{ color: C.dark }}>
                                    Welcome back, <span style={{ color: C.orange }}>Counselor</span>
                                </h1>
                                <p className="text-sm font-medium" style={{ color: C.textSecondary }}>Your AI legal research system is ready.</p>
                            </div>
                            <Link
                                to="/lexai/upload"
                                className="flex items-center gap-2 px-6 py-3 rounded-[14px] text-white font-black text-sm shadow-lg transition-all active:scale-[0.98]"
                                style={{ background: C.orange, boxShadow: `0 8px 24px rgba(251,83,35,0.25)` }}
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="12" x2="12" y1="5" y2="19" /><line x1="5" x2="19" y1="12" y2="12" />
                                </svg>
                                Upload New Judgment
                            </Link>
                        </header>

                        {/* KPI Cards */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                            {[
                                { label: 'Docs Analyzed', value: '24', delta: '+3 this week', positive: true, icon: '📄', color: '#3b82f6' },
                                { label: 'Precedents Found', value: '156', delta: '+24 today', positive: true, icon: '🔍', color: '#8b5cf6' },
                                { label: 'Research Saved', value: '8.5h', delta: 'vs manual', positive: true, icon: '⏱️', color: '#10b981' },
                                { label: 'Active Cases', value: '7', delta: '2 due this week', positive: false, icon: '⚖️', color: C.orange },
                            ].map(kpi => (
                                <div key={kpi.label} className="p-5 rounded-2xl transition-all" style={{ background: C.card, border: `1px solid ${C.border}` }}>
                                    <div className="text-2xl mb-3">{kpi.icon}</div>
                                    <p className="text-xs font-black uppercase tracking-widest mb-1" style={{ color: C.textMuted }}>{kpi.label}</p>
                                    <p className="text-3xl font-extrabold tracking-tight" style={{ color: C.dark }}>{kpi.value}</p>
                                    <p className="text-xs font-semibold mt-1" style={{ color: kpi.positive ? '#10b981' : C.orange }}>{kpi.delta}</p>
                                </div>
                            ))}
                        </div>

                        {/* Quick Actions */}
                        <div className="grid grid-cols-3 gap-4 mb-8">
                            {[
                                { icon: '📤', title: 'Upload & Analyze', desc: 'Process new court judgment', href: '/lexai/upload', cta: 'Upload PDF' },
                                { icon: '🔎', title: 'Search Precedents', desc: 'Find relevant case law', href: '/lexai/research', cta: 'Start Search' },
                                { icon: '💬', title: 'Chat with AI', desc: 'Analyze an uploaded case', href: '/lexai/chat/demo', cta: 'Open Chat' },
                            ].map(a => (
                                <Link
                                    key={a.title}
                                    to={a.href}
                                    className="p-5 rounded-2xl transition-all group block"
                                    style={{ background: C.card, border: `1px solid ${C.border}` }}
                                >
                                    <span className="text-2xl mb-3 block">{a.icon}</span>
                                    <h3 className="text-sm font-extrabold mb-1 transition-colors" style={{ color: C.dark }}>{a.title}</h3>
                                    <p className="text-xs mb-4 font-medium" style={{ color: C.textSecondary }}>{a.desc}</p>
                                    <span className="text-xs font-black uppercase tracking-widest" style={{ color: C.orange }}>{a.cta} →</span>
                                </Link>
                            ))}
                        </div>

                        {/* Document Table */}
                        <div className="rounded-2xl overflow-hidden" style={{ background: C.card, border: `1px solid ${C.border}` }}>
                            <div className="px-6 py-5 flex items-center justify-between" style={{ borderBottom: `1px solid ${C.border}` }}>
                                <div>
                                    <h2 className="text-base font-extrabold" style={{ color: C.dark }}>Recent Documents</h2>
                                    <p className="text-xs font-medium mt-0.5" style={{ color: C.textMuted }}>{DOCUMENTS.length} total documents</p>
                                </div>
                                <div className="flex items-center gap-1 p-1 rounded-xl" style={{ background: C.bg }}>
                                    {(['all', 'analyzed', 'processing', 'pending'] as const).map(tab => (
                                        <button
                                            key={tab}
                                            onClick={() => setActiveTab(tab)}
                                            className="px-3 py-1.5 rounded-lg text-xs font-black capitalize transition-all"
                                            style={activeTab === tab
                                                ? { background: C.orange, color: 'white' }
                                                : { color: C.textSecondary }
                                            }
                                        >
                                            {tab}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <table className="w-full">
                                <thead>
                                    <tr style={{ borderBottom: `1px solid ${C.border}` }}>
                                        {['Document', 'Court', 'Uploaded', 'Pages', 'Status', 'Actions'].map(h => (
                                            <th key={h} className={`px-6 py-3 text-left text-xs font-black uppercase tracking-widest ${h === 'Actions' ? 'text-right' : ''}`} style={{ color: C.textMuted }}>
                                                {h}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {filtered.map(doc => {
                                        const sc = statusConfig[doc.status];
                                        return (
                                            <tr key={doc.id} className="group" style={{ borderBottom: `1px solid ${C.border}` }}>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'rgba(251,83,35,0.08)' }}>
                                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.orange} strokeWidth="1.8">
                                                                <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                                                                <polyline points="14 2 14 8 20 8" />
                                                            </svg>
                                                        </div>
                                                        <span className="text-sm font-semibold truncate max-w-[200px]" style={{ color: C.dark }}>{doc.name}</span>
                                                    </div>
                                                </td>
                                                <td className="px-4 py-4"><span className="text-xs font-semibold" style={{ color: '#3b82f6' }}>{doc.court}</span></td>
                                                <td className="px-4 py-4"><span className="text-xs" style={{ color: C.textSecondary }}>{doc.uploadDate}</span></td>
                                                <td className="px-4 py-4"><span className="text-xs" style={{ color: C.textMuted }}>{doc.pages}p</span></td>
                                                <td className="px-4 py-4">
                                                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full" style={{ background: sc.bg }}>
                                                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: sc.dot }} />
                                                        <span className="text-xs font-bold" style={{ color: sc.text }}>{sc.label}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all">
                                                        {doc.status === 'Analyzed' && (
                                                            <button
                                                                onClick={() => navigate(`/lexai/chat/${doc.id}`)}
                                                                className="px-3 py-1.5 text-xs font-black rounded-lg transition-all uppercase tracking-wider"
                                                                style={{ background: C.orangeLight, color: C.orange }}
                                                            >
                                                                Analyze →
                                                            </button>
                                                        )}
                                                        <button className="px-3 py-1.5 text-xs font-black rounded-lg transition-all uppercase tracking-wider" style={{ background: C.bg, color: C.textSecondary }}>
                                                            View
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Activity Feed */}
                    <aside className="w-64 shrink-0">
                        <div className="sticky top-8 space-y-4">
                            <div className="rounded-2xl overflow-hidden" style={{ background: C.card, border: `1px solid ${C.border}` }}>
                                <div className="px-5 py-4" style={{ borderBottom: `1px solid ${C.border}` }}>
                                    <h3 className="text-sm font-extrabold" style={{ color: C.dark }}>AI Activity</h3>
                                    <div className="flex items-center gap-2 mt-1">
                                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                        <span className="text-xs font-bold text-emerald-600 tracking-wider">System Active</span>
                                    </div>
                                </div>
                                <div className="p-3 space-y-1">
                                    {ACTIVITY.map((item, i) => (
                                        <div key={i} className="flex items-start gap-3 p-3 rounded-xl cursor-pointer transition-all group" style={{ hover: undefined }}>
                                            <span className="text-base shrink-0 mt-0.5">{item.icon}</span>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-xs font-bold" style={{ color: C.dark }}>{item.title}</p>
                                                <p className="text-xs leading-snug mt-0.5" style={{ color: C.textSecondary }}>{item.desc}</p>
                                                <p className="text-xs mt-1" style={{ color: C.textMuted }}>{item.time}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Pro Plan */}
                            <div className="rounded-2xl p-5" style={{ background: C.orangeLight, border: `1px solid ${C.orangeBorder}` }}>
                                <div className="flex items-center gap-2 mb-2">
                                    <span>⚡</span>
                                    <span className="text-xs font-black uppercase tracking-widest" style={{ color: C.orange }}>Pro Plan</span>
                                </div>
                                <p className="text-sm font-extrabold mb-1" style={{ color: C.dark }}>Unlimited Legal Research</p>
                                <p className="text-xs leading-relaxed mb-4" style={{ color: C.textSecondary }}>
                                    Unlimited docs, precedent matching & AI drafting for ₹2,000/month
                                </p>
                                <button
                                    className="w-full py-2.5 rounded-xl text-white text-xs font-black shadow-lg transition-all"
                                    style={{ background: C.orange, boxShadow: `0 4px 14px rgba(251,83,35,0.3)` }}
                                >
                                    Upgrade Now
                                </button>
                            </div>
                        </div>
                    </aside>
                </div>
            </main>
        </div>
    );
};
