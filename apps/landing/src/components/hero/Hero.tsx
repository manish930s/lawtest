import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';
import { copy } from '../../config/copy';
import { routes } from '../../config/routes';

export const Hero: React.FC = () => {
    return (
        <section className="pt-20 pb-20 md:pt-2 md:pb-40 bg-transparent relative overflow-hidden">
            <div className="section-container">
                <div className="max-w-7xl mx-auto text-center px-4">
                    {/* Badge */}
                    <div className="mb-8 md:mb-12 flex justify-center">
                        <span className="bg-[#fb5323]/20 text-[10px] md:text-[11px] font-black text-[#fb5323] px-4 md:px-6 py-2 rounded-full tracking-[2px] md:tracking-[4px] uppercase border-2 md:border-4 border-[#fb5323]/30 shadow-2xl">
                            {copy.hero.badge}
                        </span>
                    </div>

                    {/* Headline */}
                    <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-[100px] font-extrabold leading-[1.1] md:leading-[0.95] mb-8 md:mb-10 text-white tracking-tighter">
                        {copy.hero.headline.split('Legally Safe').map((part, index) =>
                            index === 0 ? (
                                <React.Fragment key={index}>
                                    {part}<span className="text-[#fb5323]">Legally Safe</span>
                                </React.Fragment>
                            ) : (
                                <span key={index}>{part}</span>
                            )
                        )}
                    </h1>

                    {/* Subheadline */}
                    <p className="text-lg md:text-xl lg:text-2xl font-bold text-gray-400 leading-tight mb-8 max-w-4xl mx-auto md:px-6">
                        {copy.hero.subheadline}
                    </p>

                    {/* Quote */}
                    <p className="text-sm md:text-base font-semibold text-gray-400 italic mb-12 md:mb-16">
                        {copy.hero.quote}
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center">
                        <Link to={routes.lexai} className="w-full sm:w-auto">
                            <Button variant="primary" size="lg" className="w-full bg-[#fb5323] hover:bg-orange-600 rounded-[20px] px-8 md:px-14 py-4 md:py-5 text-lg md:text-xl font-black shadow-2xl shadow-black/50 transition-all active:scale-[0.98]">
                                {copy.hero.ctaPrimary}
                            </Button>
                        </Link>
                        <Button variant="outline" size="lg" className="w-full sm:w-auto rounded-[20px] border-none bg-[#1c1c1c] px-8 md:px-14 py-4 md:py-5 text-lg md:text-xl font-black flex items-center justify-center gap-4 shadow-2xl shadow-black/50 hover:bg-[#222] transition-all border-2 border-white/10">
                            <div className="w-5 h-5 md:w-6 md:h-6 flex items-center justify-center rounded-full border-2 border-gray-400">
                                <span className="text-[8px] md:text-[10px] ml-0.5 mt-[-1px]">▶</span>
                            </div>
                            {copy.hero.ctaSecondary}
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
};
