import React from "react";

export type BadgeVariant = "yellow" | "pink" | "blue" | "black" | "white";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: "sm" | "md" | "lg";
  shadow?: boolean;
}

const badgeVariants: Record<BadgeVariant, string> = {
  yellow: "bg-[#E9FA00] text-[#0A0A0A]",
  pink: "bg-[#FF3366] text-[#FDFBF7]",
  blue: "bg-[#4D9FFF] text-[#0A0A0A]",
  black: "bg-[#0A0A0A] text-[#E9FA00]",
  white: "bg-[#FDFBF7] text-[#0A0A0A]",
};

const sizeStyles: Record<"sm" | "md" | "lg", string> = {
  sm: "px-2 py-0.5 text-xs font-mono font-bold tracking-wider",
  md: "px-3 py-1 text-xs md:text-sm font-display font-black tracking-widest uppercase",
  lg: "px-4 py-1.5 text-sm md:text-base font-display font-black tracking-widest uppercase",
};

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "yellow",
  size = "md",
  shadow = true,
  className = "",
  ...props
}) => {
  return (
    <span
      className={`
        inline-flex items-center gap-1.5
        border-2 md:border-3 border-[#0A0A0A] rounded-none
        select-none
        ${badgeVariants[variant]}
        ${sizeStyles[size]}
        ${shadow ? "shadow-[2px_2px_0px_#0A0A0A]" : ""}
        ${className}
      `}
      {...props}
    >
      {children}
    </span>
  );
};
