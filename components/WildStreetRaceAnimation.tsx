"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import anime from "animejs";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";

export const WildStreetRaceAnimation: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const needleRef = useRef<SVGGElement>(null);
  const activeArcRef = useRef<SVGPathElement>(null);
  const gearRef = useRef<SVGSVGElement>(null);
  const gearSmallRef = useRef<SVGSVGElement>(null);
  const skidPathRef1 = useRef<SVGPathElement>(null);
  const skidPathRef2 = useRef<SVGPathElement>(null);
  const speedometerValRef = useRef<{ speed: number }>({ speed: 0 });
  const speedDisplayRef = useRef<HTMLSpanElement>(null);
  const statusBadgeRef = useRef<HTMLSpanElement>(null);
  const cadenceDisplayRef = useRef<HTMLDivElement>(null);
  const powerDisplayRef = useRef<HTMLDivElement>(null);
  const particlesContainerRef = useRef<HTMLDivElement>(null);

  const [currentSpeed, setCurrentSpeed] = useState<number>(0);
  const [hasScrolledIn, setHasScrolledIn] = useState<boolean>(false);

  const isAnimating = useRef<boolean>(false);
  const gearAnim = useRef<anime.AnimeInstance | null>(null);

  // MATHEMATICALLY PRECISE TACHOMETER CALIBRATION
  // Center: (100, 90), Radius: 60, Sweep: 270 deg (from 135 deg to 405 deg)
  // Total Arc Length = 60 * 1.5 * PI = 282.743
  const ARC_LENGTH = 282.74;

  const getNeedleAngle = (spd: number) => {
    const clamped = Math.max(0, Math.min(100, spd));
    // At 0 km/h: -135deg (points at 0 mark)
    // At 50 km/h: 0deg (points straight up)
    // At 100 km/h: +135deg (points at 100 mark)
    return -135 + (clamped / 100) * 270;
  };

  const getStatusText = (spd: number) => {
    if (spd >= 75) return "🔥 NITRO OVERDRIVE";
    if (spd >= 45) return "⚡ HIGH SPRINT";
    if (spd >= 15) return "CRUISE PACE";
    return "IDLE // READY";
  };

  // MASTER COMBINED ANIMATION: NITRO SPRINT + 180° SKID BURST + TYPOGRAPHIC GLITCH
  const triggerMasterSprintCombo = useCallback(() => {
    if (isAnimating.current) return;
    isAnimating.current = true;

    // 1. TYPOGRAPHIC GLITCH SCATTER & SNAP (Smoothed and slowed down)
    if (textRef.current) {
      const letters = textRef.current.querySelectorAll(".glitch-letter");
      anime.timeline()
        .add({
          targets: letters,
          translateX: () => anime.random(-100, 100),
          translateY: () => anime.random(-65, 65),
          rotate: () => anime.random(-180, 180),
          scale: () => anime.random(0.6, 1.8),
          color: () => ["#FF3366", "#E9FA00", "#FF6600", "#FFFFFF"][anime.random(0, 3)],
          opacity: [0.35, 1],
          duration: 550,
          easing: "easeOutQuad",
          delay: anime.stagger(28, { from: "center" }),
        })
        .add({
          targets: letters,
          translateX: 0,
          translateY: 0,
          rotate: 0,
          scale: 1,
          color: "#E9FA00",
          duration: 1200,
          easing: "easeOutElastic(1.1, 0.45)",
          delay: anime.stagger(30, { from: "center" }),
        });
    }

    // Container Screen Rumble
    if (containerRef.current) {
      anime({
        targets: containerRef.current,
        translateX: [-10, 10, -6, 6, -3, 3, 0],
        translateY: [-6, 6, -3, 3, 0],
        duration: 550,
        easing: "easeInOutSine",
      });
    }

    // 2. 180° SKID BURST ON SPOKE CARDS WITH SMOOTH ELASTIC SNAP-BACK
    if (cardsRef.current) {
      const cards = cardsRef.current.querySelectorAll(".spoke-floating-card");
      anime.timeline()
        .add({
          targets: cards,
          rotateY: () => anime.random(-90, 90),
          rotateZ: () => anime.random(-18, 18),
          translateY: () => anime.random(-28, 28),
          translateX: () => anime.random(-22, 22),
          scale: [1, 1.18],
          duration: 650,
          easing: "easeOutQuad",
          delay: anime.stagger(50),
        })
        .add({
          targets: cards,
          rotateY: 0,
          rotateZ: 0,
          translateX: 0,
          translateY: 0,
          scale: 1,
          duration: 1100,
          easing: "easeOutElastic(1.15, 0.5)",
          delay: anime.stagger(35),
        });
    }

    if (skidPathRef1.current && skidPathRef2.current) {
      anime({
        targets: [skidPathRef1.current, skidPathRef2.current],
        strokeDashoffset: [anime.setDashoffset, 0],
        duration: 1600,
        easing: "easeOutQuad",
      });
    }

    // 3. PRECISE NITRO TACHOMETER SPRINT (SURGE TO 88 KM/H, THEN CRUISE AT 48 KM/H)
    speedometerValRef.current.speed = 0;
    anime({
      targets: speedometerValRef.current,
      speed: 88,
      round: 1,
      duration: 1800,
      easing: "easeOutCubic",
      update: () => {
        const val = Math.floor(speedometerValRef.current.speed);
        const angle = getNeedleAngle(val);
        const arcOffset = ARC_LENGTH - (val / 100) * ARC_LENGTH;

        if (speedDisplayRef.current) speedDisplayRef.current.innerText = String(val);
        if (statusBadgeRef.current) statusBadgeRef.current.innerText = getStatusText(val);
        if (needleRef.current) needleRef.current.setAttribute("transform", `rotate(${angle} 100 90)`);
        if (activeArcRef.current) activeArcRef.current.style.strokeDashoffset = String(arcOffset);
        if (cadenceDisplayRef.current) cadenceDisplayRef.current.innerText = `${Math.round(val * 2.1)} RPM`;
        if (powerDisplayRef.current) powerDisplayRef.current.innerText = `${Math.round(val * 10.5)}W`;

        setCurrentSpeed(val);
      },
      complete: () => {
        anime({
          targets: speedometerValRef.current,
          speed: 48,
          round: 1,
          duration: 1300,
          easing: "easeInOutQuad",
          update: () => {
            const val = Math.floor(speedometerValRef.current.speed);
            const angle = getNeedleAngle(val);
            const arcOffset = ARC_LENGTH - (val / 100) * ARC_LENGTH;

            if (speedDisplayRef.current) speedDisplayRef.current.innerText = String(val);
            if (statusBadgeRef.current) statusBadgeRef.current.innerText = getStatusText(val);
            if (needleRef.current) needleRef.current.setAttribute("transform", `rotate(${angle} 100 90)`);
            if (activeArcRef.current) activeArcRef.current.style.strokeDashoffset = String(arcOffset);
            if (cadenceDisplayRef.current) cadenceDisplayRef.current.innerText = `${Math.round(val * 2.1)} RPM`;
            if (powerDisplayRef.current) powerDisplayRef.current.innerText = `${Math.round(val * 10.5)}W`;

            setCurrentSpeed(val);
          },
          complete: () => {
            isAnimating.current = false;
          },
        });
      },
    });

    // Turbo spin on chainrings
    if (gearRef.current) {
      anime({
        targets: gearRef.current,
        rotate: "+=1800",
        duration: 1800,
        easing: "easeOutQuart",
      });
    }

    // Spark Particles Burst
    createParticleBurst(40);
  }, []);

  // Particle burst generator (Alleycat colors: Yellow, Hot Pink, Orange, White - zero blue)
  const createParticleBurst = (count: number) => {
    if (!particlesContainerRef.current) return;
    const container = particlesContainerRef.current;

    for (let i = 0; i < count; i++) {
      const el = document.createElement("div");
      el.className = "absolute rounded-none pointer-events-none";
      const size = anime.random(5, 12);
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      el.style.backgroundColor = ["#FF3366", "#E9FA00", "#FF6600", "#FDFBF7", "#0A0A0A"][
        anime.random(0, 4)
      ];
      el.style.border = "1.5px solid #0A0A0A";
      el.style.left = `${anime.random(10, 90)}%`;
      el.style.top = `${anime.random(20, 85)}%`;
      container.appendChild(el);

      anime({
        targets: el,
        translateX: anime.random(-130, 130),
        translateY: anime.random(-130, 130),
        scale: [anime.random(1.2, 2.2), 0],
        rotate: anime.random(-360, 360),
        opacity: [1, 0],
        duration: anime.random(600, 1100),
        easing: "easeOutExpo",
        complete: () => el.remove(),
      });
    }
  };

  // TRIGGER ON SCROLL INTO VIEW (AUTOMATIC SPRINT REACTION)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Trigger combined master animation every time the arena comes into viewport!
            triggerMasterSprintCombo();
            setHasScrolledIn(true);
          }
        });
      },
      {
        threshold: 0.25,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [triggerMasterSprintCombo]);

  // Ambient chainring and skid track setup
  useEffect(() => {
    if (!gearRef.current || !gearSmallRef.current) return;

    gearAnim.current = anime({
      targets: [gearRef.current],
      rotate: 360,
      duration: 1600,
      easing: "linear",
      loop: true,
    });

    anime({
      targets: [gearSmallRef.current],
      rotate: -360,
      duration: 800,
      easing: "linear",
      loop: true,
    });

    if (skidPathRef1.current && skidPathRef2.current) {
      anime.set([skidPathRef1.current, skidPathRef2.current], {
        strokeDashoffset: anime.setDashoffset,
      });
    }

    return () => {
      gearAnim.current?.pause();
    };
  }, []);

  // Title words guaranteed to never break words awkwardly
  const titleWords = [
    { text: "KHATULISTIWA", color: "text-[#E9FA00]" },
    { text: "ALLEYCAT", color: "text-[#FDFBF7]" },
    { text: "2026", color: "text-[#FF3366]" },
  ];

  return (
    <section className="relative px-4 py-16 max-w-7xl mx-auto overflow-hidden">
      {/* SECTION HEADER */}
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <Badge variant="pink" size="md">
              ANIME.JS CLIENT-SIDE CHAOS ENGINE
            </Badge>
            <Badge variant="yellow" size="md">
              AUTO-TRIGGER ON SCROLL
            </Badge>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl md:text-6xl uppercase tracking-tighter leading-none text-[#0A0A0A] dark:text-[#FDFBF7]">
            ARENA BALAP LIAR // ANIME.JS
          </h2>
          <p className="font-mono text-xs sm:text-sm font-bold text-[#555] dark:text-[#AAA] mt-1">
            Simulasi terpadu: akselerasi nitro 88 km/h, 180° brakeless skid burst, dan kinetic typographic scatter.
          </p>
        </div>
      </div>

      {/* MAIN INTERACTIVE CHAOS ARENA CONTAINER */}
      <div
        ref={containerRef}
        onClick={triggerMasterSprintCombo}
        className="relative bg-[#0A0A0A] text-[#FDFBF7] border-5 border-[#0A0A0A] dark:border-[#FDFBF7] p-6 sm:p-8 md:p-10 shadow-[12px_12px_0px_#E9FA00] dark:shadow-[12px_12px_0px_#FF3366] overflow-hidden select-none cursor-pointer min-h-[500px] flex flex-col justify-between"
      >
        {/* Background Skid Tracks (Burn onto asphalt on sprint) */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none opacity-40 z-0"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            ref={skidPathRef1}
            d="M -50 120 Q 200 40 450 180 T 900 140 T 1300 280"
            fill="none"
            stroke="#FF3366"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray="8 12"
          />
          <path
            ref={skidPathRef2}
            d="M -30 140 Q 220 60 470 200 T 920 160 T 1320 300"
            fill="none"
            stroke="#E9FA00"
            strokeWidth="10"
            strokeLinecap="round"
          />
        </svg>

        {/* Chainring Watermarks */}
        <div className="absolute -right-16 -top-16 opacity-20 pointer-events-none z-0">
          <svg
            ref={gearRef}
            width="320"
            height="320"
            viewBox="0 0 100 100"
            className="text-[#E9FA00] fill-current"
          >
            <circle cx="50" cy="50" r="40" stroke="#E9FA00" strokeWidth="6" fill="none" strokeDasharray="6 3" />
            <circle cx="50" cy="50" r="24" stroke="#E9FA00" strokeWidth="4" fill="none" />
            <circle cx="50" cy="50" r="10" fill="#E9FA00" />
            <line x1="50" y1="10" x2="50" y2="90" stroke="#E9FA00" strokeWidth="4" />
            <line x1="10" y1="50" x2="90" y2="50" stroke="#E9FA00" strokeWidth="4" />
          </svg>
        </div>

        <div className="absolute right-40 top-36 opacity-30 pointer-events-none z-0">
          <svg
            ref={gearSmallRef}
            width="140"
            height="140"
            viewBox="0 0 100 100"
            className="text-[#FF3366] fill-current"
          >
            <circle cx="50" cy="50" r="35" stroke="#FF3366" strokeWidth="8" fill="none" strokeDasharray="8 4" />
            <circle cx="50" cy="50" r="15" fill="#FF3366" />
          </svg>
        </div>

        {/* Spark Particle Container */}
        <div ref={particlesContainerRef} className="absolute inset-0 pointer-events-none z-30" />

        {/* CENTERPIECE: KINETIC TYPOGRAPHY + MATHEMATICALLY PRECISE TACHOMETER */}
        <div className="relative z-10 my-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Intact Kinetic Typography */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="inline-block self-start bg-[#E9FA00] text-[#0A0A0A] font-mono text-xs font-black px-2 py-0.5 mb-3 border-2 border-[#0A0A0A]">
              KINETIC ELASTIC DISPLACEMENT ENGINE
            </div>

            {/* Split headline letters wrapped cleanly by word so "ALLEYCAT" NEVER breaks mid-word */}
            <div
              ref={textRef}
              className="font-display font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl uppercase tracking-tighter leading-[0.9] flex flex-wrap items-baseline gap-y-2"
            >
              {titleWords.map((wordObj, wIdx) => (
                <span key={wIdx} className={`inline-block whitespace-nowrap mr-3 sm:mr-4 ${wordObj.color}`}>
                  {wordObj.text.split("").map((char, cIdx) => (
                    <span
                      key={cIdx}
                      className="glitch-letter inline-block transition-transform"
                    >
                      {char}
                    </span>
                  ))}
                </span>
              ))}
            </div>

            <p className="font-mono text-xs sm:text-sm font-bold text-[#AAA] mt-4 max-w-xl">
              Simulasi dinamis akselerasi sprint balap sepeda fixed-gear malam hari di garis Khatulistiwa, Pontianak.
            </p>

            <div className="mt-5 flex items-center gap-3 font-mono text-xs font-bold text-[#E9FA00]">
              <span className="bg-[#141414] border-2 border-[#333] px-3 py-1 text-[11px]">
                🏁 42.0 KM PONTIANAK SPEEDWAY
              </span>
              <span className="bg-[#141414] border-2 border-[#333] px-3 py-1 text-[11px] text-[#FF3366]">
                🛑 BRAKELESS PURITY
              </span>
            </div>
          </div>

          {/* Right Column: High-Precision Mathematically-Calibrated Tachometer */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[320px] bg-[#141414] border-4 border-[#FDFBF7] p-5 shadow-[8px_8px_0px_#E9FA00] flex flex-col items-center text-center">
              
              {/* Header */}
              <div className="w-full flex items-center justify-between border-b-2 border-[#2A2A2A] pb-2 mb-2">
                <span className="font-mono text-[10px] font-black uppercase text-[#FF3366] tracking-wider flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#FF3366] animate-pulse" />
                  PRECISION TACHOMETER
                </span>
                <span className="font-mono text-[10px] font-bold text-[#888]">
                  49T x 15T RATIO
                </span>
              </div>

              {/* Exact Geometry SVG Dial */}
              <div className="relative w-56 h-44 my-1 flex items-center justify-center">
                <svg viewBox="0 0 200 160" className="w-full h-full overflow-visible">
                  {/* Background Base Arc: 0 to 80 km/h (Normal Gray Track, R=60) */}
                  <path
                    d="M 57.57 132.43 A 60 60 0 1 1 159.26 80.61"
                    fill="none"
                    stroke="#222222"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />

                  {/* Redline Danger Zone: 80 to 100 km/h (Flush on exact same R=60 circle, meets at 159.26, 80.61) */}
                  <path
                    d="M 159.26 80.61 A 60 60 0 0 1 142.43 132.43"
                    fill="none"
                    stroke="#FF3366"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />

                  {/* Active Electric Yellow Arc (Synchronized precisely to needle and speed) */}
                  <path
                    ref={activeArcRef}
                    d="M 57.57 132.43 A 60 60 0 1 1 142.43 132.43"
                    fill="none"
                    stroke="#E9FA00"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={ARC_LENGTH}
                    strokeDashoffset={ARC_LENGTH - (currentSpeed / 100) * ARC_LENGTH}
                  />

                  {/* Exact Calibrated Tick Marks & Number Labels */}
                  {/* 0 km/h */}
                  <line x1="59.0" y1="131.0" x2="53.3" y2="136.7" stroke="#777" strokeWidth="2" />
                  <text x="44" y="146" fill="#888" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">0</text>

                  {/* 20 km/h */}
                  <line x1="42.7" y1="80.9" x2="34.8" y2="79.7" stroke="#888" strokeWidth="2" />
                  <text x="24" y="84" fill="#AAA" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">20</text>

                  {/* 40 km/h */}
                  <line x1="73.7" y1="38.3" x2="70.0" y2="31.2" stroke="#AAA" strokeWidth="2" />
                  <text x="64" y="24" fill="#AAA" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">40</text>

                  {/* 60 km/h */}
                  <line x1="126.3" y1="38.3" x2="130.0" y2="31.2" stroke="#E9FA00" strokeWidth="2" />
                  <text x="136" y="24" fill="#E9FA00" fontSize="11" fontFamily="monospace" fontWeight="bold" textAnchor="middle">60</text>

                  {/* 80 km/h (Redline Start) */}
                  <line x1="157.3" y1="80.9" x2="165.2" y2="79.7" stroke="#FF6600" strokeWidth="2.5" />
                  <text x="176" y="84" fill="#FF8800" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">80</text>

                  {/* 100 km/h */}
                  <line x1="141.0" y1="131.0" x2="146.7" y2="136.7" stroke="#FF3366" strokeWidth="2.5" />
                  <text x="156" y="146" fill="#FF3366" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">100</text>

                  {/* Precision Needle Pivoted Mathematically at (100, 90) */}
                  <g ref={needleRef} transform={`rotate(${getNeedleAngle(currentSpeed)} 100 90)`}>
                    {/* Tapered Needle Blade */}
                    <polygon
                      points="98,90 99.5,28 100.5,28 102,90"
                      fill="#FF3366"
                      stroke="#FF3366"
                      strokeWidth="1"
                    />
                    {/* Pivot Hub */}
                    <circle cx="100" cy="90" r="9" fill="#E9FA00" stroke="#0A0A0A" strokeWidth="3" />
                    <circle cx="100" cy="90" r="3.5" fill="#0A0A0A" />
                  </g>
                </svg>

                {/* Digital Speedometer Readout in Center */}
                <div className="absolute bottom-2 flex flex-col items-center pointer-events-none">
                  <div className="flex items-baseline gap-1">
                    <span
                      ref={speedDisplayRef}
                      className="font-display font-black text-4xl text-[#E9FA00] leading-none tabular-nums"
                    >
                      {currentSpeed}
                    </span>
                    <span className="font-mono text-xs font-black text-[#AAA]">KM/H</span>
                  </div>
                </div>
              </div>

              {/* Dynamic Status Pill */}
              <div className="mt-1">
                <span
                  ref={statusBadgeRef}
                  className="font-mono text-[10px] font-black uppercase px-2.5 py-0.5 bg-[#0A0A0A] text-[#E9FA00] border border-[#333] inline-block tracking-wider"
                >
                  {getStatusText(currentSpeed)}
                </span>
              </div>

              {/* Dynamic Telemetry Metrics Bar */}
              <div className="w-full border-t-2 border-[#2A2A2A] pt-2.5 mt-3 grid grid-cols-3 gap-1 font-mono text-[10px] font-bold">
                <div className="text-left">
                  <div className="text-[9px] text-[#777]">RATIO</div>
                  <div className="text-[#FDFBF7]">49x15</div>
                </div>
                <div>
                  <div className="text-[9px] text-[#777]">CADENCE</div>
                  <div ref={cadenceDisplayRef} className="text-[#E9FA00] tabular-nums">
                    {currentSpeed > 0 ? Math.round(currentSpeed * 2.1) : 0} RPM
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[9px] text-[#777]">POWER</div>
                  <div ref={powerDisplayRef} className="text-[#FF3366] tabular-nums">
                    {currentSpeed > 0 ? Math.round(currentSpeed * 10.5) : 0}W
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* 180° ROTATIONAL SKID BURST SPOKE CARDS (Zero Blue: Orange replaced blue) */}
        <div
          ref={cardsRef}
          className="relative z-10 py-3 grid grid-cols-3 sm:grid-cols-6 gap-3"
        >
          {[
            { num: 7, name: "BAYU", color: "bg-[#E9FA00] text-[#0A0A0A]" },
            { num: 13, name: "ARYA", color: "bg-[#FFFFFF] text-[#0A0A0A]" },
            { num: 19, name: "REZA", color: "bg-[#FF3366] text-[#FDFBF7]" },
            { num: 22, name: "DINDA", color: "bg-[#FF6600] text-[#FFFFFF]" }, // STREET ORANGE (NO BLUE)
            { num: 33, name: "FAHRI", color: "bg-[#E9FA00] text-[#0A0A0A]" },
            { num: 42, name: "BIMA", color: "bg-[#FFFFFF] text-[#0A0A0A]" },
          ].map((card) => (
            <div
              key={card.num}
              className={`
                spoke-floating-card p-3 border-3 border-[#0A0A0A] shadow-[4px_4px_0px_#0A0A0A]
                ${card.color} transform transition-shadow cursor-grab active:cursor-grabbing text-center
              `}
            >
              <div className="font-mono text-[9px] font-black uppercase">SPOKE</div>
              <div className="font-display font-black text-2xl leading-none my-0.5">
                #{String(card.num).padStart(2, "0")}
              </div>
              <div className="font-mono text-[10px] font-bold truncate">
                {card.name}
              </div>
            </div>
          ))}
        </div>

        {/* BOTTOM TELEMETRY FOOTER */}
        <div className="relative z-10 mt-5 pt-3 border-t-2 border-[#262626] flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
          <div className="flex items-center gap-2 text-[#888]">
            <span className="w-2 h-2 rounded-full bg-[#E9FA00] animate-ping" />
            <span className="font-bold text-[#AAA]">KINETIC STREET RACE SIMULATION // AUTO-TRIGGER ON SCROLL</span>
          </div>

          <div className="text-[11px] font-bold text-[#E9FA00] hidden sm:block">
            TAP AREA ARENA UNTUK MEMICU SPRINT ULANG
          </div>
        </div>

      </div>
    </section>
  );
};
