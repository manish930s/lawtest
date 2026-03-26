import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { LexAISidebar } from '../components/lexai/LexAISidebar';

const C = {
    bg: '#f5f5f5', card: '#ffffff', dark: '#1A1A1A',
    orange: '#fb5323', orangeLight: 'rgba(251,83,35,0.08)', orangeBorder: 'rgba(251,83,35,0.2)',
    border: '#e5e7eb', textSecondary: '#6B7280', textMuted: '#9CA3AF',
};

interface UploadedDoc {
    id: string; name: string; size: string;
    status: 'processing' | 'analyzed' | 'pending'; date: string; court?: string;
}

export const LexAIUpload: React.FC = () => {
    const navigate = useNavigate();
    const [isDragging, setIsDragging] = useState(false);
    const [uploadedDocs, setUploadedDocs] = useState<UploadedDoc[]>([
        { id: '1', name: 'State_v_Sharma_SC_2023.pdf', size: '2.4 MB', status: 'analyzed', date: 'Mar 20, 2026', court: 'Supreme Court' },
        { id: '2', name: 'IP_Rights_Bombay_HC.pdf', size: '1.8 MB', status: 'processing', date: 'Mar 21, 2026', court: 'Bombay HC' },
    ]);

    const handleDragOver = useCallback((e: React.DragEvent) => { e.preventDefault(); setIsDragging(true); }, []);
    const handleDragLeave = useCallback(() => setIsDragging(false), []);
    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault(); setIsDragging(false);
        processFiles(Array.from(e.dataTransfer.files));
    }, []);
    const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) processFiles(Array.from(e.target.files));
    }, []);

    const processFiles = (files: File[]) => {
        files.filter(f => f.type === 'application/pdf').forEach(file => {
            const id = 'custom_' + Math.random().toString(36).substr(2, 9);
            const newDoc: UploadedDoc = { id, name: file.name, size: `${(file.size / 1048576).toFixed(1)} MB`, status: 'processing', date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }), court: 'Uploaded Document' };
            setUploadedDocs(p => [newDoc, ...p]);
            
            // Generate a random page count for realism
            const pages = Math.floor(Math.random() * 30) + 1;
            
            setTimeout(() => {
                setUploadedDocs(p => p.map(d => d.id === id ? { ...d, status: 'analyzed' } : d));
                // Persist to localStorage for Dashboard/Chat
                const existing = JSON.parse(localStorage.getItem('lexai_custom_docs') || '[]');
                localStorage.setItem('lexai_custom_docs', JSON.stringify([{
                    id, name: file.name, court: 'Uploaded Document', uploadDate: newDoc.date, status: 'Analyzed', pages
                }, ...existing]));
            }, 3000);
        });
    };

    const statusConfig = {
        analyzed: { label: 'Analyzed', bg: '#dcfce7', text: '#16a34a', dot: '#16a34a' },
        processing: { label: 'Processing...', bg: C.orangeLight, text: C.orange, dot: C.orange },
        pending: { label: 'Pending', bg: '#f3f4f6', text: '#9ca3af', dot: '#d1d5db' },
    };

    return (
        <div className="flex min-h-screen" style={{ background: C.bg }}>
            <LexAISidebar />
            <main className="flex-1 ml-[260px] p-8 max-w-[1100px]">
                <header className="mb-8">
                    <p className="text-xs font-black uppercase tracking-widest mb-1" style={{ color: C.textMuted }}>LexAI Platform</p>
                    <h1 className="text-3xl font-extrabold tracking-tight mb-1" style={{ color: C.dark }}>Upload Legal Documents</h1>
                    <p className="text-sm font-medium" style={{ color: C.textSecondary }}>Upload court judgments and legal documents for AI-powered analysis</p>
                </header>

                {/* Upload Zone */}
                <div
                    onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop}
                    className="relative rounded-2xl p-16 text-center mb-8 transition-all duration-300"
                    style={{
                        border: `2px dashed ${isDragging ? C.orange : C.border}`,
                        background: isDragging ? C.orangeLight : C.card,
                    }}
                >
                    <input type="file" accept=".pdf" multiple onChange={handleFileInput} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" id="file-upload" />
                    <div className="pointer-events-none flex flex-col items-center">
                        <div className="w-20 h-20 rounded-[28px] flex items-center justify-center mb-6 transition-all" style={{ background: isDragging ? C.orangeLight : C.bg }}>
                            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={isDragging ? C.orange : C.textSecondary} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" />
                                <line x1="12" x2="12" y1="18" y2="12" /><line x1="9" x2="15" y1="15" y2="15" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-extrabold mb-2" style={{ color: C.dark }}>
                            {isDragging ? 'Drop to upload' : 'Drag & drop legal documents'}
                        </h3>
                        <p className="text-sm font-medium mb-6" style={{ color: C.textSecondary }}>
                            Support for court judgments, legal briefs, contracts (PDF format)
                        </p>
                        <label htmlFor="file-upload" className="pointer-events-auto px-6 py-3 rounded-[14px] text-white font-black text-sm cursor-pointer transition-all shadow-lg" style={{ background: C.orange, boxShadow: `0 6px 20px rgba(251,83,35,0.25)` }}>
                            Browse Files
                        </label>
                        <p className="text-xs font-bold uppercase tracking-widest mt-4" style={{ color: C.textMuted }}>Max 50MB • PDF only</p>
                    </div>
                </div>

                {/* Steps */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                    {[
                        { step: '01', title: 'Text Extraction', desc: 'AI extracts and cleans text from the PDF including headers, footnotes, and citations', icon: '📄' },
                        { step: '02', title: 'Legal Analysis', desc: 'Identifies facts, legal issues, arguments, and the final judgment automatically', icon: '🔍' },
                        { step: '03', title: 'Vector Embedding', desc: 'Document stored in your knowledge base for precedent matching and future search', icon: '⚡' },
                    ].map(item => (
                        <div key={item.step} className="p-5 rounded-2xl" style={{ background: C.card, border: `1px solid ${C.border}` }}>
                            <div className="flex items-center gap-3 mb-3">
                                <span className="text-xl">{item.icon}</span>
                                <span className="text-xs font-black uppercase tracking-widest" style={{ color: C.orange }}>Step {item.step}</span>
                            </div>
                            <h4 className="text-sm font-extrabold mb-1" style={{ color: C.dark }}>{item.title}</h4>
                            <p className="text-sm leading-relaxed" style={{ color: C.textSecondary }}>{item.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Recent Uploads */}
                {uploadedDocs.length > 0 && (
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-base font-extrabold" style={{ color: C.dark }}>Recent Uploads</h2>
                            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: C.textMuted }}>{uploadedDocs.length} docs</span>
                        </div>
                        <div className="space-y-3">
                            {uploadedDocs.map(doc => {
                                const sc = statusConfig[doc.status];
                                return (
                                    <div key={doc.id} className="flex items-center gap-4 p-4 rounded-2xl group transition-all" style={{ background: C.card, border: `1px solid ${C.border}` }}>
                                        <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: C.orangeLight }}>
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.orange} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" />
                                            </svg>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-bold truncate mb-1" style={{ color: C.dark }}>{doc.name}</p>
                                            <div className="flex items-center gap-3">
                                                <span className="text-xs" style={{ color: C.textMuted }}>{doc.date}</span>
                                                <span style={{ color: C.border }}>•</span>
                                                <span className="text-xs" style={{ color: C.textMuted }}>{doc.size}</span>
                                                {doc.court && <><span style={{ color: C.border }}>•</span><span className="text-xs font-semibold" style={{ color: '#3b82f6' }}>{doc.court}</span></>}
                                            </div>
                                        </div>
                                        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full" style={{ background: sc.bg }}>
                                            <div className={`w-1.5 h-1.5 rounded-full ${doc.status === 'processing' ? 'animate-pulse' : ''}`} style={{ background: sc.dot }} />
                                            <span className="text-xs font-bold" style={{ color: sc.text }}>{sc.label}</span>
                                        </div>
                                        {doc.status === 'analyzed' && (
                                            <button
                                                onClick={() => navigate(`/lexai/chat/${doc.id}`)}
                                                className="opacity-0 group-hover:opacity-100 px-3 py-2 text-xs font-black rounded-xl transition-all uppercase tracking-wider"
                                                style={{ background: C.orangeLight, color: C.orange }}
                                            >
                                                Analyze →
                                            </button>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};
