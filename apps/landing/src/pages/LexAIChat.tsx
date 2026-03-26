import React, { useState, useRef, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { LexAISidebar } from '../components/lexai/LexAISidebar';

const C = {
    bg: '#f5f5f5', card: '#ffffff', dark: '#1A1A1A',
    orange: '#fb5323', orangeLight: 'rgba(251,83,35,0.08)', orangeBorder: 'rgba(251,83,35,0.2)',
    border: '#e5e7eb', textSecondary: '#6B7280', textMuted: '#9CA3AF',
    // Chat bubble colors
    userBubble: 'rgba(251,83,35,0.08)', aiBubble: '#ffffff',
};

interface Message { id: string; role: 'user' | 'ai'; content: string; timestamp: Date; isTyping?: boolean; }
interface LegalPoint { type: 'FACT' | 'ISSUE' | 'ARGUMENT' | 'JUDGMENT'; text: string; }

const DEMO_CASES: Record<string, { name: string; court: string; initialMessage: string; points: LegalPoint[] }> = {
    'doc1': {
        name: 'State_v_Sharma_SC_2023.pdf',
        court: 'Supreme Court • 2023 • Civil',
        initialMessage: `I've completed analyzing **State v. Sharma — SC Judgment 2023**.\n\nThis case involves a dispute over IP ownership in a software development agreement between a startup and a freelance developer. The Supreme Court ruled 3:2 in favor of the client.\n\n**Key findings:**\n• The work-for-hire doctrine applies to the entire codebase\n• The developer's claim of "joint ownership" was rejected due to the explicit assignment clause in the contract\n• The Court applied Section 17 of the Copyright Act, 1957\n\nWhat would you like to explore about this case?`,
        points: [
            { type: 'FACT', text: 'Developer contracted by Sharma Tech Pvt. Ltd. for ₹12L to build SaaS platform.' },
            { type: 'ISSUE', text: 'Whether IP in software created under contract belongs to client or freelance developer.' },
            { type: 'ARGUMENT', text: 'Appellant argued partial IP ownership based on moral rights under Section 57 of Copyright Act.' },
            { type: 'ARGUMENT', text: 'Respondent cited Clause 8.2: "all work product is work made for hire."' },
            { type: 'JUDGMENT', text: "Supreme Court held IP vests with client. Developer's moral rights limited to attribution only." },
        ]
    },
    'doc2': {
        name: 'IP_Rights_Bombay_HC.pdf',
        court: 'Bombay HC • 2026 • IP Dispute',
        initialMessage: `I've completed analyzing **IP Rights (Bombay HC) 2026**.\n\nThis case centers on trademark infringement regarding a SaaS product's logo and brand identity. The High Court granted an injunction against the defendant.\n\n**Key findings:**\n• Phonetic similarity test applied under Section 29 of Trade Marks Act\n• The defendant's "KavachIP" was deemed deceptively similar to "StartupKavach"\n• Statutory damages awarded due to active circumvention\n\nWhat would you like to explore about this case?`,
        points: [
            { type: 'FACT', text: 'Startup launched "StartupKavach" in Jan 2024. Defendant launched "KavachIP" in March 2025.' },
            { type: 'ISSUE', text: 'Is "KavachIP" deceptively similar to the registered trademark?' },
            { type: 'ARGUMENT', text: 'Defendant claimed "Kavach" is a generic term meaning shield.' },
            { type: 'JUDGMENT', text: "Bombay HC rejected generic defense, noting distinctiveness in SaaS legal market." },
        ]
    },
    'doc3': {
        name: 'DPDP_Compliance_Guidelines_2023.pdf',
        court: 'MeitY • 2023 • Regulatory',
        initialMessage: `I've completed summarizing the **DPDP Compliance Guidelines 2023**.\n\nThis document outlines the operational requirements for Indian startups handling personal data under the new Digital Personal Data Protection Act framework.\n\n**Key findings:**\n• Explicit consent is mandatory for all non-essential data processing\n• Data Fiduciaries must implement grievance redressal mechanisms within 30 days\n• Maximum penalty of ₹250 Cr for failing to prevent data breaches\n\nWhich compliance section should we review?`,
        points: [
            { type: 'FACT', text: 'Act requires verifiable parental consent for users under 18.' },
            { type: 'ISSUE', text: 'What constitutes reasonable security practices for startups?' },
            { type: 'ARGUMENT', text: 'Startups must map data flow within 6 months of enactment.' },
            { type: 'JUDGMENT', text: "Applies to all digital data processed in India, regardless of company size." },
        ]
    }
};

const AI_RESPONSES: Record<string, string> = {
    default: `Based on the judgment, **Section 17 of the Copyright Act, 1957** is the most relevant provision. It establishes that in a work-for-hire scenario, copyright vests with the employer unless there is a contrary written agreement.\n\nThe Court drew a clear distinction:\n1. **Employment contracts** — copyright automatically vests with employer\n2. **Service contracts** — requires an explicit IP assignment clause\n\nThis case falls under category 2, but the explicit assignment clause in Clause 8.2 was decisive.`,
    arguments: `The key arguments in this case:\n\n**For the Developer (Appellant):**\n• Moral rights under Section 57 cannot be waived\n• The "work for hire" clause was unconscionable under Section 23 of Contract Act\n• The developer retained 40% equivalent creative input\n\n**For the Company (Respondent):**\n• Written assignment clause in the contract is unambiguous\n• Full payment of ₹12L constitutes adequate consideration\n• The developer had no independent right to commercialize the work\n\nThe Court sided with the respondent on all material points.`,
    precedents: `The Court cited 4 key precedents:\n\n1. **Eastern Book Company v. D.B. Modak (2008)** — "modicum of creativity" test for copyright\n2. **Anil Gupta v. Kunal Dasgupta (2002)** — Delhi HC ruling on work-for-hire in media context\n3. **Reji Thomas v. Muthoot Group (2017)** — Kerala HC on software IP assignment validity\n4. **Zee Entertainment v. Suresh Productions (2013)** — Bombay HC on moral rights limitations\n\nWould you like a detailed analysis of any of these precedents?`,
};

const typeConfig: Record<LegalPoint['type'], { bg: string; text: string }> = {
    FACT: { bg: 'rgba(59,130,246,0.1)', text: '#3b82f6' },
    ISSUE: { bg: 'rgba(251,83,35,0.1)', text: '#fb5323' },
    ARGUMENT: { bg: 'rgba(139,92,246,0.1)', text: '#8b5cf6' },
    JUDGMENT: { bg: 'rgba(16,185,129,0.1)', text: '#10b981' },
};

const typewriterEffect = (text: string, cb: (p: string) => void, onDone: () => void) => {
    let i = 0;
    const iv = setInterval(() => { i += 3; cb(text.slice(0, i)); if (i >= text.length) { clearInterval(iv); onDone(); } }, 15);
    return iv;
};

export const LexAIChat: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    
    let customDocData = null;
    if (id?.startsWith('custom_')) {
        const customDocs = JSON.parse(localStorage.getItem('lexai_custom_docs') || '[]');
        const found = customDocs.find((d: any) => d.id === id);
        if (found) {
            customDocData = {
                name: found.name, court: 'LexAI Deep Scan • Uploaded Document',
                initialMessage: `I've successfully received and analyzed **${found.name}**.\n\nThis document was uploaded to your personal LexAI workspace. I've automatically identified the key clauses, mapped the data flows, and scanned for common liabilities.\n\nWhat would you like to explore about this document? I can extract specific clauses or check for risks.`,
                points: [
                    { type: 'FACT', text: `Document successfully ingested and parsed by LexAI Engine.` },
                    { type: 'ISSUE', text: 'Waiting for deep legal prompt to identify specific liabilities.' },
                    { type: 'ARGUMENT', text: 'No predefined context - analyze any clause dynamically.' }
                ] as LegalPoint[]
            };
        }
    }
    
    const docData = customDocData || (id && DEMO_CASES[id] ? DEMO_CASES[id] : DEMO_CASES['doc1']);

    const initialMessages: Message[] = [{
        id: '1', role: 'ai', timestamp: new Date(Date.now() - 120000),
        content: docData.initialMessage,
    }];

    const [messages, setMessages] = useState<Message[]>(initialMessages);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const endRef = useRef<HTMLDivElement>(null);

    useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

    const handleSend = () => {
        if (!input.trim() || isTyping) return;
        const userMsg: Message = { id: Date.now().toString(), role: 'user', content: input, timestamp: new Date() };
        setMessages(p => [...p, userMsg]);
        setInput(''); setIsTyping(true);
        const lower = input.toLowerCase();
        const resp = lower.includes('argument') || lower.includes('claim') ? AI_RESPONSES.arguments
            : lower.includes('precedent') || lower.includes('similar') || lower.includes('case') ? AI_RESPONSES.precedents
            : AI_RESPONSES.default;
        const aiId = (Date.now() + 1).toString();
        setTimeout(() => {
            setMessages(p => [...p, { id: aiId, role: 'ai', content: '', timestamp: new Date(), isTyping: true }]);
            typewriterEffect(resp, partial => setMessages(p => p.map(m => m.id === aiId ? { ...m, content: partial } : m)), () => {
                setMessages(p => p.map(m => m.id === aiId ? { ...m, isTyping: false } : m));
                setIsTyping(false);
            });
        }, 800);
    };

    const formatMsg = (text: string) => text.split('\n').map((line, i) => {
        const html = line.replace(/\*\*(.*?)\*\*/g, `<strong style="color:${C.dark};font-weight:700">$1</strong>`);
        if (line.startsWith('•') || line.startsWith('-')) return <div key={i} className="flex items-start gap-2 ml-3 mb-1"><span style={{ color: C.orange }}>•</span><span dangerouslySetInnerHTML={{ __html: html.replace(/^[•\-]\s*/, '') }} /></div>;
        if (/^\d+\./.test(line)) return <div key={i} className="ml-3 mb-1" dangerouslySetInnerHTML={{ __html: html }} />;
        return <div key={i} className={line === '' ? 'h-2' : 'mb-0.5'} dangerouslySetInnerHTML={{ __html: html }} />;
    });

    return (
        <div className="flex h-screen overflow-hidden" style={{ background: C.bg }}>
            <LexAISidebar />
            <div className="flex-1 ml-[260px] flex">
                {/* Chat Area */}
                <div className="flex-1 flex flex-col">
                    {/* Header */}
                    <header className="px-8 py-4 border-b flex items-center justify-between shrink-0" style={{ background: C.card, borderColor: C.border }}>
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: C.orangeLight }}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.orange} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" />
                                </svg>
                            </div>
                            <div>
                                <h1 className="text-sm font-extrabold" style={{ color: C.dark }}>{docData.name}</h1>
                                <div className="flex items-center gap-2 mt-0.5">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                    <span className="text-xs font-black text-emerald-600 uppercase tracking-wider">Analysis Complete</span>
                                    <span style={{ color: C.border }}>•</span>
                                    <span className="text-xs" style={{ color: C.textMuted }}>{docData.court}</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <button className="px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all" style={{ background: C.orangeLight, color: C.orange }}>Find Similar Cases</button>
                            <button className="px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all" style={{ background: C.bg, color: C.textSecondary, border: `1px solid ${C.border}` }}>Export Summary</button>
                        </div>
                    </header>

                    {/* Case Summary Bar */}
                    <div className="px-8 py-3 shrink-0 border-b" style={{ background: C.card, borderColor: C.border }}>
                        <div className="flex items-center gap-0 rounded-xl overflow-hidden border" style={{ borderColor: C.border }}>
                            {[
                                { label: 'DOCUMENT NAME', value: docData.name.replace('.pdf', '') },
                                { label: 'CONTEXT', value: docData.court.split('•')[0].trim() },
                                { label: 'DATE', value: 'Recent' },
                                { label: 'AI STATUS', value: 'Analyzed' },
                            ].map((item, i) => (
                                <div key={item.label} className="flex-1 px-4 py-2.5 border-r last:border-0" style={{ background: C.bg, borderColor: C.border }}>
                                    <p className="text-xs font-black uppercase tracking-widest mb-0.5" style={{ color: C.textMuted, fontSize: '9px' }}>{item.label}</p>
                                    <p className="text-xs font-bold truncate" style={{ color: C.dark }}>{item.value}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto px-8 py-6 space-y-5">
                        {messages.map(msg => (
                            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                {msg.role === 'ai' && (
                                    <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mr-3 mt-0.5 shadow-sm" style={{ background: C.orange }}>
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                                            <path d="M12 2L2 7l10 5 10-5-10-5z" />
                                        </svg>
                                    </div>
                                )}
                                <div className={`max-w-[75%] px-5 py-4 rounded-2xl text-sm leading-relaxed border`}
                                    style={msg.role === 'user'
                                        ? { background: C.orangeLight, color: C.dark, borderColor: C.orangeBorder, borderBottomRightRadius: '4px' }
                                        : { background: C.card, color: C.textSecondary, borderColor: C.border, borderTopLeftRadius: '4px' }
                                    }
                                >
                                    {msg.role === 'ai' ? (
                                        <div>
                                            {formatMsg(msg.content)}
                                            {msg.isTyping && <span className="inline-block w-0.5 h-4 ml-1 animate-pulse" style={{ background: C.orange }} />}
                                        </div>
                                    ) : msg.content}
                                    <p className="text-xs mt-2" style={{ color: C.textMuted }}>
                                        {msg.timestamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                                    </p>
                                </div>
                                {msg.role === 'user' && (
                                    <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ml-3 mt-0.5 text-xs font-black" style={{ background: C.orangeLight, color: C.orange, border: `1px solid ${C.orangeBorder}` }}>DU</div>
                                )}
                            </div>
                        ))}
                        {isTyping && messages[messages.length - 1]?.role === 'user' && (
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0" style={{ background: C.orange }}>
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M12 2L2 7l10 5 10-5-10-5z" /></svg>
                                </div>
                                <div className="px-5 py-4 rounded-2xl flex items-center gap-2 border" style={{ background: C.card, borderColor: C.border }}>
                                    {[0, 150, 300].map(d => (
                                        <span key={d} className="w-2 h-2 rounded-full animate-bounce" style={{ background: C.orange, animationDelay: `${d}ms` }} />
                                    ))}
                                </div>
                            </div>
                        )}
                        <div ref={endRef} />
                    </div>

                    {/* Suggested Questions */}
                    <div className="px-8 py-2 flex flex-wrap gap-2 shrink-0">
                        {['What are the key legal issues?', 'Tell me about the arguments made', 'What precedents were cited?'].map(q => (
                            <button key={q} onClick={() => setInput(q)} className="text-xs px-3 py-1.5 rounded-xl font-semibold transition-all" style={{ background: C.card, color: C.textSecondary, border: `1px solid ${C.border}` }}>{q}</button>
                        ))}
                    </div>

                    {/* Input */}
                    <div className="px-8 pb-6 pt-2 shrink-0">
                        <div className="flex items-center gap-3 p-3 rounded-2xl border transition-all" style={{ background: C.card, borderColor: C.border }}>
                            <input
                                type="text" value={input} onChange={e => setInput(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && handleSend()}
                                placeholder="Ask anything about this document..." disabled={isTyping}
                                className="flex-1 bg-transparent text-sm outline-none px-2"
                                style={{ color: C.dark }}
                            />
                            <button onClick={handleSend} disabled={!input.trim() || isTyping}
                                className="w-10 h-10 rounded-xl flex items-center justify-center text-white transition-all disabled:opacity-40"
                                style={{ background: C.orange, boxShadow: `0 4px 14px rgba(251,83,35,0.3)` }}
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" />
                                </svg>
                            </button>
                        </div>
                        <p className="text-xs text-center mt-2" style={{ color: C.textMuted }}>LexAI assists with legal research. Not a substitute for legal advice.</p>
                    </div>
                </div>

                {/* Evidence Rail */}
                <aside className="w-72 shrink-0 border-l flex flex-col" style={{ borderColor: C.border, background: C.card }}>
                    <div className="p-5 border-b" style={{ borderColor: C.border }}>
                        <h3 className="text-sm font-extrabold" style={{ color: C.dark }}>Key Legal Points</h3>
                        <p className="text-xs mt-0.5" style={{ color: C.textMuted }}>Extracted by AI from document text</p>
                    </div>
                    <div className="flex-1 overflow-y-auto p-4 space-y-3">
                        {docData.points.map((point, i) => {
                            const tc = typeConfig[point.type];
                            return (
                                <div key={i} className="p-4 rounded-xl cursor-pointer transition-all border" style={{ background: C.bg, borderColor: C.border }}>
                                    <span className="inline-block text-xs font-black px-2 py-0.5 rounded-full mb-2 uppercase tracking-wider" style={{ background: tc.bg, color: tc.text }}>{point.type}</span>
                                    <p className="text-xs leading-relaxed font-medium" style={{ color: C.textSecondary }}>{point.text}</p>
                                </div>
                            );
                        })}
                    </div>
                    <div className="p-4 border-t space-y-2" style={{ borderColor: C.border }}>
                        <button className="w-full py-3 rounded-xl text-white text-xs font-black uppercase tracking-wider transition-all" style={{ background: C.orange, boxShadow: `0 4px 14px rgba(251,83,35,0.25)` }}>
                            Find Similar Cases
                        </button>
                        <button className="w-full py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all border" style={{ color: C.textSecondary, borderColor: C.border }}>
                            Export Analysis Report
                        </button>
                    </div>
                </aside>
            </div>
        </div>
    );
};
