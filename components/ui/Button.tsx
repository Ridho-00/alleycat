"use client";

import React, { forwardRef } from "react";

export type ButtonVariant = "yellow" | "pink" | "blue" | "black" | "white";
export type ButtonSize = "sm" | "md" | "lg" | "xl";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  shadowSize?: "sm" | "md" | "lg" | "none";
}

const variantStyles: Record<ButtonVariant, string> = {
  yellow: "bg-[#E9FA00] text-[#0A0A0A] hover:bg-[#E9FA00]",
  pink: "bg-[#FF3366] text-[#FDFBF7] hover:bg-[#FF3366]",
  blue: "bg-[#4D9FFF] text-[#0A0A0A] hover:bg-[#4D9FFF]",
  black: "bg-[#0A0A0A] dark:bg-[#1A1A1A] text-[#E9FA00] hover:bg-[#0A0A0A] dark:hover:bg-[#222222]",
  white: "bg-[#FDFBF7] dark:bg-[#1E1E1E] text-[#0A0A0A] dark:text-[#FDFBF7] hover:bg-[#FFFFFF] dark:hover:bg-[#2A2A2A]",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-xs tracking-wider",
  md: "px-5 py-2.5 text-sm tracking-wider",
  lg: "px-7 py-3.5 text-base tracking-widest",
  xl: "px-8 py-5 text-xl tracking-widest font-black",
};

const shadowStyles: Record<"sm" | "md" | "lg" | "none", string> = {
  sm: "shadow-[2px_2px_0px_#0A0A0A] dark:shadow-[2px_2px_0px_#E9FA00] hover:shadow-[3px_3px_0px_#0A0A0A] dark:hover:shadow-[3px_3px_0px_#E9FA00] active:shadow-[0px_0px_0px_#0A0A0A] active:translate-x-[2px] active:translate-y-[2px]",
  md: "shadow-[4px_4px_0px_#0A0A0A] dark:shadow-[4px_4px_0px_#E9FA00] hover:shadow-[6px_6px_0px_#0A0A0A] dark:hover:shadow-[6px_6px_0px_#E9FA00] hover:-translate-x-[2px] hover:-translate-y-[2px] active:shadow-[0px_0px_0px_#0A0A0A] active:translate-x-[4px] active:translate-y-[4px]",
  lg: "shadow-[6px_6px_0px_#0A0A0A] dark:shadow-[6px_6px_0px_#E9FA00] hover:shadow-[8px_8px_0px_#0A0A0A] dark:hover:shadow-[8px_8px_0px_#E9FA00] hover:-translate-x-[2px] hover:-translate-y-[2px] active:shadow-[0px_0px_0px_#0A0A0A] active:translate-x-[6px] active:translate-y-[6px]",
  none: "shadow-none active:translate-y-0",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = "yellow",
      size = "md",
      fullWidth = false,
      shadowSize = "md",
      className = "",
      disabled,
      type = "button",
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        className={`
          inline-flex items-center justify-center gap-2
          font-display font-black uppercase text-center
          border-4 border-[#0A0A0A] dark:border-[#FDFBF7] rounded-none
          transition-all duration-100 ease-linear select-none
          ${disabled ? "opacity-40 cursor-not-allowed shadow-none active:translate-x-0 active:translate-y-0" : `${variantStyles[variant]} ${shadowStyles[shadowSize]} cursor-pointer`}
          ${sizeStyles[size]}
          ${fullWidth ? "w-full" : ""}
          ${className}
        `}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
