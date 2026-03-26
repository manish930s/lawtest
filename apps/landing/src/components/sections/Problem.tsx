import React, { useState } from 'react';
import { copy } from '../../config/copy';

export const Problem: React.FC = () => {
    const [isFixing, setIsFixing] = useState(false);
    const [isResolved, setIsResolved] = useState(false);
    const [progress, setProgress] = useState(0);

    const handleResolve = () => {
        if (isResolved) return;
        setIsFixing(true);
        let p = 0;
        const interval = setInterval(() => {
            p += 5;
            setProgress(p);
            if (p >= 100) {
                clearInterval(interval);
                setIsFixing(false);
                setIsResolved(true);
            }
        }, 50);
    };

    return (
        <section className="section-container bg-transparent py-24">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                <div className="space-y-8 md:space-y-12 px-4">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 md:mb-6 tracking-tight leading-tight">
                            The Hidden Legal Risk for Indian Startups
                        </h2>
                        <p className="text-lg md:text-xl text-gray-400 font-bold leading-relaxed max-w-lg">
                            As a founder, you need speed and execution, even long-term legal protection. Ignorance isn't just bliss; it's a liability.
                        </p>
                    </div>

                    <div className="space-y-6">
                        {copy.problem.risks.map((risk, idx) => (
                            <div key={idx} className="flex gap-6 items-center bg-[#1c1c1c] border border-white/10 p-6 rounded-3xl shadow-sm hover:shadow-md transition-all group">
                                <div className="bg-[#222] p-4 rounded-2xl flex shrink-0 group-hover:scale-110 transition-transform">
                                    <span className="text-2xl">{idx === 0 ? "⚠️" : idx === 1 ? "💸" : "🛡️"}</span>
                                </div>
                                <div>
                                    <h4 className="text-lg font-extrabold text-white mb-1 tracking-tight">{risk.title}</h4>
                                    <p className="text-sm text-gray-400 font-medium leading-relaxed">
                                        {risk.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-[#0b0e14] rounded-[40px] p-6 md:p-12 shadow-[0_40px_100px_rgba(0,0,0,0.4)] relative border border-white/5 mx-4 lg:mx-0 overflow-hidden">
                    {/* Progress Overlay */}
                    {isFixing && (
                        <div className="absolute inset-0 z-20 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center p-12 text-center">
                            <div className="w-full bg-[#1c1c1c]/10 h-1.5 rounded-full mb-4 overflow-hidden">
                                <div
                                    className="h-full bg-green-500 transition-all duration-100 ease-out"
                                    style={{ width: `${progress}%` }}
                                ></div>
                            </div>
                            <span className="text-green-500 font-mono text-sm font-black tracking-widest uppercase animate-pulse">
                                Re-drafting Clauses... {progress}%
                            </span>
                        </div>
                    )}

                    {/* Fake mac buttons */}
                    <div className="flex gap-2.5 mb-10">
                        <div className="w-3.5 h-3.5 rounded-full bg-[#ff5f56]"></div>
                        <div className="w-3.5 h-3.5 rounded-full bg-[#ffbd2e]"></div>
                        <div className="w-3.5 h-3.5 rounded-full bg-[#27c93f]"></div>
                    </div>

                    <div className="space-y-6 md:space-y-8">
                        <pre className="font-mono text-[10px] sm:text-xs md:text-sm leading-[1.8] text-gray-300 whitespace-pre-wrap break-words">
                            <span className={isResolved ? "text-green-500 font-bold block mb-2" : "text-red-500 font-bold block mb-2"}>
                                {isResolved ? "✔ SUCCESS: LEGAL AUDIT PASSED" : "!! PREVIEW: RISKY / LEGAL ERROR"}
                            </span>
                            <span className="text-gray-400 block">/ Scanning vendor service agreement...</span>

                            <div className="mt-4 space-y-2">
                                <span className={`${isResolved ? "text-green-500/60" : "text-red-800"} block font-bold transition-colors duration-1000`}>
                                    {isResolved ? "✔ Clause 14.2: Liability capped at 2x fee." : "* High Risk: Clause 14.2 (Liability Cap) is unequal."}
                                </span>
                                <span className={`${isResolved ? "text-green-500/60" : "text-red-800"} block font-bold transition-colors duration-1000`}>
                                    {isResolved ? "✔ Clause 9.1: IP transfer terms updated." : "* High Risk: Clause 9.1 (IP Ownership) is ambiguous."}
                                </span>
                            </div>

                            <span className="text-gray-400 block mt-4">
                                {isResolved ? "> Fixes Applied Successfully." : "- Preparing Legal Fix ..."}
                            </span>

                            {!isResolved && (
                                <div className="mt-6 md:mt-8 border border-green-500/30 bg-green-500/5 p-3 md:p-4 rounded-xl">
                                    <span className="text-[10px] font-black text-green-500 block mb-2 uppercase tracking-widest">Ready to Resolve</span>
                                    <span className="text-gray-200 block leading-relaxed">
                                        "Replace Section 14.2 with Indian-standard indemnity <br className="hidden md:block" />
                                        limits (2x Annual Fee) instead of UNCAPPED?"
                                    </span>
                                </div>
                            )}

                            {isResolved && (
                                <div className="mt-6 md:mt-8 border border-green-500/30 bg-green-500/20 p-6 rounded-xl text-center">
                                    <span className="text-2xl mb-2 block animate-bounce">🎉</span>
                                    <span className="text-xs font-black text-green-500 block uppercase tracking-widest">All Risks Mitigated</span>
                                </div>
                            )}
                        </pre>

                        <div className="pt-6">
                            <button
                                onClick={handleResolve}
                                disabled={isFixing || isResolved}
                                className={`w-full font-black py-4 rounded-2xl shadow-2xl shadow-black/50 transition-all active:scale-[0.98] ${isResolved
                                        ? "bg-green-500 text-white cursor-default"
                                        : "bg-[#fb5323] hover:bg-orange-600 text-white shadow-orange-900/40"
                                    }`}
                            >
                                {isFixing ? "Fixing..." : isResolved ? "Resolved ✓" : "Resolve the FIX"}
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};
