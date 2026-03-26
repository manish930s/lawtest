import React from 'react';
import { copy } from '../../config/copy';

export const Solution: React.FC = () => {
    return (
        <section className="section-container bg-transparent py-20">
            <div className="max-w-7xl mx-auto text-center mb-12 md:mb-16 px-4">
                <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight leading-tight">
                    {copy.solution.title}
                </h2>
                <p className="text-base md:text-lg text-gray-400 font-medium max-w-2xl mx-auto leading-relaxed">
                    {copy.solution.subtitle}
                </p>
            </div>

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
                {copy.solution.features.map((feature, idx) => (
                    <div key={idx} className="bg-[#1c1c1c] border border-white/10 rounded-[32px] p-6 md:p-10 hover:shadow-2xl shadow-black/50 hover:border-[#fb5323]/50 transition-all duration-300 group flex flex-col items-start text-left h-full mx-4 sm:mx-0">
                        {/* Boxed Icon */}
                        <div className="w-14 h-14 bg-[#222] rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:bg-brand-orange/5 transition-colors">
                            {idx === 0 && "📙"}
                            {idx === 1 && "📄"}
                            {idx === 2 && "✅"}
                            {idx === 3 && "📊"}
                        </div>

                        <h4 className="text-xl font-extrabold text-white mb-4 tracking-tight">
                            {feature.title}
                        </h4>

                        <p className="text-sm text-gray-400 font-medium leading-relaxed">
                            {feature.description}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
};
