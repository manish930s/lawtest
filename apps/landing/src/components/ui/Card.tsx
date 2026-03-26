import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    hover?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className = '', hover = false }) => {
    return (
        <div className={`bg-[#1c1c1c] rounded-xl border border-white/10 p-6 ${hover ? 'hover-lift card-shadow' : ''} ${className}`}>
            {children}
        </div>
    );
};
