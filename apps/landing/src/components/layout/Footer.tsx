import React from 'react';
import { copy } from '../../config/copy';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-[#1c1c1c] pt-0 pb-12 px-6 relative z-10">
            <div className="max-w-7xl mx-auto border-t border-white/10 pt-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-3 mb-6">
                            <img src="/brand/logo.png" alt="StartupKavach Logo" className="w-10 h-10 object-contain" />
                            <span className="text-xl text-white tracking-tight">
                                Startup<span className="font-extrabold">Kavach</span>
                            </span>
                        </div>
                        <p className="text-gray-400 font-medium leading-relaxed max-w-sm">
                            {copy.footer.description}
                        </p>

                        {/* Social Placeholder */}
                        <div className="flex gap-4 mt-8">
                            <div className="w-6 h-6 bg-[#222] rounded flex items-center justify-center text-gray-300 text-[10px] border border-white/10">✖</div>
                            <div className="w-6 h-6 bg-[#222] rounded flex items-center justify-center text-gray-300 text-[10px] border border-white/10">🔒</div>
                        </div>
                    </div>

                    {/* Columns */}
                    {copy.footer.sections.map((section, idx) => (
                        <div key={idx}>
                            <h5 className="font-extrabold text-white uppercase tracking-widest text-[10px] mb-6">{section.title}</h5>
                            <ul className="space-y-4">
                                {section.links.map((link, lIdx) => (
                                    <li key={lIdx}>
                                        <a href="#" className="text-sm font-medium text-gray-400 hover:text-brand-orange transition-colors">
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="pt-8 border-t border-gray-50 flex justify-center items-center gap-6 text-center">
                    <p className="text-[10px] font-bold text-gray-300 tracking-widest uppercase">
                        © 2026 StartupKavach. Built for founders. Made with ❤️ in India.
                    </p>
                </div>
            </div>
        </footer>
    );
};
