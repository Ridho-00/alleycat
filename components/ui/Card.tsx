import React from "react";

export type CardVariant = "white" | "yellow" | "pink" | "blue" | "black";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  shadow?: "sm" | "md" | "lg" | "none";
  title?: string;
  badge?: string;
  badgeColor?: "yellow" | "pink" | "blue" | "black";
}

const bgVariants: Record<CardVariant, string> = {
  white: "bg-[#FDFBF7] dark:bg-[#161616] text-[#0A0A0A] dark:text-[#FDFBF7]",
  yellow: "bg-[#E9FA00] text-[#0A0A0A]",
  pink: "bg-[#FF3366] text-[#FDFBF7]",
  blue: "bg-[#4D9FFF] text-[#0A0A0A]",
  black: "bg-[#0A0A0A] dark:bg-[#000000] text-[#FDFBF7]",
};

const shadowVariants: Record<"sm" | "md" | "lg" | "none", string> = {
  sm: "shadow-[2px_2px_0px_#0A0A0A] dark:shadow-[2px_2px_0px_#E9FA00]",
  md: "shadow-[4px_4px_0px_#0A0A0A] dark:shadow-[4px_4px_0px_#E9FA00]",
  lg: "shadow-[8px_8px_0px_#0A0A0A] dark:shadow-[8px_8px_0px_#E9FA00]",
  none: "shadow-none",
};

const badgeBg: Record<"yellow" | "pink" | "blue" | "black", string> = {
  yellow: "bg-[#E9FA00] text-[#0A0A0A]",
  pink: "bg-[#FF3366] text-[#FDFBF7]",
  blue: "bg-[#4D9FFF] text-[#0A0A0A]",
  black: "bg-[#0A0A0A] text-[#E9FA00]",
};

export const Card: React.FC<CardProps> = ({
  children,
  variant = "white",
  shadow = "md",
  title,
  badge,
  badgeColor = "yellow",
  className = "",
  ...props
}) => {
  return (
    <div
      className={`
        border-4 border-[#0A0A0A] dark:border-[#FDFBF7] rounded-none p-5 md:p-6
        ${bgVariants[variant]}
        ${shadowVariants[shadow]}
        ${className}
      `}
      {...props}
    >
      {(title || badge) && (
        <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b-4 border-[#0A0A0A] dark:border-[#FDFBF7]">
          {title && (
            <h3 className="font-display font-black text-xl md:text-2xl uppercase tracking-tight">
              {title}
            </h3>
          )}
          {badge && (
            <span
              className={`px-2 py-0.5 text-xs font-mono font-bold uppercase border-2 border-[#0A0A0A] dark:border-[#FDFBF7] shadow-[2px_2px_0px_#0A0A0A] dark:shadow-[2px_2px_0px_#E9FA00] ${badgeBg[badgeColor]}`}
            >
              {badge}
            </span>
          )}
        </div>
      )}
      {children}
    </div>
  );
};
