import React from 'react';
import { copy } from '../../config/copy';

export const WhyNotChatGPT: React.FC = () => {
    return (
        <section className="section-container bg-transparent py-24">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-10 md:mb-16 px-4">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">Why StartupKavach is not ChatGPT</h2>
                    <p className="text-gray-400 font-bold text-base md:text-lg">Legal execution requires more than just a chat window.</p>
                </div>

                <div className="bg-[#1c1c1c] border border-white/10 rounded-[32px] p-6 md:p-16 shadow-lg flex flex-col md:flex-row gap-12 md:gap-16 relative mx-4">
                    <div className="flex-1 space-y-12">
                        <div className="flex items-center gap-4 mb-4">
                            <span className="text-2xl grayscale">💬</span>
                            <h3 className="text-2xl font-extrabold text-[#bfc3cc]">{copy.whyNotChatGPT.chatgpt.name}</h3>
                        </div>
                        {copy.whyNotChatGPT.chatgpt.items.map((item, idx) => (
                            <div key={idx} className="flex gap-6">
                                <span className="text-red-400 font-black mt-1.5 text-lg">✕</span>
                                <div className="space-y-1">
                                    <h4 className="text-lg font-extrabold text-white">{item.title}</h4>
                                    <p className="text-sm text-gray-400 font-medium leading-relaxed">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="hidden md:block w-px bg-[#2a2a2a]"></div>

                    <div className="flex-1 space-y-12">
                        <div className="flex items-center gap-4 mb-4">
                            <span className="text-2xl">🛡️</span>
                            <h3 className="text-2xl font-extrabold text-brand-orange">{copy.whyNotChatGPT.kavach.name}</h3>
                        </div>
                        {copy.whyNotChatGPT.kavach.items.map((item, idx) => (
                            <div key={idx} className="flex gap-6">
                                <span className="text-brand-orange font-black mt-1.5">
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                </span>
                                <div className="space-y-1">
                                    <h4 className="text-lg font-extrabold text-white">{item.title}</h4>
                                    <p className="text-sm text-gray-400 font-medium leading-relaxed">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="text-center mt-20">
                    <p className="text-2xl md:text-3xl font-extrabold italic text-brand-orange tracking-tight">
                        {copy.whyNotChatGPT.quote}
                    </p>
                </div>
            </div>
        </section>
    );
};
