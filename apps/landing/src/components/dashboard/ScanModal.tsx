import React, { useState, useEffect } from 'react';

interface ScanModalProps {
    isOpen: boolean;
    onClose: () => void;
    onComplete: (fileName: string) => void;
}

export const ScanModal: React.FC<ScanModalProps> = ({ isOpen, onClose, onComplete }) => {
    const [step, setStep] = useState<'upload' | 'scanning' | 'complete'>('upload');
    const [progress, setProgress] = useState(0);
    const [selectedFile, setSelectedFile] = useState<string | null>(null);

    useEffect(() => {
        if (step === 'scanning') {
            const interval = setInterval(() => {
                setProgress((prev) => {
                    if (prev >= 100) {
                        clearInterval(interval);
                        setTimeout(() => setStep('complete'), 500);
                        return 100;
                    }
                    return prev + 2;
                });
            }, 50);
            return () => clearInterval(interval);
        }
    }, [step]);

    if (!isOpen) return null;

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setSelectedFile(e.target.files[0].name);
            setStep('scanning');
        }
    };

    const resetAndClose = () => {
        if (step === 'complete' && selectedFile) {
            onComplete(selectedFile);
        }
        setStep('upload');
        setProgress(0);
        setSelectedFile(null);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-brand-dark/40 backdrop-blur-sm" onClick={onClose} />

            <div className="bg-white w-full max-w-lg rounded-[32px] shadow-2xl relative overflow-hidden animate-in zoom-in duration-300">
                <div className="p-8">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-2xl font-extrabold text-brand-dark tracking-tight">
                            {step === 'upload' && "New Document Scan"}
                            {step === 'scanning' && "AI Risk Analysis"}
                            {step === 'complete' && "Scan Complete"}
                        </h2>
                        <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6L6 18M6 6l12 12" /></svg>
                        </button>
                    </div>

                    {step === 'upload' && (
                        <div className="space-y-6">
                            <label className="border-2 border-dashed border-gray-100 rounded-[24px] p-12 flex flex-col items-center justify-center cursor-pointer hover:border-brand-orange/30 hover:bg-orange-50/10 transition-all group">
                                <input type="file" className="hidden" onChange={handleFileSelect} accept=".pdf,.doc,.docx" />
                                <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                    <span className="text-3xl">📄</span>
                                </div>
                                <p className="text-lg font-extrabold text-brand-dark mb-1">Upload Contract</p>
                                <p className="text-sm text-gray-400 font-bold">DRAG & DROP PDF OR CLICK TO BROWSE</p>
                                <p className="text-[10px] text-gray-300 font-black mt-4 uppercase tracking-widest leading-relaxed text-center">
                                    Supports vendor agreements, privacy policies, <br /> and custom MSA documents
                                </p>
                            </label>

                            <div className="bg-blue-50 border border-blue-100 p-4 rounded-2xl flex gap-4">
                                <span className="text-xl">🛡️</span>
                                <p className="text-xs font-bold text-blue-700 leading-relaxed">
                                    Your documents are processed locally. No data is stored outside your Indian region infrastructure.
                                </p>
                            </div>
                        </div>
                    )}

                    {step === 'scanning' && (
                        <div className="py-12 flex flex-col items-center text-center">
                            <div className="relative w-32 h-32 mb-8">
                                <svg className="w-full h-full rotate-[-90deg]">
                                    <circle cx="64" cy="64" r="60" stroke="#f3f4f6" strokeWidth="8" fill="transparent" />
                                    <circle
                                        cx="64" cy="64" r="60"
                                        stroke="#fb5323" strokeWidth="8"
                                        fill="transparent"
                                        strokeDasharray={377}
                                        strokeDashoffset={377 - (377 * progress) / 100}
                                        strokeLinecap="round"
                                        className="transition-all duration-100 ease-out"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-2xl font-black text-brand-dark">{progress}%</span>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <p className="text-lg font-extrabold text-brand-dark">Scanning Clauses...</p>
                                <p className="text-sm font-mono text-gray-400 font-bold animate-pulse">
                                    {progress < 30 && "Checking DPDP Compliance..."}
                                    {progress >= 30 && progress < 60 && "Audit of Liability Caps..."}
                                    {progress >= 60 && progress < 90 && "Evaluating IP Ownership..."}
                                    {progress >= 90 && "Finalizing Risk Report..."}
                                </p>
                            </div>
                        </div>
                    )}

                    {step === 'complete' && (
                        <div className="py-8 flex flex-col items-center text-center">
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 animate-bounce">
                                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                            </div>
                            <h3 className="text-2xl font-extrabold text-brand-dark mb-2">Analysis Complete</h3>
                            <p className="text-gray-500 font-bold mb-10 max-w-xs">
                                We've found 4 potential risks in <span className="text-brand-dark">{selectedFile}</span>.
                            </p>
                            <button
                                onClick={resetAndClose}
                                className="w-full bg-brand-dark text-white py-4 rounded-2xl font-black shadow-xl hover:bg-gray-800 transition-all active:scale-[0.98]"
                            >
                                View Risk Report
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
