import React from 'react';
import { Link } from 'react-router-dom';

export interface Document {
    id: string;
    name: string;
    date: string;
    risk: 'HIGH RISK' | 'MEDIUM RISK' | 'SAFE';
}

interface DocumentListProps {
    documents: Document[];
}

const DocumentItem: React.FC<{ doc: Document }> = ({ doc }) => {
    const riskStyles = {
        'HIGH RISK': 'bg-red-50 text-red-600 border-red-100',
        'MEDIUM RISK': 'bg-orange-50 text-orange-600 border-orange-100',
        'SAFE': 'bg-green-50 text-green-600 border-green-100',
    };

    return (
        <div className="flex items-center justify-between p-5 bg-white border border-gray-50 rounded-2xl hover:border-gray-100 hover:shadow-sm transition-all group animate-in slide-in-from-top-4 duration-500">
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-gray-400 group-hover:text-blue-500 transition-colors"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /></svg>
                </div>
                <div>
                    <h4 className="text-[15px] font-extrabold text-brand-dark mb-0.5 tracking-tight">{doc.name}</h4>
                    <p className="text-xs font-bold text-gray-400">Scanned on {doc.date}</p>
                </div>
            </div>

            <div className="flex items-center gap-8">
                <span className={`text-[10px] font-black px-3 py-1.5 rounded-lg border tracking-widest ${riskStyles[doc.risk]}`}>
                    {doc.risk}
                </span>
                <Link
                    to={`/dashboard/review/${doc.id}`}
                    className="flex items-center gap-2 text-sm font-black text-gray-400 hover:text-brand-dark transition-colors pr-2"
                >
                    Review
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
                </Link>
            </div>
        </div>
    );
};

export const DocumentList: React.FC<DocumentListProps> = ({ documents }) => {
    return (
        <div className="mt-10">
            {/* Search and Filters */}
            <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="flex-1 relative">
                    <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
                    <input
                        type="text"
                        placeholder="Search clauses or documents..."
                        className="w-full bg-gray-50/50 border border-gray-100 rounded-2xl py-3.5 pl-12 pr-4 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500/50 transition-all placeholder:text-gray-400"
                    />
                </div>
                <div className="flex gap-4">
                    <div className="relative min-w-[180px]">
                        <select className="appearance-none w-full bg-white border border-gray-100 rounded-2xl py-3.5 px-6 text-sm font-extrabold text-brand-dark focus:outline-none hover:bg-gray-50 cursor-pointer pr-10">
                            <option>All Document Types</option>
                            <option>Agreements</option>
                            <option>Policies</option>
                            <option>Employment</option>
                        </select>
                        <svg className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                    </div>
                    <div className="relative min-w-[150px]">
                        <select className="appearance-none w-full bg-white border border-gray-100 rounded-2xl py-3.5 px-6 text-sm font-extrabold text-brand-dark focus:outline-none hover:bg-gray-50 cursor-pointer pr-10">
                            <option>Risk Level</option>
                            <option>High</option>
                            <option>Medium</option>
                            <option>Safe</option>
                        </select>
                        <svg className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                    </div>
                    <button className="flex items-center gap-2 px-6 py-3.5 border border-[#fb5323]/20 text-[#fb5323] rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-[#fb5323]/5 transition-all">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></svg>
                        Filter
                    </button>
                </div>
            </div>

            {/* List */}
            <div className="space-y-4">
                {documents.map((doc) => (
                    <DocumentItem key={doc.id} doc={doc} />
                ))}
                {documents.length === 0 && (
                    <div className="py-20 text-center border-2 border-dashed border-gray-50 rounded-[32px]">
                        <span className="text-4xl block mb-4">📂</span>
                        <p className="text-gray-400 font-bold">No documents scanned yet. Start by uploading one!</p>
                    </div>
                )}
            </div>
        </div>
    );
};
