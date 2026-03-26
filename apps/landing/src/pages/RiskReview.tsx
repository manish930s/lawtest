import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Sidebar } from '../components/dashboard/Sidebar';
import { routes } from '../config/routes';

interface Risk {
    id: string;
    clause: string;
    originalText: string;
    fixedText: string;
    reason: string;
    impact: 'CRITICAL' | 'MEDIUM';
    isFixed: boolean;
}

export const RiskReview: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [isFixing, setIsFixing] = useState<string | null>(null);
    const [fixingProgress, setFixingProgress] = useState(0);

    const [risks, setRisks] = useState<Risk[]>([
        {
            id: 'r1',
            clause: 'Section 14.2: Liability Cap',
            originalText: 'Liability of the Vendor for any and all claims arising under this agreement shall be UNCAPPED AND UNLIMITED.',
            fixedText: 'The total liability of the Vendor for all claims under this Agreement shall be limited to 2.0x of the Annual Fees paid by the Customer.',
            reason: 'Uncapped liability is a major red flag for investors and creates infinite financial exposure.',
            impact: 'CRITICAL',
            isFixed: false
        },
        {
            id: 'r2',
            clause: 'Section 9.1: IP Ownership',
            originalText: 'Customer hereby assigns some rights to the work product created by Vendor as per the mutually agreed terms.',
            fixedText: 'Vendor hereby irrevocably assigns to Customer all right, title, and interest in and to all Work Product created under this Agreement.',
            reason: 'Ambiguous IP language can lead to ownership disputes and prevents you from truly owning your software.',
            impact: 'CRITICAL',
            isFixed: false
        }
    ]);

    const handleFix = (riskId: string) => {
        setIsFixing(riskId);
        setFixingProgress(0);

        let p = 0;
        const interval = setInterval(() => {
            p += 4;
            setFixingProgress(p);
            if (p >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    setRisks(prev => prev.map(r => r.id === riskId ? { ...r, isFixed: true } : r));
                    setIsFixing(null);
                }, 500);
            }
        }, 30);
    };

    return (
        <div className="flex bg-[#fcfdfe] min-h-screen">
            <Sidebar />

            <main className="flex-1 ml-[280px] h-screen flex flex-col">
                {/* Header */}
                <header className="p-8 border-b border-gray-100 bg-white flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-6">
                        <Link to={routes.dashboard} className="w-10 h-10 rounded-xl border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-all text-gray-500">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
                        </Link>
                        <div>
                            <h1 className="text-2xl font-extrabold text-brand-dark tracking-tight">Review: Vendor_Agreement.pdf</h1>
                            <p className="text-sm font-bold text-gray-400">Scan ID: {id?.slice(0, 8).toUpperCase()} • DPDP Audit v1.2</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="bg-red-50 px-4 py-2 rounded-xl">
                            <span className="text-sm font-black text-red-500 uppercase tracking-widest">2 Critical Risks</span>
                        </div>
                        <button className="bg-brand-dark text-white px-6 py-3 rounded-xl font-black text-sm uppercase tracking-widest hover:bg-gray-800 shadow-xl transition-all active:scale-[0.98]">
                            Export Signed PDF
                        </button>
                    </div>
                </header>

                <div className="flex-1 overflow-hidden flex">
                    {/* Left: Document View */}
                    <div className="flex-1 bg-gray-50/50 overflow-y-auto p-12 overflow-x-hidden relative custom-scrollbar">
                        <div className="bg-white shadow-[0_20px_50px_rgba(0,0,0,0.05)] max-w-[800px] mx-auto min-h-[1000px] p-20 rounded-lg border border-gray-100 font-serif leading-relaxed text-gray-800">
                            <h2 className="text-2xl font-bold mb-10 text-center uppercase tracking-widest">Service Agreement</h2>
                            <p className="mb-6">This Service Agreement ("Agreement") is entered into on this 30th day of January, 2026...</p>

                            {/* Annotated Clause 9.1 */}
                            <div className={`p-6 rounded-xl transition-all duration-700 ${risks[1].isFixed ? 'bg-green-50/50 border-l-4 border-green-500' : 'bg-red-50/30 border-l-4 border-red-400'}`}>
                                <span className={`text-[10px] font-black uppercase tracking-widest block mb-4 ${risks[1].isFixed ? 'text-green-600' : 'text-red-500'}`}>
                                    {risks[1].isFixed ? '✓ FIXED: IP OWNERSHIP TERMS' : '⚠️ FLAG: SECTION 9.1'}
                                </span>
                                <p className={`text-lg italic font-medium leading-relaxed ${risks[1].isFixed ? 'text-gray-900' : 'text-red-900/70 select-none'}`}>
                                    "{risks[1].isFixed ? risks[1].fixedText : risks[1].originalText}"
                                </p>
                            </div>

                            <p className="my-8">14. TERM AND TERMINATION. This agreement shall remain in effect for a period of twelve (12) months from the effective date...</p>

                            {/* Annotated Clause 14.2 */}
                            <div className={`p-6 rounded-xl transition-all duration-700 ${risks[0].isFixed ? 'bg-green-50/50 border-l-4 border-green-500' : 'bg-red-50/30 border-l-4 border-red-400'}`}>
                                <span className={`text-[10px] font-black uppercase tracking-widest block mb-4 ${risks[0].isFixed ? 'text-green-600' : 'text-red-500'}`}>
                                    {risks[0].isFixed ? '✓ FIXED: LIABILITY LIMITATION' : '⚠️ FLAG: SECTION 14.2'}
                                </span>
                                <p className={`text-lg italic font-medium leading-relaxed ${risks[0].isFixed ? 'text-gray-900' : 'text-red-900/70 select-none'}`}>
                                    "{risks[0].isFixed ? risks[0].fixedText : risks[0].originalText}"
                                </p>
                            </div>

                            <p className="mt-8">15. GOVERNING LAW. This agreement shall be governed by and construed in accordance with the laws of India...</p>
                        </div>
                    </div>

                    {/* Right: Risk Action List */}
                    <aside className="w-[450px] bg-white border-l border-gray-100 overflow-y-auto p-8 custom-scrollbar">
                        <h3 className="text-xl font-extrabold text-brand-dark mb-8 tracking-tight">Active Remedies</h3>

                        <div className="space-y-6">
                            {risks.map((risk) => (
                                <div key={risk.id} className={`p-6 rounded-[28px] border transition-all ${risk.isFixed ? 'bg-green-50 border-green-100' : 'bg-white border-gray-100 shadow-sm'}`}>
                                    <div className="flex justify-between items-start mb-4">
                                        <span className={`text-[10px] font-black px-3 py-1.5 rounded-lg border tracking-widest ${risk.isFixed ? 'bg-green-100 text-green-700' : 'bg-red-50 text-red-600'}`}>
                                            {risk.isFixed ? 'FIXED' : risk.impact}
                                        </span>
                                    </div>

                                    <h4 className="text-lg font-extrabold text-brand-dark mb-2 tracking-tight">{risk.clause}</h4>
                                    <p className="text-sm text-gray-500 font-bold mb-6 italic leading-relaxed">
                                        {risk.reason}
                                    </p>

                                    {risk.isFixed ? (
                                        <div className="flex items-center gap-2 text-green-600 font-black text-xs uppercase tracking-widest">
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                            Remedy Applied
                                        </div>
                                    ) : (
                                        <button
                                            onClick={() => handleFix(risk.id)}
                                            disabled={isFixing !== null}
                                            className="w-full bg-[#fb5323] hover:bg-orange-600 text-white py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-orange-100 transition-all active:scale-[0.98] relative overflow-hidden"
                                        >
                                            {isFixing === risk.id ? (
                                                <div className="absolute inset-0 bg-orange-700 flex items-center justify-center">
                                                    <div className="h-full bg-white/20 absolute left-0 top-0 transition-all duration-300" style={{ width: `${fixingProgress}%` }} />
                                                    <span className="relative z-10 animate-pulse">Redrafting... {fixingProgress}%</span>
                                                </div>
                                            ) : (
                                                "Apply Legal Fix"
                                            )}
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>

                        {risks.every(r => r.isFixed) && (
                            <div className="mt-12 p-8 bg-brand-dark text-white rounded-[40px] text-center animate-in zoom-in duration-500">
                                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <span className="text-3xl">🎉</span>
                                </div>
                                <h4 className="text-xl font-extrabold mb-2 tracking-tight">Audit Ready!</h4>
                                <p className="text-sm text-gray-400 font-medium mb-8">All critical risks have been remediated according to Indian Law.</p>
                                <button className="w-full bg-white text-brand-dark py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-gray-100 transition-all">
                                    Finalize Document
                                </button>
                            </div>
                        )}
                    </aside>
                </div>
            </main>
        </div>
    );
};
