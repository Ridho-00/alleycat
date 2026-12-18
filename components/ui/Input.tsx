"use client";

import React, { forwardRef } from "react";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, className = "", id, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className="w-full flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="font-display font-black text-sm uppercase tracking-wider text-[#0A0A0A] dark:text-[#FDFBF7] flex items-center justify-between"
          >
            <span>{label}</span>
            {props.required && (
              <span className="text-xs font-mono font-bold text-[#FF3366] bg-[#0A0A0A] dark:bg-[#FDFBF7] dark:text-[#0A0A0A] px-1.5 py-0.5">
                WAJIB
              </span>
            )}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={`
            w-full px-4 py-3 text-base md:text-lg font-mono font-bold
            bg-[#FFFFFF] dark:bg-[#161616] text-[#0A0A0A] dark:text-[#FDFBF7] placeholder:text-[#888888]
            border-4 border-[#0A0A0A] dark:border-[#FDFBF7] rounded-none
            transition-all duration-100 ease-linear
            focus:outline-none focus:bg-[#FFFFFF] dark:focus:bg-[#1E1E1E] focus:shadow-[4px_4px_0px_#0A0A0A] dark:focus:shadow-[4px_4px_0px_#E9FA00] focus:-translate-x-0.5 focus:-translate-y-0.5
            disabled:bg-[#E5E5E5] dark:disabled:bg-[#333333] disabled:cursor-not-allowed
            ${
              error
                ? "border-[#FF3366] dark:border-[#FF3366] bg-[#FFF0F3] dark:bg-[#2A0812] shadow-[4px_4px_0px_#FF3366]"
                : "shadow-[2px_2px_0px_#0A0A0A] dark:shadow-[2px_2px_0px_#E9FA00]"
            }
            ${className}
          `}
          {...props}
        />
        {error ? (
          <div className="flex items-center gap-1.5 mt-1 bg-[#FF3366] text-[#FDFBF7] font-mono font-bold text-xs px-2 py-1 border-2 border-[#0A0A0A] dark:border-[#FDFBF7] shadow-[2px_2px_0px_#0A0A0A] dark:shadow-[2px_2px_0px_#E9FA00]">
            <span>⚠ ERROR:</span>
            <span>{error}</span>
          </div>
        ) : helperText ? (
          <p className="text-xs font-mono text-[#555555] dark:text-[#AAAAAA] mt-0.5">{helperText}</p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = "Input";
