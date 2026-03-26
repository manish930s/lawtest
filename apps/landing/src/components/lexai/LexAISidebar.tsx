import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { routes } from '../../config/routes';

interface NavItem {
    icon: React.ReactNode;
    label: string;
    href: string;
}

const navItems: NavItem[] = [
    {
        label: 'Dashboard',
        href: routes.lexai,
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect width="7" height="7" x="3" y="3" rx="2" /><rect width="7" height="7" x="14" y="3" rx="2" />
                <rect width="7" height="7" x="14" y="14" rx="2" /><rect width="7" height="7" x="3" y="14" rx="2" />
            </svg>
        ),
    },
    {
        label: 'Upload Document',
        href: routes.lexaiUpload,
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" /><line x1="12" x2="12" y1="3" y2="15" />
            </svg>
        ),
    },
    {
        label: 'Legal Research',
        href: routes.lexaiResearch,
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
            </svg>
        ),
    },
    {
        label: 'Case Analysis Chat',
        href: '/lexai/chat/demo',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
        ),
    },
    {
        label: 'Workspace',
        href: routes.lexaiWorkspace,
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
        ),
    },
    {
        label: 'Reports',
        href: '#',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" x2="8" y1="13" y2="13" /><line x1="16" x2="8" y1="17" y2="17" /><line x1="10" x2="8" y1="9" y2="9" />
            </svg>
        ),
    },
    {
        label: 'Settings',
        href: '#',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
                <circle cx="12" cy="12" r="3" />
            </svg>
        ),
    },
];

export const LexAISidebar: React.FC = () => {
    const location = useLocation();

    const isActive = (href: string) => {
        if (href === routes.lexai) return location.pathname === routes.lexai;
        return location.pathname.startsWith(href);
    };

    return (
        <aside className="w-[260px] h-screen flex flex-col fixed left-0 top-0 z-30" style={{ background: '#1A1A1A', borderRight: '1px solid rgba(255,255,255,0.06)' }}>
            {/* Brand */}
            <div className="px-6 py-6" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                <Link to={routes.lexai} className="flex items-center gap-3 group">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg" style={{ background: '#fb5323' }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
                        </svg>
                    </div>
                    <div>
                        <span className="text-white font-extrabold text-lg tracking-tight">Lex<span style={{ color: '#fb5323' }}>AI</span></span>
                        <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.35)', letterSpacing: '0.12em' }}>by StartupKavach</p>
                    </div>
                </Link>
            </div>

            {/* Back to StartupKavach */}
            <div className="px-4 pt-4">
                <Link
                    to="/"
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold transition-all"
                    style={{ color: 'rgba(255,255,255,0.35)', letterSpacing: '0.08em' }}
                >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m15 18-6-6 6-6" />
                    </svg>
                    Back to StartupKavach
                </Link>
            </div>

            {/* Workspace Selector */}
            <div className="px-4 py-3">
                <div className="flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all" style={{ background: 'rgba(255,255,255,0.05)' }}>
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm" style={{ background: 'rgba(255,255,255,0.08)' }}>⚖️</div>
                    <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-white truncate">Acme Law Associates</p>
                        <p className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>Premium Plan</p>
                    </div>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2">
                        <path d="m6 9 6 6 6-6" />
                    </svg>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 py-2 space-y-0.5 overflow-y-auto">
                <p className="px-3 pt-1 pb-2 text-xs font-black uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.25)', fontSize: '9px' }}>Main Menu</p>
                {navItems.map((item) => {
                    const active = isActive(item.href);
                    return (
                        <Link
                            key={item.label}
                            to={item.href}
                            className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group"
                            style={active
                                ? { background: 'rgba(251,83,35,0.15)', color: '#fb5323' }
                                : { color: 'rgba(255,255,255,0.5)' }
                            }
                            onMouseEnter={e => { if (!active) (e.currentTarget as HTMLElement).style.cssText += ';background:rgba(255,255,255,0.05);color:rgba(255,255,255,0.9)'; }}
                            onMouseLeave={e => { if (!active) (e.currentTarget as HTMLElement).style.cssText += ';background:transparent;color:rgba(255,255,255,0.5)'; }}
                        >
                            <div className="w-[18px] h-[18px] shrink-0">{item.icon}</div>
                            <span className={`text-sm tracking-tight ${active ? 'font-bold' : 'font-medium'}`}>{item.label}</span>
                            {active && <div className="ml-auto w-1.5 h-1.5 rounded-full" style={{ background: '#fb5323' }} />}
                        </Link>
                    );
                })}
            </nav>

            {/* User Info */}
            <div className="p-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="flex items-center gap-3 p-3 rounded-xl transition-all cursor-pointer" style={{ background: 'rgba(255,255,255,0.04)' }}>
                    <div
                        className="w-9 h-9 rounded-full flex items-center justify-center font-black text-sm"
                        style={{ background: 'rgba(251,83,35,0.15)', color: '#fb5323', border: '1px solid rgba(251,83,35,0.25)' }}
                    >
                        DU
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-white truncate">Demo User</p>
                        <p className="text-xs truncate" style={{ color: 'rgba(255,255,255,0.35)' }}>Founding Partner</p>
                    </div>
                </div>
            </div>
        </aside>
    );
};
