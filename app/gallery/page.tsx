"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/ui/Navbar";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { CautionTape } from "@/components/ui/CautionTape";

interface PolaroidPhoto {
  id: string;
  src: string;
  title: string;
  location: string;
  time: string;
  rider: string;
  initialRotate: number;
  initialX: number;
  initialY: number;
  tapeColor: "yellow" | "pink" | "blue" | "black";
}

const INITIAL_PHOTOS: PolaroidPhoto[] = [
  {
    id: "p-1",
    src: "/rider-photos/rider-1.svg",
    title: "RAW STREET SKID",
    location: "SIANTAN UTARA // HQ TUGU KHATULISTIWA",
    time: "02:14 AM WIB",
    rider: "Bayu 'Rocket' Nugroho #007",
    initialRotate: -6,
    initialX: -15,
    initialY: 10,
    tapeColor: "yellow",
  },
  {
    id: "p-2",
    src: "/rider-photos/rider-2.svg",
    title: "MIDNIGHT SPRINT",
    location: "CP 1 - JEMBATAN KAPUAS I",
    time: "02:48 AM WIB",
    rider: "Arya Saputra #013 vs Gilang #008",
    initialRotate: 5,
    initialX: 30,
    initialY: -20,
    tapeColor: "pink",
  },
  {
    id: "p-3",
    src: "/rider-photos/rider-3.svg",
    title: "SPOKE CARD MACRO",
    location: "SPOKE CARD #07 // FIXED OPEN",
    time: "02:00 AM WIB",
    rider: "Tarpaulin Manifest Verified",
    initialRotate: -4,
    initialX: -35,
    initialY: 25,
    tapeColor: "blue",
  },
  {
    id: "p-4",
    src: "/rider-photos/rider-4.svg",
    title: "FINISH LINE PODIUM",
    location: "FINISH / PODIUM - TUGU DIGULIS UNTAN",
    time: "03:22 AM WIB",
    rider: "Crowd Roar & Trophy Lift",
    initialRotate: 8,
    initialX: 20,
    initialY: 40,
    tapeColor: "yellow",
  },
  {
    id: "p-5",
    src: "/rider-photos/rider-5.svg",
    title: "WATERFRONT SPRINT",
    location: "CP 2 - WATERFRONT TAMAN ALUN KAPUAS",
    time: "02:29 AM WIB",
    rider: "Dinda Maharani #022 (Women Open)",
    initialRotate: -7,
    initialX: -40,
    initialY: -30,
    tapeColor: "pink",
  },
  {
    id: "p-6",
    src: "/rider-photos/rider-6.svg",
    title: "MIDNIGHT KOPI PITSTOP",
    location: "CP 4 - WARKOP PASAR FLAMBOYAN",
    time: "02:59 AM WIB",
    rider: "Bima Anandita #042 Refreshment",
    initialRotate: 3,
    initialX: 10,
    initialY: -10,
    tapeColor: "yellow",
  },
  {
    id: "p-7",
    src: "/rider-photos/rider-7.svg",
    title: "TYRE SHRED SKID PATCH",
    location: "CP 4 - PASAR TENGAH SLICK ASPHALT",
    time: "02:20 AM WIB",
    rider: "Bald Tyre Thread Exposed",
    initialRotate: -9,
    initialX: 45,
    initialY: 15,
    tapeColor: "black",
  },
  {
    id: "p-8",
    src: "/rider-photos/rider-8.svg",
    title: "RAIN CRASH & RECOVERY",
    location: "CP 3 - KERATON KADRIAH BETING",
    time: "02:40 AM WIB",
    rider: "Reza Ramadhan #019 (Tracklocross)",
    initialRotate: 6,
    initialX: -20,
    initialY: 30,
    tapeColor: "blue",
  },
];

const tapeColors = {
  yellow: "bg-[#E9FA00] text-[#0A0A0A]",
  pink: "bg-[#FF3366] text-[#FDFBF7]",
  blue: "bg-[#4D9FFF] text-[#0A0A0A]",
  black: "bg-[#0A0A0A] text-[#E9FA00]",
};

export default function GalleryPage() {
  const [photos, setPhotos] = useState<PolaroidPhoto[]>(INITIAL_PHOTOS);
  const [activeZIndex, setActiveZIndex] = useState<Record<string, number>>({});
  const [topZ, setTopZ] = useState<number>(10);
  const [activeModalPhoto, setActiveModalPhoto] = useState<PolaroidPhoto | null>(null);
  const [viewMode, setViewMode] = useState<"canvas" | "grid">("canvas");
  const constraintsRef = useRef<HTMLDivElement>(null);

  // Bring photo to front on drag/click
  const bringToFront = (id: string) => {
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setActiveZIndex((prev) => ({
      ...prev,
      [id]: nextZ,
    }));
  };

  // Scramble / reshuffle positions
  const scramblePhotos = () => {
    setPhotos((prev) =>
      prev.map((p) => ({
        ...p,
        initialRotate: Math.floor(Math.random() * 24) - 12,
        initialX: Math.floor(Math.random() * 100) - 50,
        initialY: Math.floor(Math.random() * 80) - 40,
      }))
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF7] dark:bg-[#0A0A0A] text-[#0A0A0A] dark:text-[#FDFBF7] transition-colors duration-150 select-none">
      <Navbar />

      <main className="flex-grow">
        {/* HEADER SECTION */}
        <section className="px-4 pt-10 pb-6 max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b-4 border-[#0A0A0A] dark:border-[#FDFBF7] pb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="yellow" size="sm">
                  FITUR 04 // ARSIP JALANAN
                </Badge>
                <Badge variant="black" size="sm">
                  POLAROID PHYSICS // PONTIANAK
                </Badge>
              </div>
              <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tighter leading-none">
                ARSIP DOKUMENTASI LIAR
              </h1>
              <p className="font-mono text-xs sm:text-sm font-bold text-[#555] dark:text-[#AAAAAA] mt-1 max-w-2xl">
                Dokumentasi B/W ber-grain tinggi dari jalanan Pontianak. Seret, lempar, dan tumpuk foto polaroid sesukamu di atas meja aspal.
              </p>
            </div>

            {/* Controls Bar */}
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant={viewMode === "canvas" ? "yellow" : "white"}
                size="sm"
                onClick={() => setViewMode("canvas")}
              >
                🖐 MEJA DRAG POLAROID
              </Button>
              <Button
                variant={viewMode === "grid" ? "yellow" : "white"}
                size="sm"
                onClick={() => setViewMode("grid")}
              >
                ▦ GRID ZINE POSTER
              </Button>
              <Button
                variant="black"
                size="sm"
                onClick={scramblePhotos}
              >
                🎲 ACAK TUMPUKAN FOTO
              </Button>
            </div>
          </div>

          {/* Interactive Guide Banner */}
          <div className="mt-4 bg-[#E9FA00] text-[#0A0A0A] p-2.5 border-3 border-[#0A0A0A] dark:border-[#FDFBF7] shadow-[3px_3px_0px_#0A0A0A] dark:shadow-[3px_3px_0px_#E9FA00] flex flex-wrap items-center justify-between text-xs font-mono font-black gap-2">
            <div>
              👉 TIPS INTERAKSI: Klik & seret foto untuk melempar/menumpuk foto di layar. Klik tombol 🔍 untuk memperbesar foto.
            </div>
            <span className="text-[11px] bg-[#0A0A0A] text-[#E9FA00] px-2 py-0.5 border border-[#0A0A0A]">
              FRAMER-MOTION DRAG ELASTIC ACTIVE
            </span>
          </div>
        </section>

        {/* SECTION DIVIDER */}
        <CautionTape angle="flat" speed="slow" />

        {/* VIEW MODE 1: FREE DRAG CANVAS (MEJA BERANTAKAN POLAROID) */}
        {viewMode === "canvas" && (
          <section className="px-4 py-8 max-w-7xl mx-auto overflow-hidden">
            <div
              ref={constraintsRef}
              className="relative min-h-[950px] md:min-h-[1100px] w-full border-4 border-[#0A0A0A] dark:border-[#FDFBF7] bg-[#F4F0E8] dark:bg-[#121212] p-4 sm:p-8 shadow-[8px_8px_0px_#0A0A0A] dark:shadow-[8px_8px_0px_#E9FA00] overflow-hidden"
              style={{
                backgroundImage: `radial-gradient(#0A0A0A 1px, transparent 1px)`,
                backgroundSize: "24px 24px",
              }}
            >
              {/* Asphalt Ground Watermark */}
              <div className="absolute inset-0 flex items-center justify-center opacity-5 dark:opacity-10 pointer-events-none select-none">
                <span className="font-display font-black text-6xl sm:text-9xl uppercase tracking-tighter text-center">
                  KHATULISTIWA<br />RAW ARCHIVE
                </span>
              </div>

              {/* Draggable Polaroid Stack */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10 pointer-events-none">
                {photos.map((photo) => {
                  const z = activeZIndex[photo.id] || 1;

                  return (
                    <motion.div
                      key={photo.id}
                      drag
                      dragConstraints={constraintsRef}
                      dragElastic={0.2}
                      whileHover={{ scale: 1.05, cursor: "grab" }}
                      whileTap={{ scale: 0.98, cursor: "grabbing" }}
                      onDragStart={() => bringToFront(photo.id)}
                      onClick={() => bringToFront(photo.id)}
                      initial={{
                        rotate: photo.initialRotate,
                        x: photo.initialX,
                        y: photo.initialY,
                      }}
                      animate={{
                        rotate: photo.initialRotate,
                        x: photo.initialX,
                        y: photo.initialY,
                        zIndex: z,
                      }}
                      transition={{ type: "spring", stiffness: 200, damping: 18 }}
                      className="pointer-events-auto w-full max-w-[290px] mx-auto bg-[#FFFFFF] dark:bg-[#1A1A1A] border-4 border-[#0A0A0A] dark:border-[#FDFBF7] p-3 pt-4 pb-4 shadow-[8px_8px_0px_#0A0A0A] dark:shadow-[8px_8px_0px_#E9FA00] relative cursor-grab select-none"
                    >
                      {/* Duct Tape Piece at top */}
                      <div
                        className={`absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-0.5 text-[9px] font-mono font-black uppercase border-2 border-[#0A0A0A] shadow-[2px_2px_0px_#0A0A0A] rotate-[-2deg] ${tapeColors[photo.tapeColor]}`}
                      >
                        TAPE #{photo.id}
                      </div>

                      {/* Polaroid Image Area */}
                      <div className="relative aspect-square w-full border-2 border-[#0A0A0A] dark:border-[#FDFBF7] overflow-hidden bg-[#0A0A0A] mb-3">
                        <Image
                          src={photo.src}
                          alt={photo.title}
                          fill
                          className="object-cover pointer-events-none contrast-125"
                        />

                        {/* Expand Button */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveModalPhoto(photo);
                          }}
                          className="absolute bottom-2 right-2 p-1.5 bg-[#E9FA00] text-[#0A0A0A] font-mono font-black text-xs border-2 border-[#0A0A0A] shadow-[2px_2px_0px_#0A0A0A] hover:bg-[#FFFFFF] active:translate-x-0.5 active:translate-y-0.5"
                          title="Perbesar foto"
                        >
                          🔍 FULL
                        </button>
                      </div>

                      {/* Handwritten / Typewriter Polaroid Caption */}
                      <div className="border-t-2 border-dashed border-[#0A0A0A] dark:border-[#FDFBF7] pt-2">
                        <div className="font-display font-black text-base uppercase tracking-tight text-[#0A0A0A] dark:text-[#FDFBF7] truncate">
                          {photo.title}
                        </div>
                        <div className="font-mono text-[10px] font-bold text-[#FF3366] mt-0.5 truncate">
                          📍 {photo.location}
                        </div>
                        <div className="font-mono text-[9px] text-[#555] dark:text-[#AAAAAA] mt-1 flex items-center justify-between">
                          <span>{photo.rider}</span>
                          <span className="font-black">{photo.time}</span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* VIEW MODE 2: CLEAN GRID ZINE POSTER VIEW */}
        {viewMode === "grid" && (
          <section className="px-4 py-12 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {photos.map((photo) => (
                <div
                  key={photo.id}
                  className="bg-[#FFFFFF] dark:bg-[#1A1A1A] border-4 border-[#0A0A0A] dark:border-[#FDFBF7] p-4 shadow-[6px_6px_0px_#0A0A0A] dark:shadow-[6px_6px_0px_#E9FA00] flex flex-col justify-between group hover:-translate-y-1 transition-transform duration-100"
                >
                  <div>
                    <div className="relative aspect-square w-full border-3 border-[#0A0A0A] dark:border-[#FDFBF7] overflow-hidden bg-[#0A0A0A] mb-3">
                      <Image
                        src={photo.src}
                        alt={photo.title}
                        fill
                        className="object-cover contrast-125 group-hover:scale-105 transition-transform duration-200"
                      />
                    </div>
                    <h3 className="font-display font-black text-lg uppercase tracking-tight text-[#0A0A0A] dark:text-[#FDFBF7]">
                      {photo.title}
                    </h3>
                    <p className="font-mono text-xs font-bold text-[#FF3366] mt-0.5">
                      {photo.location}
                    </p>
                    <p className="font-mono text-[11px] text-[#666] dark:text-[#AAAAAA] mt-1">
                      {photo.rider} • {photo.time}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t-2 border-[#0A0A0A] dark:border-[#FDFBF7]">
                    <Button
                      variant="yellow"
                      size="sm"
                      fullWidth
                      onClick={() => setActiveModalPhoto(photo)}
                    >
                      🔍 LIHAT RESOLUSI PENUH
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* LIGHTBOX MODAL FOR DETAILED ZOOM */}
        <AnimatePresence>
          {activeModalPhoto && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
              onClick={() => setActiveModalPhoto(null)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-2xl w-full bg-[#FFFFFF] dark:bg-[#161616] border-5 border-[#0A0A0A] dark:border-[#FDFBF7] p-5 md:p-6 shadow-[10px_10px_0px_#E9FA00] text-[#0A0A0A] dark:text-[#FDFBF7]"
              >
                <div className="flex items-center justify-between border-b-3 border-[#0A0A0A] dark:border-[#FDFBF7] pb-3 mb-4">
                  <div className="font-display font-black text-xl sm:text-2xl uppercase">
                    {activeModalPhoto.title}
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveModalPhoto(null)}
                    className="p-1.5 px-3 bg-[#FF3366] text-[#FDFBF7] font-display font-black text-sm border-2 border-[#0A0A0A] shadow-[2px_2px_0px_#0A0A0A] hover:bg-[#0A0A0A]"
                  >
                    ✕ TUTUP
                  </button>
                </div>

                <div className="relative aspect-square w-full border-3 border-[#0A0A0A] dark:border-[#FDFBF7] overflow-hidden bg-[#0A0A0A] mb-4">
                  <Image
                    src={activeModalPhoto.src}
                    alt={activeModalPhoto.title}
                    fill
                    className="object-contain contrast-125"
                  />
                </div>

                <div className="font-mono text-xs space-y-1.5 bg-[#FDFBF7] dark:bg-[#202020] p-3 border-2 border-[#0A0A0A] dark:border-[#FDFBF7]">
                  <div>📍 <strong>LOKASI:</strong> {activeModalPhoto.location}</div>
                  <div>⏱ <strong>WAKTU PENGAMBILAN:</strong> {activeModalPhoto.time}</div>
                  <div>🚴 <strong>RIDER / SUBJEK:</strong> {activeModalPhoto.rider}</div>
                  <div>📷 <strong>FORMAT:</strong> Raw 35mm High-Grain Monochrome</div>
                </div>

                <div className="mt-4 flex justify-end gap-2">
                  <a
                    href={activeModalPhoto.src}
                    download={`${activeModalPhoto.title.toLowerCase().replace(/\s+/g, "_")}.svg`}
                  >
                    <Button variant="yellow" size="md">
                      💾 DOWNLOAD CETAKAN POLAROID
                    </Button>
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <CautionTape angle="flat" speed="slow" />
    </div>
  );
}
