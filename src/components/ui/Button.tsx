import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline';
  children: React.ReactNode;
}

export function Button({ variant = 'primary', children, className = '', ...props }: ButtonProps) {
  const baseStyles = "px-8 py-3 rounded-full transition-all duration-300 font-medium tracking-wide text-sm uppercase";
  
  const variants = {
    primary: "bg-stone-800 text-white hover:bg-stone-700 hover:scale-105 shadow-lg hover:shadow-xl",
    outline: "bg-transparent border border-stone-800 text-stone-800 hover:bg-stone-800 hover:text-white hover:scale-105"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
