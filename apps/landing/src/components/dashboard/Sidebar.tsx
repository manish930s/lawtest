import React from 'react';

interface SidebarItemProps {
    icon: React.ReactNode;
    label: string;
    active?: boolean;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon, label, active }) => (
    <div className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all ${active ? 'bg-[#ebf3ff] text-[#2563eb] font-bold' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900 group'}`}>
        <div className={`w-5 h-5 flex items-center justify-center ${active ? 'text-[#2563eb]' : 'text-gray-400 group-hover:text-gray-900'}`}>
            {icon}
        </div>
        <span className="text-sm tracking-tight">{label}</span>
    </div>
);

export const Sidebar: React.FC = () => {
    return (
        <aside className="w-[280px] h-screen bg-white border-r border-gray-100 flex flex-col fixed left-0 top-0 z-30">
            {/* Brand */}
            <div className="p-6 mb-2">
                <div className="flex items-center gap-3">
                    <img src="/brand/logo.png" alt="StartupKavach Logo" className="w-9 h-9 object-contain" />
                    <span className="text-xl text-brand-dark tracking-tight">
                        Startup<span className="font-extrabold">Kavach</span>
                    </span>
                </div>
            </div>

            {/* Org Selector */}
            <div className="px-4 mb-8">
                <div className="p-3 border border-gray-100 rounded-xl flex items-center justify-between cursor-pointer hover:bg-gray-50 bg-white">
                    <div className="flex items-center gap-3 overflow-hidden">
                        <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center shrink-0">
                            <span className="text-xs">🏢</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xs font-bold text-brand-dark truncate">My Startup Pvt Ltd</span>
                        </div>
                    </div>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 ml-2"><path d="m6 9 6 6 6-6" /></svg>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 space-y-1 overflow-y-auto custom-scrollbar">
                <SidebarItem
                    active
                    label="Dashboard"
                    icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="7" x="3" y="3" rx="1" /><rect width="7" height="7" x="14" y="3" rx="1" /><rect width="7" height="7" x="14" y="14" rx="1" /><rect width="7" height="7" x="3" y="14" rx="1" /></svg>}
                />
                <SidebarItem
                    label="Upload Documents"
                    icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" x2="12" y1="3" y2="15" /></svg>}
                />
                <SidebarItem
                    label="Risk Analysis"
                    icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><line x1="12" x2="12" y1="9" y2="13" /><line x1="12" x2="12" y1="17" y2="17.01" /></svg>}
                />
                <SidebarItem
                    label="DPDP Audit"
                    icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></svg>}
                />
                <SidebarItem
                    label="Consent & Data Map"
                    icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 2v20" /><path d="M2 12h20" /></svg>}
                />
                <SidebarItem
                    label="Policy Generator"
                    icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /></svg>}
                />
                <SidebarItem
                    label="Reports & Evidence"
                    icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><path d="M10 10.3c.2-.4.5-.8.9-1a2.1 2.1 0 0 1 2.6.4c.3.4.5.8.5 1.3 0 1.3-2 2-2 2" /><path d="M12 17h.01" /></svg>}
                />
                <SidebarItem
                    label="Team"
                    icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><circle cx="19" cy="11" r="3" /></svg>}
                />
                <SidebarItem
                    label="Settings"
                    icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" /><circle cx="12" cy="12" r="3" /></svg>}
                />
            </nav>

            {/* User Info */}
            <div className="p-4 border-t border-gray-100 mt-auto">
                <div className="flex items-center gap-4 bg-gray-50/50 p-3 rounded-2xl mb-4">
                    <div className="w-10 h-10 rounded-full bg-brand-dark/10 flex items-center justify-center text-brand-dark font-bold text-sm">
                        MC
                    </div>
                    <div className="flex flex-col min-w-0">
                        <span className="text-sm font-extrabold text-brand-dark truncate">Manish Chauhan</span>
                        <span className="text-[10px] text-gray-400 font-bold truncate">manish@startup.com</span>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button className="flex-1 px-4 py-2 border border-gray-100 rounded-xl text-[11px] font-black uppercase tracking-wider text-gray-500 flex items-center justify-center gap-2 hover:bg-gray-50">
                        <span className="text-sm">❔</span> Help
                    </button>
                    <button className="flex-1 px-4 py-2 border border-red-50 rounded-xl text-[11px] font-black uppercase tracking-wider text-red-500 flex items-center justify-center gap-2 hover:bg-red-50">
                        <span className="text-sm rotate-180">🚪</span> Sign Out
                    </button>
                </div>
            </div>
        </aside>
    );
};
