import React from 'react';

interface KPICardProps {
    label: string;
    value: string | number;
    icon: React.ReactNode;
    iconBg: string;
    iconColor: string;
}

export const KPICard: React.FC<KPICardProps> = ({ label, value, icon, iconBg, iconColor }) => {
    return (
        <div className="bg-white border border-gray-100 p-6 rounded-[28px] shadow-sm hover:shadow-md transition-all flex flex-col justify-between h-[180px]">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${iconBg} ${iconColor}`}>
                {icon}
            </div>
            <div>
                <h3 className="text-3xl font-extrabold text-brand-dark mb-1">{value}</h3>
                <p className="text-sm font-bold text-gray-400 tracking-tight">{label}</p>
            </div>
        </div>
    );
};
