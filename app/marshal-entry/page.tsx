"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { Navbar } from "@/components/ui/Navbar";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { CautionTape } from "@/components/ui/CautionTape";
import { CheckpointInfo, CheckinAuditLog, RiderScoreItem } from "@/lib/scoreboard-store";

export default function MarshalEntryPage() {
  // Authentication states
  const [pin, setPin] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState("");

  // Marshal Operation states
  const [checkpoints, setCheckpoints] = useState<CheckpointInfo[]>([]);
  const [selectedCheckpoint, setSelectedCheckpoint] = useState<number>(1);
  const [spokeCardInput, setSpokeCardInput] = useState<string>("");
  const [marshalNote, setMarshalNote] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [recentLogs, setRecentLogs] = useState<CheckinAuditLog[]>([]);
  const [riders, setRiders] = useState<RiderScoreItem[]>([]);
  const [rosterSearch, setRosterSearch] = useState<string>("");

  // Load saved PIN or check session storage
  useEffect(() => {
    const savedPin = sessionStorage.getItem("marshal_pin");
    if (savedPin === "1312" || savedPin === "6666") {
      setPin(savedPin);
      setIsAuthenticated(true);
      fetchCheckpointData();
    }
  }, []);

  const fetchCheckpointData = async () => {
    try {
      const res = await fetch("/api/marshal/checkin");
      const data = await res.json();
      if (data.checkpoints) setCheckpoints(data.checkpoints);
      if (data.recentCheckins) setRecentLogs(data.recentCheckins);
      if (data.riders) setRiders(data.riders);
    } catch (err) {
      console.error("Failed to load marshal data:", err);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.trim() === "1312" || pin.trim() === "6666") {
      setIsAuthenticated(true);
      setAuthError("");
      sessionStorage.setItem("marshal_pin", pin.trim());
      fetchCheckpointData();
    } else {
      setAuthError("PIN SALAH! Gunakan PIN resmi panitia (Default: 1312).");
    }
  };

  const handleCheckin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!spokeCardInput.trim()) {
      setFeedbackMessage({ type: "error", text: "Masukkan nomor Spoke Card!" });
      return;
    }

    try {
      setIsSubmitting(true);
      setFeedbackMessage(null);

      const res = await fetch("/api/marshal/checkin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pin,
          spokeCard: parseInt(spokeCardInput, 10),
          checkpointId: selectedCheckpoint,
          note: marshalNote,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setFeedbackMessage({ type: "error", text: data.error || "Gagal mencatat check-in." });
        return;
      }

      // Success
      setFeedbackMessage({
        type: "success",
        text: `✓ SPOKE #${String(spokeCardInput).padStart(3, "0")} BERHASIL CHECK-IN!`,
      });
      setSpokeCardInput("");
      setMarshalNote("");
      if (data.recentCheckins) setRecentLogs(data.recentCheckins);
      fetchCheckpointData();
    } catch (err) {
      setFeedbackMessage({ type: "error", text: "Terjadi gangguan koneksi internet!" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const currentCpInfo = checkpoints.find((c) => c.id === selectedCheckpoint) || {
    id: selectedCheckpoint,
    name: "CHECKPOINT " + selectedCheckpoint,
    locationHint: "Titik Checkpoint",
  };

  // Preview current rider if typed
  const currentRiderPreview = useMemo(() => {
    const cardNum = parseInt(spokeCardInput, 10);
    if (isNaN(cardNum)) return null;
    return riders.find((r) => r.spokeCard === cardNum);
  }, [spokeCardInput, riders]);

  // Filtered roster for quick marshal search
  const filteredRoster = useMemo(() => {
    if (!rosterSearch.trim()) return riders;
    const query = rosterSearch.toLowerCase();
    return riders.filter(
      (r) =>
        r.name.toLowerCase().includes(query) ||
        String(r.spokeCard).includes(query) ||
        r.team.toLowerCase().includes(query)
    );
  }, [riders, rosterSearch]);

  const ridersClearedAtThisCp = useMemo(() => {
    return riders.filter((r) => r.checkpointsCleared.includes(selectedCheckpoint)).length;
  }, [riders, selectedCheckpoint]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF7] dark:bg-[#0A0A0A] text-[#0A0A0A] dark:text-[#FDFBF7] transition-colors duration-150">
      <Navbar />

      <main className="flex-grow px-4 py-8 max-w-2xl mx-auto w-full">
        {/* TOP BAR / BREADCRUMB */}
        <div className="flex items-center justify-between gap-2 border-b-4 border-[#0A0A0A] dark:border-[#FDFBF7] pb-3 mb-6">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-[#FF3366] border-2 border-[#0A0A0A] animate-ping" />
            <Badge variant="black" size="sm">
              PORTAL MARSHAL JALANAN
            </Badge>
          </div>
          <Link href="/live" className="text-xs font-mono font-bold hover:underline">
            LIHAT PAPAN SKOR LIVE →
          </Link>
        </div>

        {/* STATE 1: PIN AUTHENTICATION LOCKSCREEN */}
        {!isAuthenticated ? (
          <div className="mt-8">
            <Card variant="white" shadow="lg" className="text-center p-6 sm:p-8">
              <div className="w-16 h-16 bg-[#0A0A0A] text-[#E9FA00] border-4 border-[#0A0A0A] dark:border-[#FDFBF7] mx-auto flex items-center justify-center text-3xl font-black mb-4 shadow-[4px_4px_0px_#FF3366]">
                🔒
              </div>

              <h1 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight">
                PORTAL MARSHAL CHECKPOINT
              </h1>
              <p className="font-mono text-xs sm:text-sm font-bold text-[#555] dark:text-[#AAAAAA] mt-1 mb-6">
                Akses khusus panitia lapangan & checkpoint marshal Khatulistiwa Alleycat 2026.
              </p>

              <form onSubmit={handleLogin} className="space-y-4 max-w-xs mx-auto">
                <div>
                  <label className="font-display font-black text-xs uppercase tracking-wider block mb-1">
                    MASUKKAN PIN 4-DIGIT MARSHAL
                  </label>
                  <input
                    type="password"
                    maxLength={6}
                    autoFocus
                    placeholder="PIN: 1312"
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    className="w-full text-center tracking-[0.5em] text-3xl font-mono font-black py-3 px-4 bg-[#FFFFFF] dark:bg-[#161616] text-[#0A0A0A] dark:text-[#FDFBF7] border-4 border-[#0A0A0A] dark:border-[#FDFBF7] shadow-[4px_4px_0px_#0A0A0A] dark:shadow-[4px_4px_0px_#E9FA00] focus:outline-none"
                  />
                </div>

                {authError && (
                  <div className="bg-[#FF3366] text-[#FDFBF7] text-xs font-mono font-bold p-2 border-2 border-[#0A0A0A]">
                    ⚠ {authError}
                  </div>
                )}

                <Button
                  type="submit"
                  variant="yellow"
                  size="xl"
                  fullWidth
                  shadowSize="md"
                >
                  BUKA KUNCI PORTAL →
                </Button>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setPin("1312");
                      setIsAuthenticated(true);
                      sessionStorage.setItem("marshal_pin", "1312");
                      fetchCheckpointData();
                    }}
                    className="text-xs font-mono font-bold text-[#555] dark:text-[#AAA] underline hover:text-[#FF3366]"
                  >
                    Gunakan PIN Standar Panitia: 1312
                  </button>
                </div>
              </form>
            </Card>
          </div>
        ) : (
          /* STATE 2: ACTIVE MARSHAL DASHBOARD */
          <div className="space-y-6">
            
            {/* CHECKPOINT SELECTION CARD */}
            <div className="bg-[#E9FA00] text-[#0A0A0A] border-4 border-[#0A0A0A] dark:border-[#FDFBF7] p-4 shadow-[4px_4px_0px_#0A0A0A] dark:shadow-[4px_4px_0px_#E9FA00]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono font-black uppercase bg-[#0A0A0A] text-[#E9FA00] px-2 py-0.5">
                  LOKASI POS ANDA SEKARANG:
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setIsAuthenticated(false);
                    sessionStorage.removeItem("marshal_pin");
                  }}
                  className="text-[10px] font-mono font-black bg-[#FF3366] text-[#FDFBF7] px-2 py-0.5 border border-[#0A0A0A] cursor-pointer"
                >
                  LOGOUT PIN
                </button>
              </div>

              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display font-black text-xl sm:text-2xl uppercase tracking-tight">
                  {currentCpInfo.name}
                </h2>
                <span className="font-mono text-xs font-black bg-[#0A0A0A] text-[#E9FA00] px-2 py-0.5">
                  {ridersClearedAtThisCp} RIDER TERCATAT
                </span>
              </div>
              <p className="font-mono text-xs font-bold text-[#444] mt-0.5">
                📍 {currentCpInfo.locationHint}
              </p>

              {/* Checkpoint selector pills */}
              <div className="mt-3 pt-3 border-t-2 border-[#0A0A0A] flex flex-wrap gap-1.5">
                <span className="text-[10px] font-mono font-bold w-full uppercase">
                  PILIH POS YANG SEDANG ANDA JAGA:
                </span>
                {[
                  { id: 0, label: "00. HQ SIANTAN" },
                  { id: 1, label: "01. CP1 KAPUAS I" },
                  { id: 2, label: "02. CP2 ALUN KAPUAS" },
                  { id: 3, label: "03. CP3 BETING" },
                  { id: 4, label: "04. CP4 FLAMBOYAN" },
                  { id: 5, label: "05. FINISH DIGULIS" },
                ].map((cp) => (
                  <button
                    key={cp.id}
                    type="button"
                    onClick={() => setSelectedCheckpoint(cp.id)}
                    className={`
                      px-2.5 py-1 text-xs font-mono font-black border-2 border-[#0A0A0A] cursor-pointer
                      transition-all duration-100
                      ${
                        selectedCheckpoint === cp.id
                          ? "bg-[#0A0A0A] text-[#E9FA00] shadow-[2px_2px_0px_#FF3366] -translate-y-0.5"
                          : "bg-[#FFFFFF] text-[#0A0A0A] hover:bg-[#FDFBF7]"
                      }
                    `}
                  >
                    {cp.label}
                  </button>
                ))}
              </div>
            </div>

            {/* RAPID CHECK-IN FORM (CHUNKY INPUTS FOR MOBILE / GLOVED HANDS) */}
            <Card variant="white" shadow="lg">
              <form onSubmit={handleCheckin} className="space-y-4">
                <div>
                  <label className="font-display font-black text-base uppercase tracking-wider block mb-1">
                    NOMOR SPOKE CARD (NOMOR PUNGGUNG)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="150"
                    autoFocus
                    placeholder="CONTOH: 42"
                    value={spokeCardInput}
                    onChange={(e) => setSpokeCardInput(e.target.value)}
                    className="w-full text-center text-5xl sm:text-6xl font-display font-black py-4 px-4 bg-[#FFFFFF] dark:bg-[#161616] text-[#0A0A0A] dark:text-[#FDFBF7] border-4 border-[#0A0A0A] dark:border-[#FDFBF7] shadow-[6px_6px_0px_#0A0A0A] dark:shadow-[6px_6px_0px_#E9FA00] focus:outline-none focus:bg-[#FFFDE6] dark:focus:bg-[#222]"
                  />
                </div>

                {/* Real-time Rider Preview Banner */}
                {currentRiderPreview ? (
                  <div className="p-3 bg-[#E9FA00] text-[#0A0A0A] border-3 border-[#0A0A0A] font-mono text-xs shadow-[3px_3px_0px_#0A0A0A] flex items-center justify-between">
                    <div>
                      <div className="font-display font-black text-base uppercase leading-tight">
                        {currentRiderPreview.name}
                      </div>
                      <div className="text-[11px] font-bold opacity-80">
                        {currentRiderPreview.team} • {currentRiderPreview.category}
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="px-2 py-0.5 bg-[#FF3366] text-[#FDFBF7] font-black text-xs border border-[#0A0A0A]">
                        GOL. {currentRiderPreview.bloodType}
                      </span>
                    </div>
                  </div>
                ) : spokeCardInput ? (
                  <div className="p-2 bg-[#FFFDE6] dark:bg-[#222] border-2 border-[#0A0A0A] text-xs font-mono font-bold text-center">
                    Rider #{spokeCardInput} akan dicatat di {currentCpInfo.name}
                  </div>
                ) : null}

                {/* Optional Note */}
                <div>
                  <Input
                    placeholder="Catatan marshal opsional (mis: ban bocor, rantai putus)"
                    value={marshalNote}
                    onChange={(e) => setMarshalNote(e.target.value)}
                  />
                </div>

                {/* Feedback Banner */}
                {feedbackMessage && (
                  <div
                    className={`p-3 font-mono font-black text-sm border-3 border-[#0A0A0A] shadow-[3px_3px_0px_#0A0A0A] text-center ${
                      feedbackMessage.type === "success"
                        ? "bg-[#E9FA00] text-[#0A0A0A]"
                        : "bg-[#FF3366] text-[#FDFBF7]"
                    }`}
                  >
                    {feedbackMessage.text}
                  </div>
                )}

                <Button
                  type="submit"
                  variant="yellow"
                  size="xl"
                  fullWidth
                  shadowSize="lg"
                  disabled={isSubmitting}
                  className="mt-2 text-xl sm:text-2xl py-5 bg-[#E9FA00]"
                >
                  {isSubmitting ? "MENGIRIM KE SERVER..." : "⚡ CHECK-IN RIDER SEKARANG!"}
                </Button>
              </form>
            </Card>

            {/* QUICK ROSTER LOOKUP (SEARCH & INSTANT TAP) */}
            <div className="bg-[#FFFFFF] dark:bg-[#161616] border-4 border-[#0A0A0A] dark:border-[#FDFBF7] p-4 shadow-[4px_4px_0px_#0A0A0A] dark:shadow-[4px_4px_0px_#E9FA00]">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="font-display font-black text-sm uppercase">
                  DIREKTORI RIDER LAPANGAN (TAP CEPAT)
                </span>
                <span className="text-[10px] font-mono font-bold text-[#777]">
                  {filteredRoster.length} RIDER TERSEDIA
                </span>
              </div>

              <input
                type="text"
                placeholder="Cari nama rider / komunitas untuk auto-fill..."
                value={rosterSearch}
                onChange={(e) => setRosterSearch(e.target.value)}
                className="w-full mb-3 px-3 py-1.5 text-xs font-mono font-bold bg-[#FDFBF7] dark:bg-[#222] border-2 border-[#0A0A0A] dark:border-[#FDFBF7] focus:outline-none"
              />

              <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pr-1">
                {filteredRoster.map((rider) => {
                  const alreadyCleared = rider.checkpointsCleared.includes(selectedCheckpoint);
                  return (
                    <button
                      key={rider.spokeCard}
                      type="button"
                      onClick={() => setSpokeCardInput(String(rider.spokeCard))}
                      className={`
                        px-2 py-1 text-xs font-mono font-black border-2 border-[#0A0A0A] flex items-center gap-1.5 cursor-pointer
                        transition-all duration-75
                        ${
                          spokeCardInput === String(rider.spokeCard)
                            ? "bg-[#0A0A0A] text-[#E9FA00] shadow-[2px_2px_0px_#FF3366]"
                            : alreadyCleared
                            ? "bg-[#E5E5E5] dark:bg-[#282828] text-[#888] opacity-75"
                            : "bg-[#FFFFFF] dark:bg-[#161616] text-[#0A0A0A] dark:text-[#FDFBF7] hover:bg-[#E9FA00] hover:text-[#0A0A0A]"
                        }
                      `}
                    >
                      <span>#{rider.spokeCard}</span>
                      <span>{rider.name.split(" ")[0]}</span>
                      {alreadyCleared && <span className="text-[9px] text-[#FF3366]">✓</span>}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RECENT CHECK-INS AUDIT STREAM */}
            <div>
              <h3 className="font-display font-black text-xl uppercase mb-3 flex items-center justify-between border-b-3 border-[#0A0A0A] dark:border-[#FDFBF7] pb-1">
                <span>RIWAYAT CHECK-IN TERAKHIR</span>
                <span className="text-xs font-mono font-bold text-[#FF3366]">
                  {recentLogs.length} TERCATAT
                </span>
              </h3>

              <div className="space-y-2">
                {recentLogs.slice(0, 8).map((log) => (
                  <div
                    key={log.id}
                    className="p-3 bg-[#FFFFFF] dark:bg-[#161616] border-3 border-[#0A0A0A] dark:border-[#FDFBF7] shadow-[3px_3px_0px_#0A0A0A] dark:shadow-[3px_3px_0px_#E9FA00] flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-3">
                      <span className="px-2 py-1 bg-[#0A0A0A] text-[#E9FA00] font-mono font-black text-base border-2 border-[#0A0A0A]">
                        #{String(log.spokeCard).padStart(3, "0")}
                      </span>
                      <div>
                        <div className="font-display font-black text-sm uppercase">
                          {log.riderName}
                        </div>
                        <div className="font-mono text-[10px] text-[#666] dark:text-[#AAAAAA]">
                          {log.checkpointName}
                        </div>
                      </div>
                    </div>
                    <div className="text-right font-mono text-xs font-black text-[#FF3366]">
                      {log.timestamp}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}
      </main>

      <CautionTape angle="flat" speed="slow" />
    </div>
  );
}
