import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline';
    size?: 'sm' | 'md' | 'lg';
    children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    size = 'md',
    children,
    className = '',
    ...props
}) => {
    const baseStyles = "font-semibold rounded-lg transition-all duration-200 inline-flex items-center justify-center gap-2";

    const variants = {
        primary: "bg-brand-orange text-white hover:bg-red-600 shadow-lg shadow-brand-orange/30 hover:shadow-2xl shadow-black/50 hover:shadow-brand-orange/40",
        secondary: "bg-[#1c1c1c] border border-white/10 text-white hover:bg-[#2a2a2a]",
        outline: "border-2 border-white/20 text-white hover:bg-white/10"
    };

    const sizes = {
        sm: "px-4 py-2 text-sm",
        md: "px-6 py-3 text-base",
        lg: "px-8 py-4 text-lg"
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};
