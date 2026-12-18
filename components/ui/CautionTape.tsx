import React from "react";

interface CautionTapeProps {
  text?: string;
  repeatCount?: number;
  reverse?: boolean;
  speed?: "normal" | "slow";
  angle?: "flat" | "slight-right" | "slight-left";
  className?: string;
}

export const CautionTape: React.FC<CautionTapeProps> = ({
  text = "★ KHATULISTIWA ALLEYCAT ★ NO BRAKES NO MASTERS ★ STREET CULTURE FEST ★ FIXED GEAR ONLY ★",
  repeatCount = 8,
  reverse = false,
  speed = "normal",
  angle = "flat",
  className = "",
}) => {
  const angleClasses = {
    flat: "rotate-0",
    "slight-right": "rotate-1 md:rotate-2 scale-105 my-6",
    "slight-left": "-rotate-1 md:-rotate-2 scale-105 my-6",
  };

  const repeatedText = Array(repeatCount).fill(text).join(" ");

  return (
    <div
      className={`
        relative w-full overflow-hidden
        bg-[#E9FA00] text-[#0A0A0A]
        border-y-4 border-[#0A0A0A] dark:border-[#FDFBF7]
        py-2 md:py-2.5 select-none
        shadow-[4px_4px_0px_#0A0A0A] dark:shadow-[4px_4px_0px_#E9FA00]
        ${angleClasses[angle]}
        ${className}
      `}
      style={{
        backgroundImage: `repeating-linear-gradient(
          -45deg,
          #E9FA00,
          #E9FA00 16px,
          #0A0A0A 16px,
          #0A0A0A 24px
        )`,
      }}
    >
      <div className="bg-[#E9FA00] border-y-2 border-[#0A0A0A] py-1">
        <div
          className={`
            whitespace-nowrap font-display font-black text-sm md:text-base tracking-widest uppercase
            ${speed === "slow" ? "animate-marquee-slow" : "animate-marquee"}
          `}
        >
          <span className="inline-block px-4">{repeatedText}</span>
          <span className="inline-block px-4">{repeatedText}</span>
        </div>
      </div>
    </div>
  );
};
