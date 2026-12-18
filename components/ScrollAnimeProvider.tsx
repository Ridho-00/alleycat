"use client";

import React, { useEffect, useRef, useState } from "react";
import anime from "animejs";

interface ScrollAnimeProviderProps {
  children: React.ReactNode;
}

export const ScrollAnimeProvider: React.FC<ScrollAnimeProviderProps> = ({ children }) => {
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [scrollSpeedKmH, setScrollSpeedKmH] = useState<number>(0);
  const [isSprinting, setIsSprinting] = useState<boolean>(false);
  const [showHud, setShowHud] = useState<boolean>(true);

  const cogRef = useRef<SVGSVGElement>(null);
  const cogAngle = useRef<number>(0);
  const lastScrollY = useRef<number>(0);
  const lastTimestamp = useRef<number>(Date.now());
  const scrollDirection = useRef<"down" | "up">("down");
  const isTicking = useRef<boolean>(false);
  const activeSparksCount = useRef<number>(0);

  useEffect(() => {
    // Set initial scroll direction based on window position
    lastScrollY.current = window.scrollY;

    // 1. BIDIRECTIONAL, CONTINUOUSLY-REPEATING INTERSECTION OBSERVER
    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        const target = entry.target as HTMLElement;
        const animType = target.getAttribute("data-anime-scroll");
        const dir = scrollDirection.current;

        if (entry.isIntersecting) {
          // Cancel any ongoing animations on target and its children
          anime.remove(target);
          if (animType === "stagger-cards") {
            anime.remove(target.children);
          }

          // Trigger smooth responsive entrance based on scroll direction
          if (animType === "stamp") {
            anime({
              targets: target,
              scale: [0.88, 1],
              rotate: dir === "down" ? [5, 0] : [-5, 0],
              translateY: dir === "down" ? [35, 0] : [-35, 0],
              opacity: [0, 1],
              duration: 480,
              easing: "easeOutBack(1.4)",
            });
          } else if (animType === "stagger-cards") {
            const children = target.children;
            anime({
              targets: children,
              translateY: dir === "down" ? [35, 0] : [-35, 0],
              rotateZ: () => (dir === "down" ? anime.random(-2.5, 2.5) : anime.random(-1.5, 1.5)),
              opacity: [0, 1],
              delay: anime.stagger(45, { start: 20 }),
              duration: 480,
              easing: "easeOutCubic",
            });
          } else if (animType === "slide-right") {
            anime({
              targets: target,
              translateX: [-50, 0],
              translateY: dir === "down" ? [20, 0] : [-20, 0],
              opacity: [0, 1],
              duration: 450,
              easing: "easeOutQuart",
            });
          } else if (animType === "slide-left") {
            anime({
              targets: target,
              translateX: [50, 0],
              translateY: dir === "down" ? [20, 0] : [-20, 0],
              opacity: [0, 1],
              duration: 450,
              easing: "easeOutQuart",
            });
          } else {
            // Default Neobrutalist reveal
            anime({
              targets: target,
              translateY: dir === "down" ? [30, 0] : [-30, 0],
              opacity: [0, 1],
              duration: 420,
              easing: "easeOutCubic",
            });
          }
        } else {
          // When leaving viewport, cancel in-flight animations so they are ready for the next scroll
          anime.remove(target);
          if (animType === "stagger-cards") {
            anime.remove(target.children);
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: [0, 0.08],
      rootMargin: "40px 0px -20px 0px",
    });

    const animElements = document.querySelectorAll("[data-anime-scroll]");
    animElements.forEach((el) => observer.observe(el));

    // 2. ULTRA-SMOOTH RAF-THROTTLED SCROLL LISTENER
    const handleScrollTick = () => {
      const currentY = window.scrollY;
      const currentTimestamp = Date.now();

      // Track scroll direction precisely (down vs up)
      if (currentY > lastScrollY.current + 2) {
        scrollDirection.current = "down";
      } else if (currentY < lastScrollY.current - 2) {
        scrollDirection.current = "up";
      }

      // Calculate document scroll progress
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (currentY / docHeight) * 100 : 0;
      setScrollProgress(progress);

      // Calculate scroll speed
      const deltaY = Math.abs(currentY - lastScrollY.current);
      const deltaTime = Math.max(1, currentTimestamp - lastTimestamp.current);
      const velocity = (deltaY / deltaTime) * 55;
      const calculatedSpeed = Math.min(95, Math.round(velocity));

      setScrollSpeedKmH(calculatedSpeed);
      setIsSprinting(calculatedSpeed > 35);

      // Hardware-accelerated direct transform for fixed cog (60/120 FPS buttery smooth)
      cogAngle.current += deltaY * 0.75;
      if (cogRef.current) {
        cogRef.current.style.transform = `rotate(${cogAngle.current}deg)`;
      }

      // Sparks when sprinting fast (limited to 4 active max, strict Alleycat colors: Yellow, Hot Pink, Orange)
      if (calculatedSpeed > 50 && activeSparksCount.current < 4 && Math.random() > 0.6) {
        spawnScrollSparks();
      }

      lastScrollY.current = currentY;
      lastTimestamp.current = currentTimestamp;
    };

    const handleScroll = () => {
      if (!isTicking.current) {
        window.requestAnimationFrame(() => {
          handleScrollTick();
          isTicking.current = false;
        });
        isTicking.current = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    // Smooth decay for speedometer
    const decayInterval = setInterval(() => {
      setScrollSpeedKmH((prev) => (prev <= 0 ? 0 : Math.max(0, prev - 3)));
    }, 120);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      clearInterval(decayInterval);
    };
  }, []);

  const spawnScrollSparks = () => {
    activeSparksCount.current += 1;
    const spark = document.createElement("div");
    spark.className = "fixed pointer-events-none z-50";
    spark.style.width = "7px";
    spark.style.height = "7px";
    // Alleycat colors only: Electric Yellow, Hot Pink, Street Orange (NO BLUE)
    spark.style.backgroundColor = ["#E9FA00", "#FF3366", "#FF6600"][anime.random(0, 2)];
    spark.style.border = "2px solid #0A0A0A";
    spark.style.right = `${anime.random(20, 110)}px`;
    spark.style.bottom = `${anime.random(20, 75)}px`;
    document.body.appendChild(spark);

    anime({
      targets: spark,
      translateX: anime.random(-50, 50),
      translateY: anime.random(-80, -20),
      scale: [1, 0],
      rotate: anime.random(-180, 180),
      duration: 500,
      easing: "easeOutExpo",
      complete: () => {
        spark.remove();
        activeSparksCount.current = Math.max(0, activeSparksCount.current - 1);
      },
    });
  };

  const scrollToTopElastic = () => {
    const scrollObj = { y: window.scrollY };
    anime({
      targets: scrollObj,
      y: 0,
      duration: 850,
      easing: "easeInOutCubic",
      update: () => {
        window.scrollTo(0, scrollObj.y);
      },
    });
  };

  // Convert scroll percentage to 42km race distance
  const currentKm = ((scrollProgress / 100) * 42).toFixed(1);

  return (
    <>
      {children}

      {/* TOP SCROLL PROGRESS BAR (NEOBRUTALIST NEO-NEON STRIP) */}
      <div className="fixed top-0 left-0 right-0 h-1.5 z-50 pointer-events-none bg-[#0A0A0A] border-b border-[#0A0A0A]">
        <div
          className="h-full bg-[#E9FA00] transition-all duration-75 shadow-[0px_0px_8px_#E9FA00]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* FLOATING STREET RACE SCROLL SPEEDOMETER HUD */}
      {showHud && (
        <div className="fixed bottom-3 right-3 z-50 flex items-center pointer-events-auto">
          {/* Main Mini Speedometer Dock (Strict Fixed Dimensions: w-[214px] h-[48px]) */}
          <div className="w-[214px] h-[48px] box-border bg-[#FFFFFF] dark:bg-[#161616] text-[#0A0A0A] dark:text-[#FDFBF7] border-3 border-[#0A0A0A] dark:border-[#FDFBF7] px-2 py-1 shadow-[3px_3px_0px_#0A0A0A] dark:shadow-[3px_3px_0px_#E9FA00] flex items-center justify-between select-none shrink-0 overflow-hidden">
            {/* Spinning Fixed Cog (Fixed 28x28) */}
            <div className="relative w-7 h-7 flex items-center justify-center shrink-0">
              <svg
                ref={cogRef}
                width="28"
                height="28"
                viewBox="0 0 100 100"
                style={{ willChange: "transform" }}
                className={`transition-colors duration-150 ${
                  isSprinting ? "text-[#FF3366]" : "text-[#E9FA00]"
                }`}
              >
                <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="14" fill="none" strokeDasharray="14 8" />
                <circle cx="50" cy="50" r="16" fill="currentColor" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center font-mono text-[8px] font-black text-[#0A0A0A] dark:text-[#FDFBF7] tabular-nums">
                {scrollSpeedKmH}
              </div>
            </div>

            {/* Info Metrics (Fixed 105px Width) */}
            <div className="w-[105px] shrink-0 font-mono text-left leading-none px-1 overflow-hidden">
              <div className="flex items-center justify-between text-[9px] leading-tight mb-1">
                <div className="flex items-center gap-1 shrink-0">
                  <span
                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                      isSprinting ? "bg-[#FF3366] animate-ping" : "bg-[#E9FA00]"
                    }`}
                  />
                  <span className="font-black uppercase tracking-wider text-[#555] dark:text-[#AAA]">
                    {isSprinting ? "SPRINT" : "CRUISE"}
                  </span>
                </div>
                <span className="text-[#FF3366] font-black tabular-nums text-right shrink-0">
                  {String(scrollSpeedKmH).padStart(2, "0")} KM/H
                </span>
              </div>
              <div className="font-display font-black text-xs tracking-tight text-[#0A0A0A] dark:text-[#FDFBF7] tabular-nums truncate">
                {currentKm} <span className="text-[9px] font-mono text-[#888] font-normal">/ 42 KM</span>
              </div>
            </div>

            {/* Quick Scroll To Top Button (Fixed 48px Width) */}
            <button
              type="button"
              onClick={scrollToTopElastic}
              title="Kembali ke atas (Start)"
              className="w-[48px] h-7 bg-[#E9FA00] text-[#0A0A0A] border-2 border-[#0A0A0A] font-mono text-[10px] font-black shadow-[2px_2px_0px_#0A0A0A] hover:bg-[#FF3366] hover:text-[#FFF] active:translate-x-0.5 active:translate-y-0.5 cursor-pointer shrink-0 flex items-center justify-center gap-0.5"
            >
              ▲ TOP
            </button>
          </div>
        </div>
      )}
    </>
  );
};
