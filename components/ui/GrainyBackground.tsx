"use client";

import React, { useId } from "react";

export type GrainyVariant = "alleycat" | "sunset" | "zine" | "asphalt";

interface GrainyBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: GrainyVariant;
  intensity?: "subtle" | "medium" | "heavy";
  fixedNoise?: boolean;
  children?: React.ReactNode;
}

export const GrainyBackground: React.FC<GrainyBackgroundProps> = ({
  variant = "alleycat",
  intensity = "heavy",
  fixedNoise = true,
  className = "",
  children,
  ...props
}) => {
  // Use a reliable filter ID with fallback
  const rawId = useId();
  const filterId = "noiseFilter_" + rawId.replace(/[^a-zA-Z0-9]/g, "");

  // Gradients customized to Khatulistiwa Alleycat official colors:
  // ONLY Yellow (#E9FA00), Hot Pink (#FF3366), Orange (#FF6B00), Broken White (#FDFBF7), Brutal Black (#0A0A0A).
  // STRICTLY NO BLUE!
  const variantGradients: Record<GrainyVariant, string> = {
    // 1. Alleycat (Signature): Hot Pink -> Race Orange -> Electric Yellow
    // In dark mode: Deep midnight asphalt with dark pink & yellow neon heat
    alleycat:
      "bg-gradient-to-br from-[#FF3366] via-[#FF6600] to-[#E9FA00] dark:from-[#2B0314] dark:via-[#0D0B0D] dark:to-[#242200]",

    // 2. Sunset: Electric Yellow -> Coral Pink -> Hot Pink
    sunset:
      "bg-gradient-to-tr from-[#FFE600] via-[#FF5E7E] to-[#FF3366] dark:from-[#211E00] dark:via-[#14060F] dark:to-[#2B0314]",

    // 3. Zine: Gritty 90s underground newsprint paper with soft yellow & pink bleed
    zine:
      "bg-gradient-to-br from-[#FFFDE6] via-[#FFEBF0] to-[#FDFBF7] dark:from-[#180A12] dark:via-[#0A0A0A] dark:to-[#161504]",

    // 4. Asphalt: Pure dark brutal street race asphalt
    asphalt:
      "bg-gradient-to-br from-[#0A0A0A] via-[#1F0714] to-[#1C1A00] text-[#FDFBF7]",
  };

  const opacityMap = {
    subtle: "opacity-30",
    medium: "opacity-45",
    heavy: "opacity-60",
  };

  return (
    <div
      className={`relative min-h-screen transition-colors duration-150 ${variantGradients[variant]} ${className}`}
      {...props}
    >
      {/* SVG Noise / Film Grain Layer */}
      <svg
        className={`pointer-events-none ${
          fixedNoise ? "fixed" : "absolute"
        } inset-0 h-full w-full ${opacityMap[intensity]} mix-blend-overlay z-[1]`}
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <filter id={filterId} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${filterId})`} />
      </svg>

      {/* Content Layer */}
      <div className="relative z-10 w-full min-h-screen flex flex-col">
        {children}
      </div>
    </div>
  );
};
