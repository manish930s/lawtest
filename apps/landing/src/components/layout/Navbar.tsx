import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';
import { copy } from '../../config/copy';
import { routes } from '../../config/routes';

export const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 bg-[#1c1c1c]/90 backdrop-blur-md border-b border-white/10 z-50">
            <div className="max-w-7xl mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link to={routes.home} className="flex items-center gap-3">
                        <img src="/brand/logo.png" alt="StartupKavach Logo" className="w-10 h-10 object-contain" />
                        <span className="text-xl text-white tracking-tight">
                            Startup<span className="font-extrabold">Kavach</span>
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-10">
                        {copy.header.links.map(link => (
                            <a key={link} href="#" className="text-gray-400 hover:text-white text-sm font-medium transition-colors">
                                {link}
                            </a>
                        ))}
                    </div>

                    <div className="hidden md:flex items-center gap-6">
                        <Link to={routes.lexai}>
                            <Button variant="primary" size="sm" className="bg-[#fb5323] hover:bg-orange-600 rounded-lg font-black px-6 shadow-lg shadow-black/50">
                                {copy.header.cta}
                            </Button>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {isOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden mt-4 pb-4 flex flex-col gap-4">
                        {copy.header.links.map(link => (
                            <a key={link} href="#" className="text-gray-400 hover:text-white text-sm font-medium">
                                {link}
                            </a>
                        ))}
                        <Link to={routes.lexai}>
                            <Button variant="primary" size="sm" className="w-full bg-[#fb5323] font-black">
                                {copy.header.cta}
                            </Button>
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
};
