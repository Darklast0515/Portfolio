import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    variant?: "default" | "outline" | "ghost";
    size?: "default" | "sm" | "lg" | "icon" | "icon-sm";
}

export default function Button({
    children,
    className = "",
    variant = "default",
    size = "default",
    ...props
}: ButtonProps) {
    const baseStyles = "inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-hidden disabled:opacity-50 disabled:cursor-not-allowed select-none";
    
    const variants = {
        default: "bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800",
        outline: "border border-white/20 bg-transparent text-white hover:bg-white/10 active:bg-white/20",
        ghost: "bg-transparent text-white hover:bg-white/10 active:bg-white/20"
    };

    const sizes = {
        default: "px-4 py-2 text-sm rounded-lg",
        sm: "px-3 py-1.5 text-xs rounded-md",
        lg: "px-6 py-3 text-base rounded-xl",
        icon: "p-2 rounded-full w-10 h-10",
        "icon-sm": "p-1.5 rounded-full w-8 h-8"
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}