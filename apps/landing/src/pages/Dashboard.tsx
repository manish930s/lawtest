import React, { useState } from 'react';
import { Sidebar } from '../components/dashboard/Sidebar';
import { KPICard } from '../components/dashboard/KPICard';
import { DocumentList } from '../components/dashboard/DocumentList';
import type { Document } from '../components/dashboard/DocumentList';
import { ScanModal } from '../components/dashboard/ScanModal';

export const Dashboard: React.FC = () => {
    const [activeTab, setActiveTab] = useState('Critical Risks');
    const [isScanModalOpen, setIsScanModalOpen] = useState(false);
    const [scannedDocs, setScannedDocs] = useState<Document[]>([
        { id: '1', name: 'Vendor_Agreement.pdf', date: 'Jan 30, 2026', risk: 'HIGH RISK' },
        { id: '2', name: 'Privacy_Policy_v2.pdf', date: 'Jan 28, 2026', risk: 'SAFE' },
        { id: '3', name: 'Employment_Contract_Template.pdf', date: 'Jan 25, 2026', risk: 'MEDIUM RISK' },
    ]);

    const tabs = ['Critical Risks', 'Pending Review', 'Safe Documents'];

    const handleScanComplete = (fileName: string) => {
        const newDoc: Document = {
            id: Math.random().toString(36).substr(2, 9),
            name: fileName,
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
            risk: 'MEDIUM RISK' // Default for simulated new scan
        };
        setScannedDocs([newDoc, ...scannedDocs]);
    };

    return (
        <div className="flex bg-[#fcfdfe] min-h-screen">
            {/* Sidebar - Fixed */}
            <Sidebar />

            <ScanModal
                isOpen={isScanModalOpen}
                onClose={() => setIsScanModalOpen(false)}
                onComplete={handleScanComplete}
            />

            {/* Main Content Area */}
            <main className="flex-1 ml-[280px] p-6 md:p-10 max-w-[1600px]">
                {/* Header */}
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                    <div>
                        <h1 className="text-3xl md:text-[44px] font-extrabold text-brand-dark tracking-tight mb-2">
                            Compliance Overview
                        </h1>
                        <p className="text-base md:text-lg text-gray-500 font-bold">
                            Real-time DPDP risk insights for your startup
                        </p>
                    </div>
                    <button
                        onClick={() => setIsScanModalOpen(true)}
                        className="w-full md:w-auto bg-[#fb5323] hover:bg-orange-600 text-white px-8 py-4 rounded-[20px] font-black flex items-center justify-center gap-3 shadow-xl shadow-orange-200 transition-all active:scale-[0.98]"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="5" y2="19" /><line x1="5" x2="19" y1="12" y2="12" /></svg>
                        New Document Scan
                    </button>
                </header>

                {/* Tabs */}
                <div className="flex gap-8 border-b border-gray-100 mb-10 overflow-x-auto no-scrollbar">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`pb-4 text-sm font-black uppercase tracking-widest whitespace-nowrap transition-all relative ${activeTab === tab
                                ? 'text-[#fb5323]'
                                : 'text-gray-400 hover:text-gray-600'
                                }`}
                        >
                            {tab}
                            {activeTab === tab && (
                                <div className="absolute bottom-0 left-0 w-full h-1 bg-[#fb5323] rounded-t-full shadow-[0_-2px_8px_rgba(251,83,35,0.4)]" />
                            )}
                        </button>
                    ))}
                </div>

                {/* KPI Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    <KPICard
                        label="Critical Risks"
                        value={scannedDocs.filter(d => d.risk === 'HIGH RISK').length * 4} // Simulated risky count
                        icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><line x1="12" x2="12" y1="9" y2="13" /><line x1="12" x2="12" y1="17" y2="17.01" /></svg>}
                        iconBg="bg-red-50"
                        iconColor="text-red-500"
                    />
                    <KPICard
                        label="Documents Scanned"
                        value={scannedDocs.length}
                        icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /></svg>}
                        iconBg="bg-blue-50"
                        iconColor="text-blue-500"
                    />
                    <KPICard
                        label="DPDP Compliance Score"
                        value="45%"
                        icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v10l4.5 4.5" /><circle cx="12" cy="12" r="10" /></svg>}
                        iconBg="bg-orange-50"
                        iconColor="text-orange-500"
                    />
                    <KPICard
                        label="Team Members"
                        value="2"
                        icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><circle cx="19" cy="11" r="3" /></svg>}
                        iconBg="bg-green-50"
                        iconColor="text-green-500"
                    />
                </div>

                {/* Document List Section */}
                <DocumentList documents={scannedDocs} />
            </main>
        </div>
    );
};
