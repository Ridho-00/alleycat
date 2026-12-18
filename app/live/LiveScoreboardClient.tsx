"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { Navbar } from "@/components/ui/Navbar";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { CautionTape } from "@/components/ui/CautionTape";
import { RiderScoreItem, CheckpointInfo } from "@/lib/scoreboard-store";

interface LiveScoreboardClientProps {
  initialScoreboard: RiderScoreItem[];
  initialCheckpoints: CheckpointInfo[];
}

export const LiveScoreboardClient: React.FC<LiveScoreboardClientProps> = ({
  initialScoreboard,
  initialCheckpoints,
}) => {
  const [scoreboard, setScoreboard] = useState<RiderScoreItem[]>(initialScoreboard);
  const [checkpoints, setCheckpoints] = useState<CheckpointInfo[]>(initialCheckpoints);
  const [categoryFilter, setCategoryFilter] = useState<string>("ALL");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [lastSyncTime, setLastSyncTime] = useState<string>("");
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [autoSyncEnabled, setAutoSyncEnabled] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<"scoreboard" | "checkpoints">("scoreboard");
  const [selectedRider, setSelectedRider] = useState<RiderScoreItem | null>(null);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  // Live ticking race stopwatch (Starts at 3272 seconds = 00:54:32, advances every second)
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(3272);

  useEffect(() => {
    const timerInterval = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timerInterval);
  }, []);

  const formatElapsedTime = (totalSec: number): string => {
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const elapsedTimer = useMemo(() => formatElapsedTime(elapsedSeconds), [elapsedSeconds]);

  // Real-time polling every 6 seconds for live street race day
  useEffect(() => {
    setLastSyncTime(new Date().toLocaleTimeString("id-ID"));

    if (!autoSyncEnabled) return;

    const pollInterval = setInterval(() => {
      fetchLatestScores();
    }, 6000);

    return () => clearInterval(pollInterval);
  }, [autoSyncEnabled]);

  const fetchLatestScores = async () => {
    try {
      setIsRefreshing(true);
      const res = await fetch("/api/scoreboard");
      const data = await res.json();
      if (data.scoreboard) {
        setScoreboard(data.scoreboard);
      }
      if (data.checkpoints) {
        setCheckpoints(data.checkpoints);
      }
      if (typeof data.elapsedSeconds === "number") {
        setElapsedSeconds(data.elapsedSeconds);
      }
      setLastSyncTime(new Date().toLocaleTimeString("id-ID"));
    } catch (err) {
      console.error("Failed to sync live scoreboard:", err);
    } finally {
      setIsRefreshing(false);
    }
  };

  const copyShareLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard?.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  // Filter riders
  const filteredRiders = scoreboard.filter((rider) => {
    const matchesCategory = categoryFilter === "ALL" || rider.category === categoryFilter;
    const matchesStatus =
      statusFilter === "ALL" ||
      (statusFilter === "FINISHED" && rider.status === "FINISHED") ||
      (statusFilter === "RACING" && rider.status === "RACING");
    const matchesSearch =
      searchQuery === "" ||
      rider.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      String(rider.spokeCard).includes(searchQuery) ||
      rider.team.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesStatus && matchesSearch;
  });

  // Top 3 Podium
  const podiumRiders = scoreboard.filter((r) => r.status === "FINISHED").slice(0, 3);
  const totalRacers = scoreboard.length;
  const finishedCount = scoreboard.filter((r) => r.status === "FINISHED").length;
  const racingCount = scoreboard.filter((r) => r.status === "RACING").length;

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF7] dark:bg-[#0A0A0A] text-[#0A0A0A] dark:text-[#FDFBF7] transition-colors duration-150">
      <Navbar />

      <main className="flex-grow">
        {/* HERO LIVE STATUS BANNER */}
        <section className="px-4 pt-10 pb-6 max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b-4 border-[#0A0A0A] dark:border-[#FDFBF7] pb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full bg-[#FF3366] opacity-75" />
                  <span className="relative inline-flex h-3 w-3 bg-[#FF3366] border border-[#0A0A0A]" />
                </span>
                <Badge variant="pink" size="sm">
                  LIVE SSR // REAL-TIME RACE DAY
                </Badge>
                <span className="text-xs font-mono font-bold bg-[#E9FA00] text-[#0A0A0A] border-2 border-[#0A0A0A] px-2 py-0.5 shadow-[2px_2px_0px_#0A0A0A]">
                  PONTIANAK SPEEDWAY
                </span>
              </div>
              <h1 className="font-display font-black text-4xl sm:text-5xl md:text-7xl uppercase tracking-tighter leading-none">
                PAPAN SKOR & CHECKPOINT
              </h1>
              <p className="font-mono text-xs sm:text-sm font-bold text-[#555] dark:text-[#AAAAAA] mt-1">
                Khatulistiwa Alleycat 2026 • Monitoring klasemen langsung dari pos marshal jalanan.
              </p>
            </div>

            {/* Live Sync Controls */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="bg-[#FFFFFF] dark:bg-[#161616] border-3 border-[#0A0A0A] dark:border-[#FDFBF7] p-2 font-mono text-xs font-bold shadow-[3px_3px_0px_#0A0A0A] dark:shadow-[3px_3px_0px_#E9FA00]">
                <div className="flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${autoSyncEnabled ? "bg-[#FF3366] animate-pulse" : "bg-[#888]"}`} />
                  <span>{autoSyncEnabled ? "AUTO-SYNC (6s)" : "SYNC DIJEDA"}</span>
                </div>
                <div className="text-[10px] text-[#777] dark:text-[#999]">SYNC: {lastSyncTime}</div>
              </div>

              <Button
                variant={autoSyncEnabled ? "black" : "yellow"}
                size="md"
                onClick={() => setAutoSyncEnabled(!autoSyncEnabled)}
                title="Jeda atau Lanjutkan sinkronisasi otomatis tiap 6 detik"
              >
                {autoSyncEnabled ? "⏸ JEDA SYNC" : "▶ AKTIFKAN SYNC"}
              </Button>

              <Button
                variant="yellow"
                size="md"
                onClick={fetchLatestScores}
                disabled={isRefreshing}
              >
                {isRefreshing ? "SYNCING..." : "🔄 REFRESH"}
              </Button>

              <Button
                variant="white"
                size="md"
                onClick={copyShareLink}
              >
                {copiedLink ? "✓ TERSALIN!" : "🔗 BAGIKAN"}
              </Button>

              <Link href="/marshal-entry">
                <Button variant="pink" size="md">
                  ⚡ PORTAL MARSHAL
                </Button>
              </Link>
            </div>
          </div>

          {/* RACE METRICS CARDS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <div className="bg-[#E9FA00] text-[#0A0A0A] border-4 border-[#0A0A0A] dark:border-[#FDFBF7] p-4 shadow-[4px_4px_0px_#0A0A0A] dark:shadow-[4px_4px_0px_#E9FA00]">
              <div className="font-mono text-xs font-black uppercase flex items-center justify-between">
                <span>WAKTU BALAPAN</span>
                <span className="w-2.5 h-2.5 bg-[#FF3366] rounded-full animate-ping" />
              </div>
              <div className="font-display font-black text-3xl sm:text-4xl mt-1 tracking-tight">
                {elapsedTimer}
              </div>
              <div className="font-mono text-[10px] font-bold text-[#444] mt-1">LIVE RUNNING STOPWATCH</div>
            </div>

            <div className="bg-[#FFFFFF] dark:bg-[#161616] text-[#0A0A0A] dark:text-[#FDFBF7] border-4 border-[#0A0A0A] dark:border-[#FDFBF7] p-4 shadow-[4px_4px_0px_#0A0A0A] dark:shadow-[4px_4px_0px_#E9FA00]">
              <div className="font-mono text-xs font-black uppercase text-[#FF3366]">TOTAL RIDER</div>
              <div className="font-display font-black text-3xl sm:text-4xl mt-1 tracking-tight">
                {totalRacers}
              </div>
              <div className="font-mono text-[10px] font-bold text-[#777]">STARTERS RESMI</div>
            </div>

            <div className="bg-[#FFFFFF] dark:bg-[#161616] text-[#0A0A0A] dark:text-[#FDFBF7] border-4 border-[#0A0A0A] dark:border-[#FDFBF7] p-4 shadow-[4px_4px_0px_#0A0A0A] dark:shadow-[4px_4px_0px_#E9FA00]">
              <div className="font-mono text-xs font-black uppercase text-[#4D9FFF]">FINISHER PODIUM</div>
              <div className="font-display font-black text-3xl sm:text-4xl mt-1 tracking-tight">
                {finishedCount}
              </div>
              <div className="font-mono text-[10px] font-bold text-[#777]">LEWATI PODIUM DIGULIS</div>
            </div>

            <div className="bg-[#0A0A0A] text-[#E9FA00] border-4 border-[#0A0A0A] dark:border-[#FDFBF7] p-4 shadow-[4px_4px_0px_#FF3366]">
              <div className="font-mono text-xs font-black uppercase text-[#FF3366]">ON THE STREET</div>
              <div className="font-display font-black text-3xl sm:text-4xl mt-1 tracking-tight">
                {racingCount}
              </div>
              <div className="font-mono text-[10px] font-bold text-[#AAA]">MEMBURU CHECKPOINT</div>
            </div>
          </div>
        </section>

        {/* PODIUM TOP 3 FINISHERS (MASSIVE NEOBRUTALISM NUMBERS) */}
        {podiumRiders.length > 0 && (
          <section className="px-4 py-8 max-w-7xl mx-auto">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <Badge variant="black" size="md">
                  PODIUM KEHORMATAN // STREET FINISHERS
                </Badge>
                <h2 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight mt-1">
                  TOP 3 FINISHERS DIGULIS
                </h2>
              </div>
              <span className="font-mono text-xs font-bold text-[#777] dark:text-[#AAA]">
                Klik kartu rider untuk rincian manifest lengkap
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {podiumRiders.map((rider, idx) => {
                const podiumColors = [
                  { bg: "bg-[#E9FA00]", badge: "1ST PLACE // JUARA 1", medal: "🥇 #01" },
                  { bg: "bg-[#FFFFFF] dark:bg-[#1A1A1A]", badge: "2ND PLACE // JUARA 2", medal: "🥈 #02" },
                  { bg: "bg-[#FF3366] text-[#FDFBF7]", badge: "3RD PLACE // JUARA 3", medal: "🥉 #03" },
                ];
                const p = podiumColors[idx] || podiumColors[1];

                return (
                  <div
                    key={rider.spokeCard}
                    onClick={() => setSelectedRider(rider)}
                    className={`
                      border-5 border-[#0A0A0A] dark:border-[#FDFBF7] p-6 shadow-[8px_8px_0px_#0A0A0A] dark:shadow-[8px_8px_0px_#E9FA00]
                      ${p.bg} ${idx === 0 ? "md:-translate-y-2 md:shadow-[12px_12px_0px_#0A0A0A]" : ""}
                      cursor-pointer transition-all duration-100 hover:-translate-y-1 hover:shadow-[10px_10px_0px_#0A0A0A]
                    `}
                  >
                    <div className="flex items-center justify-between border-b-3 border-[#0A0A0A] pb-2 mb-3">
                      <span className="font-mono text-xs font-black uppercase px-2 py-0.5 bg-[#0A0A0A] text-[#E9FA00] border border-[#0A0A0A]">
                        {p.badge}
                      </span>
                      <span className="font-display font-black text-xl">
                        {p.medal}
                      </span>
                    </div>

                    <div className="font-mono text-xs font-black">
                      SPOKE CARD #{String(rider.spokeCard).padStart(3, "0")}
                    </div>
                    <div className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight my-1 leading-none">
                      {rider.name}
                    </div>
                    <div className="font-mono text-xs font-bold opacity-80 uppercase mb-4">
                      {rider.team}
                    </div>

                    <div className="pt-3 border-t-3 border-[#0A0A0A] flex items-center justify-between font-mono text-xs">
                      <div>
                        <div className="text-[10px] uppercase font-bold">TOTAL WAKTU:</div>
                        <div className="font-black text-lg">{rider.elapsedTimeString}</div>
                      </div>
                      <span className="px-2 py-1 bg-[#0A0A0A] text-[#E9FA00] font-black text-xs border border-[#0A0A0A]">
                        {rider.category}
                      </span>
                    </div>

                    <div className="mt-3 pt-2 border-t-2 border-dashed border-[#0A0A0A] text-right">
                      <span className="text-[11px] font-mono font-black uppercase underline hover:opacity-75">
                        LIHAT PASSPORT LENGKAP →
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        <CautionTape angle="flat" speed="slow" />

        {/* TAB CONTROLS: SCOREBOARD TABLE VS CHECKPOINT STATUS */}
        <section className="px-4 pt-10 pb-4 max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center gap-3 border-b-4 border-[#0A0A0A] dark:border-[#FDFBF7] pb-3">
            <button
              type="button"
              onClick={() => setActiveTab("scoreboard")}
              className={`
                px-5 py-2.5 font-display font-black text-sm uppercase tracking-wider border-3 border-[#0A0A0A] dark:border-[#FDFBF7] cursor-pointer
                transition-all duration-100
                ${
                  activeTab === "scoreboard"
                    ? "bg-[#E9FA00] text-[#0A0A0A] shadow-[4px_4px_0px_#0A0A0A] dark:shadow-[4px_4px_0px_#E9FA00] -translate-y-0.5"
                    : "bg-[#FFFFFF] dark:bg-[#161616] text-[#0A0A0A] dark:text-[#FDFBF7] hover:bg-[#FFFDE6] dark:hover:bg-[#222222]"
                }
              `}
            >
              🏁 PAPAN KLASEMEN RIDER ({filteredRiders.length})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("checkpoints")}
              className={`
                px-5 py-2.5 font-display font-black text-sm uppercase tracking-wider border-3 border-[#0A0A0A] dark:border-[#FDFBF7] cursor-pointer
                transition-all duration-100
                ${
                  activeTab === "checkpoints"
                    ? "bg-[#E9FA00] text-[#0A0A0A] shadow-[4px_4px_0px_#0A0A0A] dark:shadow-[4px_4px_0px_#E9FA00] -translate-y-0.5"
                    : "bg-[#FFFFFF] dark:bg-[#161616] text-[#0A0A0A] dark:text-[#FDFBF7] hover:bg-[#FFFDE6] dark:hover:bg-[#222222]"
                }
              `}
            >
              📍 STATUS 6 TITIK CHECKPOINT JALANAN
            </button>
          </div>
        </section>

        {/* TAB 1: FULL SCOREBOARD TABLE & MANIFEST */}
        {activeTab === "scoreboard" && (
          <section className="px-4 pb-16 max-w-7xl mx-auto">
            {/* CONTROLS: CATEGORY TABS, STATUS FILTER & SEARCH */}
            <div className="mb-6 space-y-3">
              {/* Category Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-mono font-bold uppercase text-[#666] dark:text-[#AAA] mr-1">
                  KATEGORI:
                </span>
                {[
                  { key: "ALL", label: "SEMUA KATEGORI" },
                  { key: "FIXED_OPEN", label: "FIXED OPEN" },
                  { key: "FIXED_BRAKELESS", label: "FIXED BRAKELESS" },
                  { key: "TRACKLOCROSS", label: "TRACKLOCROSS" },
                  { key: "WOMEN_OPEN", label: "WOMEN OPEN" },
                ].map((cat) => (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => setCategoryFilter(cat.key)}
                    className={`
                      px-3 py-1.5 font-display font-black text-xs uppercase tracking-wider border-3 border-[#0A0A0A] dark:border-[#FDFBF7] cursor-pointer
                      transition-all duration-100 ease-linear
                      ${
                        categoryFilter === cat.key
                          ? "bg-[#E9FA00] text-[#0A0A0A] shadow-[3px_3px_0px_#0A0A0A] dark:shadow-[3px_3px_0px_#E9FA00] -translate-y-0.5"
                          : "bg-[#FFFFFF] dark:bg-[#161616] text-[#0A0A0A] dark:text-[#FDFBF7] hover:bg-[#E9FA00] hover:text-[#0A0A0A]"
                      }
                    `}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Status Filter & Search Row */}
              <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 pt-1">
                {/* Status Filter */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-mono font-bold uppercase text-[#666] dark:text-[#AAA] mr-1">
                    STATUS:
                  </span>
                  {[
                    { key: "ALL", label: "SEMUA STATUS" },
                    { key: "FINISHED", label: "🏆 FINISHER PODIUM" },
                    { key: "RACING", label: "⚡ ON THE STREET" },
                  ].map((st) => (
                    <button
                      key={st.key}
                      type="button"
                      onClick={() => setStatusFilter(st.key)}
                      className={`
                        px-3 py-1 font-mono font-black text-xs uppercase border-2 border-[#0A0A0A] dark:border-[#FDFBF7] cursor-pointer
                        transition-all duration-100
                        ${
                          statusFilter === st.key
                            ? "bg-[#0A0A0A] dark:bg-[#E9FA00] text-[#E9FA00] dark:text-[#0A0A0A] shadow-[2px_2px_0px_#FF3366] -translate-y-0.5"
                            : "bg-[#FFFFFF] dark:bg-[#161616] text-[#0A0A0A] dark:text-[#FDFBF7]"
                        }
                      `}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>

                {/* Search Input */}
                <div className="w-full md:w-80">
                  <input
                    type="text"
                    placeholder="Cari nama rider / spoke # / tim..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono font-bold bg-[#FFFFFF] dark:bg-[#161616] text-[#0A0A0A] dark:text-[#FDFBF7] border-3 border-[#0A0A0A] dark:border-[#FDFBF7] shadow-[3px_3px_0px_#0A0A0A] dark:shadow-[3px_3px_0px_#E9FA00] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* DESKTOP SCOREBOARD TABLE (NEOBRUTALISM TABLE) */}
            <div className="hidden lg:block overflow-x-auto border-4 border-[#0A0A0A] dark:border-[#FDFBF7] shadow-[8px_8px_0px_#0A0A0A] dark:shadow-[8px_8px_0px_#E9FA00] bg-[#FFFFFF] dark:bg-[#121212]">
              <table className="w-full text-left font-mono border-collapse">
                <thead>
                  <tr className="bg-[#0A0A0A] text-[#E9FA00] border-b-4 border-[#0A0A0A] text-xs font-black uppercase tracking-wider">
                    <th className="p-3 border-r-2 border-[#333]">POS</th>
                    <th className="p-3 border-r-2 border-[#333]">SPOKE #</th>
                    <th className="p-3 border-r-2 border-[#333]">NAMA RIDER</th>
                    <th className="p-3 border-r-2 border-[#333]">GOL. DARAH</th>
                    <th className="p-3 border-r-2 border-[#333]">KATEGORI</th>
                    <th className="p-3 border-r-2 border-[#333] text-center">
                      PROGRESS CHECKPOINT (0-5)
                    </th>
                    <th className="p-3 border-r-2 border-[#333]">CHECKPOINT TERAKHIR</th>
                    <th className="p-3 border-r-2 border-[#333]">WAKTU</th>
                    <th className="p-3 text-center border-r-2 border-[#333]">STATUS</th>
                    <th className="p-3 text-center">PASSPORT</th>
                  </tr>
                </thead>
                <tbody className="divide-y-2 divide-[#0A0A0A] dark:divide-[#FDFBF7]">
                  {filteredRiders.map((rider, idx) => (
                    <tr
                      key={rider.spokeCard}
                      onClick={() => setSelectedRider(rider)}
                      className={`
                        transition-colors duration-100 cursor-pointer
                        ${
                          idx % 2 === 0
                            ? "bg-[#FFFFFF] dark:bg-[#161616]"
                            : "bg-[#FDFBF7] dark:bg-[#1B1B1B]"
                        }
                        hover:bg-[#FFFDE6] dark:hover:bg-[#252525]
                      `}
                    >
                      {/* Rank */}
                      <td className="p-3 font-display font-black text-xl border-r-2 border-[#0A0A0A] dark:border-[#FDFBF7]">
                        #{String(rider.rank || idx + 1).padStart(2, "0")}
                      </td>

                      {/* Spoke Card */}
                      <td className="p-3 font-mono font-black text-base border-r-2 border-[#0A0A0A] dark:border-[#FDFBF7]">
                        <span className="bg-[#E9FA00] text-[#0A0A0A] px-2 py-0.5 border-2 border-[#0A0A0A]">
                          #{String(rider.spokeCard).padStart(3, "0")}
                        </span>
                      </td>

                      {/* Rider Info */}
                      <td className="p-3 border-r-2 border-[#0A0A0A] dark:border-[#FDFBF7]">
                        <div className="font-display font-black text-base uppercase">
                          {rider.name}
                        </div>
                        <div className="text-[11px] text-[#666] dark:text-[#AAAAAA] font-bold">
                          {rider.team}
                        </div>
                      </td>

                      {/* Blood Type */}
                      <td className="p-3 border-r-2 border-[#0A0A0A] dark:border-[#FDFBF7]">
                        <span className="font-mono font-black text-xs px-2 py-0.5 bg-[#FF3366] text-[#FDFBF7] border border-[#0A0A0A]">
                          {rider.bloodType}
                        </span>
                      </td>

                      {/* Category */}
                      <td className="p-3 font-mono text-xs font-bold border-r-2 border-[#0A0A0A] dark:border-[#FDFBF7]">
                        {rider.category}
                      </td>

                      {/* Checkpoint Progress Matrix */}
                      <td className="p-3 border-r-2 border-[#0A0A0A] dark:border-[#FDFBF7]">
                        <div className="flex items-center justify-center gap-1.5">
                          {[0, 1, 2, 3, 4, 5].map((cpNum) => {
                            const isCleared = rider.checkpointsCleared.includes(cpNum);
                            return (
                              <span
                                key={cpNum}
                                title={`CP ${cpNum}: ${checkpoints[cpNum]?.name || ""}`}
                                className={`
                                  w-6 h-6 flex items-center justify-center font-mono font-black text-[10px] border-2 border-[#0A0A0A]
                                  ${
                                    isCleared
                                      ? "bg-[#E9FA00] text-[#0A0A0A]"
                                      : "bg-[#E5E5E5] dark:bg-[#333] text-[#888] dark:text-[#555]"
                                  }
                                `}
                              >
                                {cpNum === 0 ? "S" : cpNum === 5 ? "F" : cpNum}
                              </span>
                            );
                          })}
                        </div>
                      </td>

                      {/* Last Checkpoint */}
                      <td className="p-3 text-xs font-bold border-r-2 border-[#0A0A0A] dark:border-[#FDFBF7]">
                        <div>{rider.lastCheckpointName}</div>
                        <div className="text-[10px] text-[#FF3366] font-mono">
                          {rider.lastTimestamp}
                        </div>
                      </td>

                      {/* Elapsed Time */}
                      <td className="p-3 font-mono font-black text-sm border-r-2 border-[#0A0A0A] dark:border-[#FDFBF7]">
                        {rider.elapsedTimeString}
                      </td>

                      {/* Status Badge */}
                      <td className="p-3 text-center border-r-2 border-[#0A0A0A] dark:border-[#FDFBF7]">
                        <span
                          className={`
                            inline-block px-2.5 py-1 text-xs font-mono font-black uppercase border-2 border-[#0A0A0A]
                            ${
                              rider.status === "FINISHED"
                                ? "bg-[#E9FA00] text-[#0A0A0A]"
                                : "bg-[#4D9FFF] text-[#0A0A0A]"
                            }
                          `}
                        >
                          {rider.status}
                        </span>
                      </td>

                      {/* Passport Action */}
                      <td className="p-3 text-center">
                        <span className="text-xs font-mono font-black text-[#0A0A0A] dark:text-[#E9FA00] underline">
                          DETAIL →
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* MOBILE RESPONSIVE CARDS VIEW */}
            <div className="lg:hidden space-y-4">
              {filteredRiders.map((rider, idx) => (
                <div
                  key={rider.spokeCard}
                  onClick={() => setSelectedRider(rider)}
                  className="bg-[#FFFFFF] dark:bg-[#161616] border-4 border-[#0A0A0A] dark:border-[#FDFBF7] p-4 shadow-[4px_4px_0px_#0A0A0A] dark:shadow-[4px_4px_0px_#E9FA00] cursor-pointer hover:bg-[#FFFDE6] dark:hover:bg-[#222222] transition-colors"
                >
                  <div className="flex items-center justify-between border-b-2 border-[#0A0A0A] dark:border-[#FDFBF7] pb-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-display font-black text-2xl">
                        #{String(rider.rank || idx + 1).padStart(2, "0")}
                      </span>
                      <span className="bg-[#E9FA00] text-[#0A0A0A] px-2 py-0.5 font-mono font-black text-sm border-2 border-[#0A0A0A]">
                        #{String(rider.spokeCard).padStart(3, "0")}
                      </span>
                    </div>
                    <span
                      className={`
                        px-2 py-0.5 text-xs font-mono font-black uppercase border-2 border-[#0A0A0A]
                        ${
                          rider.status === "FINISHED"
                            ? "bg-[#E9FA00] text-[#0A0A0A]"
                            : "bg-[#4D9FFF] text-[#0A0A0A]"
                        }
                      `}
                    >
                      {rider.status}
                    </span>
                  </div>

                  <div className="font-display font-black text-xl uppercase leading-tight">
                    {rider.name}
                  </div>
                  <div className="font-mono text-xs font-bold text-[#666] dark:text-[#AAAAAA] mb-3">
                    {rider.team} • {rider.category} • <span className="text-[#FF3366]">GOL. {rider.bloodType}</span>
                  </div>

                  {/* Checkpoint Matrix on Mobile */}
                  <div className="bg-[#FDFBF7] dark:bg-[#222] p-2 border-2 border-[#0A0A0A] dark:border-[#FDFBF7] mb-3">
                    <div className="text-[10px] font-mono font-black uppercase mb-1">
                      PROGRESS CHECKPOINT:
                    </div>
                    <div className="flex items-center gap-1">
                      {[0, 1, 2, 3, 4, 5].map((cpNum) => {
                        const isCleared = rider.checkpointsCleared.includes(cpNum);
                        return (
                          <div
                            key={cpNum}
                            className={`
                              flex-1 text-center py-1 font-mono font-black text-xs border border-[#0A0A0A]
                              ${isCleared ? "bg-[#E9FA00] text-[#0A0A0A]" : "bg-[#DDD] dark:bg-[#333] text-[#888]"}
                            `}
                          >
                            {cpNum === 0 ? "HQ" : cpNum === 5 ? "FIN" : `CP${cpNum}`}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex items-center justify-between font-mono text-xs border-t border-[#0A0A0A] dark:border-[#FDFBF7] pt-2">
                    <div className="truncate max-w-[60%]">
                      <span className="text-[#888] text-[10px] block">POSISI TERAKHIR:</span>
                      <span className="font-bold">{rider.lastCheckpointName}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[#888] text-[10px] block">TOTAL WAKTU:</span>
                      <span className="font-black text-sm">{rider.elapsedTimeString}</span>
                    </div>
                  </div>

                  <div className="mt-2 text-right">
                    <span className="text-[10px] font-mono font-black uppercase text-[#FF3366] underline">
                      BUKA PASSPORT RIDER →
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {filteredRiders.length === 0 && (
              <div className="text-center py-12 bg-[#FFFFFF] dark:bg-[#161616] border-4 border-[#0A0A0A] dark:border-[#FDFBF7] p-8 shadow-[6px_6px_0px_#0A0A0A]">
                <h3 className="font-display font-black text-2xl uppercase mb-2">
                  TIDAK ADA RIDER DITEMUKAN
                </h3>
                <p className="font-mono text-sm text-[#666]">
                  Coba ubah kata kunci pencarian atau ganti filter kategori/status.
                </p>
              </div>
            )}
          </section>
        )}

        {/* TAB 2: CHECKPOINT STATUS BREAKDOWN */}
        {activeTab === "checkpoints" && (
          <section className="px-4 pb-16 max-w-7xl mx-auto">
            <div className="mb-6">
              <Badge variant="yellow" size="md">
                MONITORING POS JALANAN
              </Badge>
              <h2 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight mt-1">
                STATUS 6 CHECKPOINT STREET RACE
              </h2>
              <p className="font-mono text-xs sm:text-sm text-[#666] dark:text-[#AAA] mt-1">
                Data clearance per checkpoint oleh seluruh rider Khatulistiwa Alleycat.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {checkpoints.map((cp) => {
                const clearedRiders = scoreboard.filter((r) => r.checkpointsCleared.includes(cp.id));
                const percentage = Math.round((clearedRiders.length / totalRacers) * 100) || 0;

                return (
                  <div
                    key={cp.id}
                    className="bg-[#FFFFFF] dark:bg-[#161616] border-4 border-[#0A0A0A] dark:border-[#FDFBF7] p-5 shadow-[6px_6px_0px_#0A0A0A] dark:shadow-[6px_6px_0px_#E9FA00] flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b-3 border-[#0A0A0A] dark:border-[#FDFBF7] pb-2 mb-3">
                        <span className="font-mono text-xs font-black px-2 py-0.5 bg-[#0A0A0A] text-[#E9FA00] border border-[#0A0A0A]">
                          {cp.id === 0 ? "START / HQ" : cp.id === 5 ? "FINISH / PODIUM" : `CHECKPOINT 0${cp.id}`}
                        </span>
                        <span className="font-mono text-xs font-black text-[#FF3366]">
                          {clearedRiders.length}/{totalRacers} RIDER
                        </span>
                      </div>

                      <h3 className="font-display font-black text-xl uppercase tracking-tight">
                        {cp.name}
                      </h3>
                      <p className="font-mono text-xs font-bold text-[#555] dark:text-[#AAA] mt-1">
                        📍 {cp.locationHint}
                      </p>

                      {/* Progress bar */}
                      <div className="mt-4 bg-[#E5E5E5] dark:bg-[#333] border-2 border-[#0A0A0A] h-4 w-full overflow-hidden">
                        <div
                          className="bg-[#E9FA00] h-full border-r-2 border-[#0A0A0A] transition-all duration-300"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <div className="flex justify-between font-mono text-[10px] font-bold mt-1 text-[#666]">
                        <span>PENETRASI POS</span>
                        <span>{percentage}% SELESAI</span>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t-2 border-[#0A0A0A] dark:border-[#FDFBF7]">
                      <div className="text-[10px] font-mono font-bold uppercase text-[#666] mb-1">
                        RIDER TERAKHIR CHECK-IN DI SINI:
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {clearedRiders.slice(-4).map((r) => (
                          <button
                            key={r.spokeCard}
                            type="button"
                            onClick={() => setSelectedRider(r)}
                            className="text-[10px] font-mono font-black bg-[#E9FA00] text-[#0A0A0A] px-1.5 py-0.5 border border-[#0A0A0A] hover:bg-[#FF3366] hover:text-[#FFF]"
                          >
                            #{r.spokeCard} {r.name.split(" ")[0]}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* MODAL SPOKE CARD PASSPORT (INTERACTIVE RIDER DETAIL) */}
        {selectedRider && (
          <div
            className="fixed inset-0 z-50 bg-[#0A0A0A]/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setSelectedRider(null)}
          >
            <div
              className="bg-[#FFFFFF] dark:bg-[#161616] text-[#0A0A0A] dark:text-[#FDFBF7] border-5 border-[#0A0A0A] dark:border-[#FDFBF7] p-6 max-w-lg w-full shadow-[10px_10px_0px_#0A0A0A] dark:shadow-[10px_10px_0px_#E9FA00] relative my-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b-4 border-[#0A0A0A] dark:border-[#FDFBF7] pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-[#E9FA00] border-2 border-[#0A0A0A]" />
                  <span className="font-mono text-xs font-black uppercase tracking-wider bg-[#0A0A0A] text-[#E9FA00] px-2 py-0.5 border border-[#0A0A0A]">
                    PASSPORT RIDER STREET RACE
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedRider(null)}
                  className="w-8 h-8 bg-[#FF3366] text-[#FDFBF7] font-black text-sm border-2 border-[#0A0A0A] hover:bg-[#0A0A0A] flex items-center justify-center cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Rider Title */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-mono text-xs font-black text-[#FF3366]">
                    SPOKE CARD IDENTIFIER
                  </div>
                  <h3 className="font-display font-black text-3xl uppercase leading-none mt-1">
                    {selectedRider.name}
                  </h3>
                  <p className="font-mono text-xs font-bold text-[#666] dark:text-[#AAA] mt-1">
                    {selectedRider.team}
                  </p>
                </div>
                <div className="text-center bg-[#E9FA00] text-[#0A0A0A] p-2 border-3 border-[#0A0A0A] shadow-[3px_3px_0px_#0A0A0A]">
                  <span className="block font-mono text-[10px] font-black">NOMOR DADA</span>
                  <span className="block font-display font-black text-3xl leading-none">
                    #{selectedRider.spokeCard}
                  </span>
                </div>
              </div>

              {/* Spec & Safety Grid */}
              <div className="grid grid-cols-2 gap-3 my-4 bg-[#FDFBF7] dark:bg-[#222] p-3 border-3 border-[#0A0A0A] dark:border-[#FDFBF7]">
                <div>
                  <div className="font-mono text-[10px] font-bold text-[#888] uppercase">KATEGORI BALAP:</div>
                  <div className="font-mono font-black text-xs uppercase">{selectedRider.category}</div>
                </div>
                <div>
                  <div className="font-mono text-[10px] font-bold text-[#888] uppercase">GOLONGAN DARAH:</div>
                  <div className="font-mono font-black text-sm text-[#FF3366]">{selectedRider.bloodType} (DARURAT)</div>
                </div>
                <div>
                  <div className="font-mono text-[10px] font-bold text-[#888] uppercase">STATUS RACE:</div>
                  <div className="font-mono font-black text-xs">
                    <span className={`px-1.5 py-0.5 border border-[#0A0A0A] ${selectedRider.status === "FINISHED" ? "bg-[#E9FA00] text-[#0A0A0A]" : "bg-[#4D9FFF] text-[#0A0A0A]"}`}>
                      {selectedRider.status}
                    </span>
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] font-bold text-[#888] uppercase">ELAPSED TIME:</div>
                  <div className="font-mono font-black text-sm">{selectedRider.elapsedTimeString}</div>
                </div>
              </div>

              {/* Checkpoint Clearance Progress */}
              <div className="mb-6">
                <div className="font-mono text-xs font-black uppercase mb-2 border-b-2 border-[#0A0A0A] pb-1">
                  MANIFEST TITIK CHECKPOINT (6 POS):
                </div>
                <div className="space-y-1.5 max-h-48 overflow-y-auto">
                  {checkpoints.map((cp) => {
                    const isPassed = selectedRider.checkpointsCleared.includes(cp.id);
                    return (
                      <div
                        key={cp.id}
                        className={`p-2 border-2 border-[#0A0A0A] flex items-center justify-between text-xs font-mono ${
                          isPassed
                            ? "bg-[#E9FA00] text-[#0A0A0A] font-black"
                            : "bg-[#E5E5E5] dark:bg-[#282828] text-[#888] opacity-70"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span>{isPassed ? "✓" : "○"}</span>
                          <span>{cp.name}</span>
                        </div>
                        <span className="text-[10px]">
                          {isPassed ? "CLEARED" : "PENDING"}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="pt-2 border-t-3 border-[#0A0A0A] dark:border-[#FDFBF7] flex justify-end">
                <Button
                  variant="black"
                  size="md"
                  onClick={() => setSelectedRider(null)}
                  fullWidth
                >
                  ✕ TUTUP PASSPORT RIDER
                </Button>
              </div>
            </div>
          </div>
        )}
      </main>

      <CautionTape angle="flat" speed="slow" />
    </div>
  );
};
