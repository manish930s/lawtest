import React from 'react';
import { copy } from '../../config/copy';

export const Vision: React.FC = () => {
    return (
        <section className="section-container bg-transparent py-24">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

                <div className="space-y-8 md:space-y-10 px-4">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 md:mb-6 tracking-tight leading-[1.1] max-w-lg">
                        Built to Become the Legal OS for Startups
                    </h2>
                    <p className="text-lg md:text-xl font-bold text-gray-400 leading-relaxed max-w-xl">
                        We're not just solving today's contract problems. We're building the infrastructure that manages your startup's entire legal lifecycle.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12 pt-4">
                        {copy.vision.grid.map((item, idx) => (
                            <div key={idx} className="flex gap-4 items-center group">
                                <span className="text-[#fb5323] text-lg font-black group-hover:scale-125 transition-transform">⚖️</span>
                                <span className="font-extrabold text-white text-lg tracking-tight">{item}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-[#1c1c1c] border border-white/10 rounded-[32px] md:rounded-[48px] p-6 md:p-14 shadow-2xl space-y-8 md:space-y-10 relative overflow-hidden mx-4 lg:mx-0">
                    <div className="flex justify-between items-center">
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-[4px]">Why we are different</span>
                        <div className="flex gap-1.5">
                            <div className="w-2 h-2 rounded-full bg-red-400"></div>
                            <div className="w-2 h-2 rounded-full bg-orange-400"></div>
                        </div>
                    </div>

                    <div className="space-y-10">
                        {copy.vision.statusCard.map((item, idx) => (
                            <div key={idx} className="flex items-center justify-between border-b border-white/5 pb-8 last:border-0">
                                <span className="text-lg font-extrabold text-white flex items-center gap-4">
                                    <div className="w-2 h-2 rounded-full bg-white/20"></div>
                                    {item.label}
                                </span>
                                <span className={`text-[10px] font-black px-4 py-1.5 rounded-lg tracking-widest uppercase border ${item.status === 'LIVE' ? 'text-[#ff5323] border-[#ff5323]/20 bg-[#ff5323]/5' :
                                    item.status === 'VERIFIED' ? 'text-green-500 border-green-500/20 bg-green-500/5' :
                                        'text-red-500 border-red-500/20 bg-red-500/5'
                                    }`}>
                                    {item.status}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};
