import React from 'react';
import { copy } from '../../config/copy';

export const HowItWorks: React.FC = () => {
    return (
        <section className="section-container bg-transparent py-24">
            <div className="max-w-7xl mx-auto text-center mb-12 md:mb-20 px-4">
                <h3 className="text-[10px] md:text-sm font-bold text-gray-400 uppercase tracking-[2px] md:tracking-[4px] mb-4 md:mb-6">3-step</h3>
                <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight leading-tight">
                    {copy.howItWorks.title}
                </h2>
            </div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 relative px-4">
                {/* Visual connectors for Desktop */}
                <div className="hidden md:block absolute top-[28%] left-[25%] w-[15%] h-[2px] bg-brand-orange/20"></div>
                <div className="hidden md:block absolute top-[28%] left-[60%] w-[15%] h-[2px] bg-brand-orange/20"></div>

                {copy.howItWorks.steps.map((step, idx) => (
                    <div key={idx} className="text-center group flex flex-col items-center">
                        {/* Interactive Circle Icon */}
                        <div className="w-28 h-28 md:w-36 md:h-36 border-4 border-brand-orange/40 rounded-full flex items-center justify-center p-4 bg-[#1c1c1c] shadow-2xl shadow-black/50 shadow-brand-orange/5 mb-6 md:mb-8 relative group-hover:border-brand-orange transition-all duration-500">
                            {/* Number Badge */}
                            <div className="absolute top-0 right-0 w-8 h-8 md:w-10 md:h-10 bg-brand-orange rounded-full flex items-center justify-center text-white font-bold border-4 border-white text-sm md:text-base">
                                {idx + 1}
                            </div>

                            <span className="text-3xl md:text-5xl">
                                {idx === 0 && "📄"}
                                {idx === 1 && "🔍"}
                                {idx === 2 && "⚡"}
                            </span>
                        </div>

                        <h4 className="text-xl font-extrabold text-white mb-3 tracking-tight">
                            {step.title}
                        </h4>

                        <p className="text-sm text-gray-400 font-bold leading-relaxed max-w-[240px]">
                            {step.description}
                        </p>
                    </div>
                ))}
            </div>

            {/* Fineprint */}
            <div className="text-center mt-20 px-4">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest max-w-[500px] mx-auto leading-relaxed">
                    {copy.howItWorks.fineprint}
                </p>
            </div>
        </section>
    );
};
