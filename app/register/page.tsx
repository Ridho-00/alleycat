"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/ui/Navbar";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Badge } from "@/components/ui/Badge";
import { CautionTape } from "@/components/ui/CautionTape";
import { BloodType, RaceCategory, JerseySize } from "@/lib/supabase";

interface RegisteredRiderResult {
  spokeCardNumber: number;
  fullName: string;
  bloodType: string;
  category: string;
  jerseySize: string;
  team: string;
  createdAt: string;
}

export default function RegisterPage() {
  // Quota states
  const [totalRiders, setTotalRiders] = useState<number>(82);
  const maxQuota = 100;
  const [isSoldOut, setIsSoldOut] = useState<boolean>(false);
  const [forceSoldOutTest, setForceSoldOutTest] = useState<boolean>(false);
  const [loadingQuota, setLoadingQuota] = useState<boolean>(true);

  // Form states
  const [fullName, setFullName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [emergencyName, setEmergencyName] = useState("");
  const [emergencyPhone, setEmergencyPhone] = useState("");
  const [bloodType, setBloodType] = useState<BloodType>("O+");
  const [raceCategory, setRaceCategory] = useState<RaceCategory>("FIXED_OPEN");
  const [jerseySize, setJerseySize] = useState<JerseySize>("L");
  const [teamCommunity, setTeamCommunity] = useState("");
  const [paymentFile, setPaymentFile] = useState<File | null>(null);
  const [paymentPreview, setPaymentPreview] = useState<string | null>(null);

  // Submission & validation states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [registeredRider, setRegisteredRider] = useState<RegisteredRiderResult | null>(null);

  // Fetch live quota on mount
  useEffect(() => {
    fetchQuota(forceSoldOutTest);
  }, [forceSoldOutTest]);

  const fetchQuota = async (forced: boolean) => {
    try {
      setLoadingQuota(true);
      const res = await fetch(`/api/riders?forceSoldOut=${forced}`);
      const data = await res.json();
      if (data.total !== undefined) {
        setTotalRiders(data.total);
        setIsSoldOut(data.isSoldOut || forced);
      }
    } catch (err) {
      console.error("Failed to load quota:", err);
    } finally {
      setLoadingQuota(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPaymentFile(file);
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPaymentPreview(reader.result as string);
        };
        reader.readAsDataURL(file);
      } else {
        setPaymentPreview(null);
      }
      // Clear payment error
      setFormErrors((prev) => {
        const updated = { ...prev };
        delete updated.paymentFile;
        return updated;
      });
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};

    if (!fullName.trim()) errors.fullName = "Nama lengkap wajib diisi!";
    if (!whatsapp.trim()) errors.whatsapp = "Nomor WhatsApp aktif wajib diisi!";
    else if (!/^\+?[0-9]{9,15}$/.test(whatsapp.replace(/[\s-]/g, ""))) {
      errors.whatsapp = "Format nomor WhatsApp tidak valid (min 9 digit)!";
    }

    if (!email.trim()) errors.email = "Alamat email wajib diisi!";
    else if (!/\S+@\S+\.\S+/.test(email)) errors.email = "Format email tidak valid!";

    if (!emergencyName.trim()) errors.emergencyName = "Nama kontak darurat wajib diisi untuk standar keamanan!";
    if (!emergencyPhone.trim()) errors.emergencyPhone = "Nomor kontak darurat wajib diisi!";

    if (!bloodType) errors.bloodType = "Golongan darah wajib dipilih!";
    if (!paymentFile) errors.paymentFile = "Bukti transfer pembayaran (struk/screenshot) wajib diunggah!";

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isSoldOut) {
      alert("Pendaftaran sudah ditutup karena kuota telah habis!");
      return;
    }

    if (!validateForm()) {
      window.scrollTo({ top: 350, behavior: "smooth" });
      return;
    }

    try {
      setIsSubmitting(true);

      const payload = {
        full_name: fullName,
        whatsapp,
        email,
        emergency_contact_name: emergencyName,
        emergency_contact_phone: emergencyPhone,
        blood_type: bloodType,
        race_category: raceCategory,
        jersey_size: jerseySize,
        team_community: teamCommunity || "INDEPENDENT",
        payment_proof_url: paymentPreview || "https://supabase-storage-placeholder/proof.jpg",
      };

      const res = await fetch("/api/riders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (!res.ok) {
        if (result.isSoldOut) {
          setIsSoldOut(true);
        }
        setFormErrors({ general: result.error || "Gagal melakukan registrasi" });
        return;
      }

      // Success
      setRegisteredRider({
        spokeCardNumber: result.spokeCardNumber,
        fullName,
        bloodType,
        category: raceCategory,
        jerseySize,
        team: teamCommunity || "INDEPENDENT RIDER",
        createdAt: new Date().toLocaleDateString("id-ID", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
      });

      // Increment count
      setTotalRiders((prev) => Math.min(maxQuota, prev + 1));
      window.scrollTo({ top: 100, behavior: "smooth" });
    } catch (err) {
      setFormErrors({ general: "Terjadi gangguan koneksi. Silakan coba lagi." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const remainingSlots = Math.max(0, maxQuota - totalRiders);
  const percentageFilled = Math.min(100, Math.round((totalRiders / maxQuota) * 100));

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF7] dark:bg-[#0A0A0A] text-[#0A0A0A] dark:text-[#FDFBF7] transition-colors duration-150">
      <Navbar />

      <main className="flex-grow">
        {/* HEADER SECTION */}
        <section className="px-4 pt-10 pb-6 max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b-4 border-[#0A0A0A] dark:border-[#FDFBF7] pb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="yellow" size="sm">
                  FITUR 01 // REGISTRASI
                </Badge>
                <Badge variant="black" size="sm">
                  PONTIANAK 2026
                </Badge>
              </div>
              <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tighter leading-none">
                FORM REGISTRASI RIDER
              </h1>
              <p className="font-mono text-xs sm:text-sm font-bold text-[#555] dark:text-[#AAAAAA] mt-1">
                Khatulistiwa Alleycat • Pontianak Speedway • HTM: Rp 100.000 / Rider
              </p>
            </div>

            {/* Test Toggle for Developer / Reviewer */}
            <div className="bg-[#FFFFFF] dark:bg-[#161616] p-2.5 border-3 border-[#0A0A0A] dark:border-[#FDFBF7] shadow-[3px_3px_0px_#0A0A0A] dark:shadow-[3px_3px_0px_#E9FA00] flex flex-wrap gap-2 items-center">
              <div className="text-[10px] font-mono font-black text-[#FF3366] uppercase w-full">
                ⚙ DEV / REVIEW CHECKPOINT:
              </div>
              <Button
                variant="yellow"
                size="sm"
                onClick={() => {
                  setFullName("Bima Anandita");
                  setWhatsapp("081299887766");
                  setEmail("bima@khatulistiwa.id");
                  setEmergencyName("Citra Lestari");
                  setEmergencyPhone("081344556677");
                  setBloodType("O+");
                  setRaceCategory("FIXED_BRAKELESS");
                  setJerseySize("L");
                  setTeamCommunity("Equator Track Crew Pontianak");
                  setPaymentFile(new File(["demo"], "struk_transfer_demo.png", { type: "image/png" }));
                  setPaymentPreview("/rider-photos/rider-3.svg");
                  setFormErrors({});
                }}
              >
                ⚡ ISI DATA CEPAT (DEMO)
              </Button>
              <Button
                variant={forceSoldOutTest ? "black" : "pink"}
                size="sm"
                onClick={() => setForceSoldOutTest(!forceSoldOutTest)}
              >
                {forceSoldOutTest ? "KEMBALIKAN SLOT TERBUKA" : "TEST MODE: SIMULASI SOLD OUT"}
              </Button>
            </div>
          </div>

          {/* QUOTA PROGRESS BAR (NEOBRUTALISM STYLE) */}
          <div className="mt-6 bg-[#FFFFFF] dark:bg-[#161616] border-4 border-[#0A0A0A] dark:border-[#FDFBF7] p-4 shadow-[4px_4px_0px_#0A0A0A] dark:shadow-[4px_4px_0px_#E9FA00]">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="font-display font-black text-lg sm:text-xl uppercase">
                  STATUS KUOTA RESMI
                </span>
                <span
                  className={`text-xs font-mono font-black px-2 py-0.5 border-2 border-[#0A0A0A] ${
                    isSoldOut
                      ? "bg-[#FF3366] text-[#FDFBF7]"
                      : "bg-[#E9FA00] text-[#0A0A0A]"
                  }`}
                >
                  {isSoldOut ? "SOLD OUT" : "SLOT TERSEDIA"}
                </span>
              </div>
              <div className="font-mono text-sm sm:text-base font-black">
                {loadingQuota ? (
                  "MEMUAT DATA..."
                ) : (
                  <span>
                    TERISI: <strong className="text-[#FF3366]">{totalRiders}</strong> / {maxQuota} RIDER ({percentageFilled}%)
                  </span>
                )}
              </div>
            </div>

            {/* Progress Container */}
            <div className="w-full h-7 bg-[#E5E5E5] dark:bg-[#222222] border-3 border-[#0A0A0A] dark:border-[#FDFBF7] relative overflow-hidden">
              <div
                className={`h-full transition-all duration-300 border-r-3 border-[#0A0A0A] dark:border-[#FDFBF7] ${
                  isSoldOut ? "bg-[#FF3366]" : "bg-[#E9FA00]"
                }`}
                style={{ width: `${percentageFilled}%` }}
              />
              <div className="absolute inset-0 flex items-center justify-center font-mono text-xs font-black uppercase text-[#0A0A0A] mix-blend-difference pointer-events-none">
                {isSoldOut ? "KUOTA PENUH (100%)" : `SISA ${remainingSlots} SLOT LAGI`}
              </div>
            </div>
          </div>
        </section>

        {/* SOLD OUT BANNER IF QUOTA IS REACHED */}
        {isSoldOut && !registeredRider && (
          <section className="px-4 mb-8 max-w-5xl mx-auto">
            <div className="bg-[#FF3366] text-[#FDFBF7] border-4 border-[#0A0A0A] dark:border-[#FDFBF7] p-6 sm:p-8 shadow-[8px_8px_0px_#0A0A0A] dark:shadow-[8px_8px_0px_#E9FA00] text-center">
              <div className="inline-block bg-[#0A0A0A] text-[#E9FA00] px-4 py-1 font-display font-black text-sm uppercase tracking-widest border-2 border-[#FDFBF7] mb-3">
                REGISTRASI RESMI DITUTUP
              </div>
              <h2 className="font-display font-black text-4xl sm:text-6xl uppercase tracking-tighter mb-3 leading-none">
                SOLD OUT // 100 RIDER
              </h2>
              <p className="font-mono text-sm sm:text-base font-bold max-w-2xl mx-auto bg-[#0A0A0A] p-3 border-2 border-[#FDFBF7]">
                Kuota maksimal 100 rider Khatulistiwa Alleycat Pontianak 2026 telah terpenuhi!
                Form pendaftaran telah dinonaktifkan secara otomatis oleh sistem server.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-4">
                <Link href="/live">
                  <Button variant="yellow" size="lg">
                    PANTAU PAPAN SKOR LIVE HARI-H ⚡
                  </Button>
                </Link>
                <Link href="/merch">
                  <Button variant="white" size="lg">
                    CEK MERCHANDISE RESMI →
                  </Button>
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* SUCCESS CONFIRMATION: DIGITAL SPOKE CARD SCREEN */}
        {registeredRider && (
          <section className="px-4 mb-14 max-w-4xl mx-auto">
            <div className="bg-[#E9FA00] text-[#0A0A0A] border-4 border-[#0A0A0A] dark:border-[#FDFBF7] p-4 sm:p-6 mb-6 shadow-[6px_6px_0px_#0A0A0A] dark:shadow-[6px_6px_0px_#E9FA00] text-center">
              <Badge variant="black" size="lg">
                ✓ REGISTRASI BERHASIL // APPROVED
              </Badge>
              <h2 className="font-display font-black text-3xl sm:text-4xl uppercase mt-2">
                SPOKE CARD DIGITAL RESMI TERBIT!
              </h2>
              <p className="font-mono text-xs sm:text-sm font-bold mt-1 text-[#0A0A0A]">
                Tunjukkan kartu ini saat technical meeting & pengambilan spoke card fisik di HQ Tugu Khatulistiwa.
              </p>
            </div>

            {/* REALISTIC SPOKE CARD BADGE */}
            <div className="relative max-w-md mx-auto bg-[#FDFBF7] dark:bg-[#121212] border-6 border-[#0A0A0A] dark:border-[#FDFBF7] p-6 shadow-[10px_10px_0px_#0A0A0A] dark:shadow-[10px_10px_0px_#E9FA00] text-[#0A0A0A] dark:text-[#FDFBF7]">
              {/* Spoke Hole for zip tie */}
              <div className="absolute top-4 right-4 w-6 h-6 rounded-full border-3 border-[#0A0A0A] dark:border-[#FDFBF7] bg-[#E9FA00] flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-[#0A0A0A] dark:bg-[#FDFBF7]" />
              </div>

              {/* Header Header */}
              <div className="border-b-4 border-[#0A0A0A] dark:border-[#FDFBF7] pb-3 mb-4">
                <div className="font-mono text-[11px] font-black tracking-widest text-[#FF3366]">
                  OFFICIAL STREET RACE MANIFEST
                </div>
                <div className="font-display font-black text-2xl uppercase tracking-tight">
                  KHATULISTIWA ALLEYCAT
                </div>
                <div className="font-mono text-xs font-bold text-[#555] dark:text-[#AAAAAA]">
                  PONTIANAK SPEEDWAY // 2026
                </div>
              </div>

              {/* Massive Spoke Number */}
              <div className="bg-[#E9FA00] text-[#0A0A0A] border-4 border-[#0A0A0A] dark:border-[#FDFBF7] py-4 text-center mb-4 shadow-[4px_4px_0px_#0A0A0A]">
                <div className="font-mono text-xs font-black tracking-widest">
                  NOMOR SPOKE CARD
                </div>
                <div className="font-display font-black text-6xl sm:text-7xl leading-none tracking-tighter">
                  #{String(registeredRider.spokeCardNumber).padStart(3, "0")}
                </div>
              </div>

              {/* Rider Details Grid */}
              <div className="space-y-2.5 font-mono text-xs pb-4 border-b-4 border-[#0A0A0A] dark:border-[#FDFBF7]">
                <div className="flex justify-between items-center py-1 border-b border-dashed border-[#0A0A0A] dark:border-[#FDFBF7]">
                  <span className="font-bold text-[#666] dark:text-[#888]">NAMA RIDER:</span>
                  <span className="font-black text-sm uppercase text-[#0A0A0A] dark:text-[#FDFBF7]">
                    {registeredRider.fullName}
                  </span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-dashed border-[#0A0A0A] dark:border-[#FDFBF7]">
                  <span className="font-bold text-[#666] dark:text-[#888]">GOLONGAN DARAH:</span>
                  <span className="font-black text-sm px-2 py-0.5 bg-[#FF3366] text-[#FDFBF7] border-2 border-[#0A0A0A]">
                    {registeredRider.bloodType} (SAFETY CONFIRMED)
                  </span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-dashed border-[#0A0A0A] dark:border-[#FDFBF7]">
                  <span className="font-bold text-[#666] dark:text-[#888]">KATEGORI BALAP:</span>
                  <span className="font-black text-xs px-2 py-0.5 bg-[#4D9FFF] text-[#0A0A0A] border-2 border-[#0A0A0A]">
                    {registeredRider.category}
                  </span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-dashed border-[#0A0A0A] dark:border-[#FDFBF7]">
                  <span className="font-bold text-[#666] dark:text-[#888]">TIM / KOMUNITAS:</span>
                  <span className="font-bold uppercase text-[#0A0A0A] dark:text-[#FDFBF7]">
                    {registeredRider.team}
                  </span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="font-bold text-[#666] dark:text-[#888]">SIZE JERSEY:</span>
                  <span className="font-black text-[#0A0A0A] dark:text-[#FDFBF7]">
                    {registeredRider.jerseySize}
                  </span>
                </div>
              </div>

              {/* Checkpoints Checklist on Spoke Card */}
              <div className="mt-4">
                <div className="font-mono text-[10px] font-black uppercase tracking-wider mb-2 text-[#666] dark:text-[#AAAAAA]">
                  CHECKPOINT MANIFEST (MARSHAL STAMP):
                </div>
                <div className="grid grid-cols-3 gap-1.5 font-mono text-[10px] font-bold">
                  {[
                    "HQ - SIANTAN",
                    "CP1 - KAPUAS I",
                    "CP2 - ALUN KAPUAS",
                    "CP3 - BETING",
                    "CP4 - FLAMBOYAN",
                    "FINISH - DIGULIS",
                  ].map((cp, idx) => (
                    <div
                      key={idx}
                      className="border-2 border-[#0A0A0A] dark:border-[#FDFBF7] p-1 text-center bg-[#FFFFFF] dark:bg-[#1A1A1A]"
                    >
                      <div className="text-[9px] text-[#888]">{idx === 0 ? "START" : idx === 5 ? "FINISH" : `CP ${idx}`}</div>
                      <div className="truncate">{cp}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mock Barcode Graphic */}
              <div className="mt-4 pt-3 border-t-2 border-[#0A0A0A] dark:border-[#FDFBF7] flex items-center justify-between">
                <div className="flex gap-1 h-6 items-center">
                  {[4, 2, 6, 2, 8, 3, 5, 2, 7, 3, 9, 2, 4, 3, 6, 2, 8, 4, 3, 5].map((w, i) => (
                    <span
                      key={i}
                      className="h-full bg-[#0A0A0A] dark:bg-[#FDFBF7]"
                      style={{ width: `${w}px` }}
                    />
                  ))}
                </div>
                <span className="font-mono text-[10px] font-black">
                  AUTH: SEC-2026-PNT
                </span>
              </div>
            </div>

            {/* Post-Registration Actions */}
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Button
                variant="yellow"
                size="lg"
                onClick={() => window.print()}
              >
                🖨 CETAK / SIMPAN SPOKE CARD
              </Button>
              <Link href="/live">
                <Button variant="black" size="lg">
                  MENUJU PAPAN SKOR LIVE ⚡
                </Button>
              </Link>
            </div>
          </section>
        )}

        {/* REGISTRATION FORM CONTAINER */}
        {!registeredRider && (
          <section className="px-4 pb-20 max-w-5xl mx-auto">
            {formErrors.general && (
              <div className="mb-6 p-4 bg-[#FF3366] text-[#FDFBF7] font-mono font-bold text-sm border-4 border-[#0A0A0A] dark:border-[#FDFBF7] shadow-[4px_4px_0px_#0A0A0A]">
                ⚠ ERROR: {formErrors.general}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className={`space-y-8 ${isSoldOut ? "opacity-50 pointer-events-none select-none" : ""}`}
            >
              {/* SECTION 1: IDENTITAS RIDER */}
              <Card
                variant="white"
                shadow="lg"
                title="01. IDENTITAS RIDER"
                badge="WAJIB"
                badgeColor="yellow"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <Input
                      label="NAMA LENGKAP"
                      required
                      placeholder="Contoh: Bima Anandita"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      error={formErrors.fullName}
                      helperText="Nama yang akan tertera pada spoke card dan papan skor resmi."
                    />
                  </div>

                  <Input
                    label="NOMOR WHATSAPP AKTIF"
                    required
                    type="tel"
                    placeholder="Contoh: 081234567890"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    error={formErrors.whatsapp}
                    helperText="Untuk konfirmasi grup briefing & blast checkpoint."
                  />

                  <Input
                    label="ALAMAT EMAIL"
                    required
                    type="email"
                    placeholder="Contoh: bima@fixedgear.id"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    error={formErrors.email}
                    helperText="Tiket e-spoke card akan dikirimkan ke email ini."
                  />
                </div>
              </Card>

              {/* SECTION 2: KEAMANAN & GOLONGAN DARAH (CRITICAL SAFETY) */}
              <Card
                variant="white"
                shadow="lg"
                title="02. STANDAR KEAMANAN STREET RACE"
                badge="SAFETY FIRST"
                badgeColor="pink"
              >
                <div className="mb-4 bg-[#FFF0F3] dark:bg-[#20050B] border-3 border-[#FF3366] p-3 text-xs font-mono font-bold text-[#FF3366] flex items-center gap-2">
                  <span className="text-xl">⚠</span>
                  <span>
                    Balapan di jalan raya memiliki risiko fisik tinggi. Informasi golongan darah & kontak darurat wajib diisi dengan akurat demi penanganan medis cepat saat darurat.
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-1">
                    <Select
                      label="GOLONGAN DARAH"
                      required
                      value={bloodType}
                      onChange={(e) => setBloodType(e.target.value as BloodType)}
                      error={formErrors.bloodType}
                      options={[
                        { value: "O+", label: "O POSITIF (O+)" },
                        { value: "A+", label: "A POSITIF (A+)" },
                        { value: "B+", label: "B POSITIF (B+)" },
                        { value: "AB+", label: "AB POSITIF (AB+)" },
                        { value: "O-", label: "O NEGATIF (O-)" },
                        { value: "A-", label: "A NEGATIF (A-)" },
                        { value: "B-", label: "B NEGATIF (B-)" },
                        { value: "AB-", label: "AB NEGATIF (AB-)" },
                      ]}
                    />
                  </div>

                  <div className="md:col-span-1">
                    <Input
                      label="NAMA KONTAK DARURAT"
                      required
                      placeholder="Contoh: Orang Tua / Pasangan / Sahabat"
                      value={emergencyName}
                      onChange={(e) => setEmergencyName(e.target.value)}
                      error={formErrors.emergencyName}
                    />
                  </div>

                  <div className="md:col-span-1">
                    <Input
                      label="NO HP KONTAK DARURAT"
                      required
                      type="tel"
                      placeholder="Contoh: 081987654321"
                      value={emergencyPhone}
                      onChange={(e) => setEmergencyPhone(e.target.value)}
                      error={formErrors.emergencyPhone}
                    />
                  </div>
                </div>
              </Card>

              {/* SECTION 3: KATEGORI & GEAR */}
              <Card
                variant="white"
                shadow="lg"
                title="03. KATEGORI BALAP & UKURAN JERSEY"
                badge="SPECS"
                badgeColor="blue"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-1">
                    <Select
                      label="KATEGORI BALAPAN"
                      required
                      value={raceCategory}
                      onChange={(e) => setRaceCategory(e.target.value as RaceCategory)}
                      options={[
                        { value: "FIXED_OPEN", label: "FIXED GEAR OPEN (SEMUA RATIO)" },
                        { value: "FIXED_BRAKELESS", label: "FIXED GEAR BRAKELESS (NO BRAKES)" },
                        { value: "TRACKLOCROSS", label: "TRACKLOCROSS / DIRT TYRES" },
                        { value: "WOMEN_OPEN", label: "WOMEN OPEN CATEGORY" },
                      ]}
                    />
                  </div>

                  <div className="md:col-span-1">
                    <Select
                      label="UKURAN OFFICIAL T-SHIRT / JERSEY"
                      required
                      value={jerseySize}
                      onChange={(e) => setJerseySize(e.target.value as JerseySize)}
                      options={[
                        { value: "S", label: "SIZE S (CHEST 48CM)" },
                        { value: "M", label: "SIZE M (CHEST 51CM)" },
                        { value: "L", label: "SIZE L (CHEST 54CM)" },
                        { value: "XL", label: "SIZE XL (CHEST 57CM)" },
                        { value: "XXL", label: "SIZE XXL (CHEST 60CM)" },
                      ]}
                    />
                  </div>

                  <div className="md:col-span-1">
                    <Input
                      label="TIM / KOMUNITAS (OPSIONAL)"
                      placeholder="Contoh: Equator Track Crew"
                      value={teamCommunity}
                      onChange={(e) => setTeamCommunity(e.target.value)}
                      helperText="Bisa dikosongkan jika rider independen"
                    />
                  </div>
                </div>
              </Card>

              {/* SECTION 4: BUKTI PEMBAYARAN & SUPABASE STORAGE */}
              <Card
                variant="white"
                shadow="lg"
                title="04. BUKTI TRANSFER PEMBAYARAN"
                badge="HTM RP 100K"
                badgeColor="yellow"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                  
                  {/* Rekening Tujuan */}
                  <div className="bg-[#E9FA00] text-[#0A0A0A] p-4 border-4 border-[#0A0A0A] dark:border-[#FDFBF7] shadow-[4px_4px_0px_#0A0A0A]">
                    <span className="text-[10px] font-mono font-black uppercase bg-[#0A0A0A] text-[#E9FA00] px-2 py-0.5">
                      REKENING RESMI PANITIA
                    </span>
                    <div className="mt-3 space-y-2 font-mono text-xs">
                      <div>
                        <div className="font-bold text-[#444]">BANK BCA:</div>
                        <div className="font-display font-black text-xl tracking-wider">
                          029 881 7721
                        </div>
                        <div className="font-semibold">A.N. PANITIA ALLEYCAT PONTIANAK</div>
                      </div>
                      <div className="pt-2 border-t-2 border-[#0A0A0A]">
                        <div className="font-bold text-[#444]">BIAYA REGISTRASI:</div>
                        <div className="font-display font-black text-2xl text-[#FF3366]">
                          RP 100.000,-
                        </div>
                        <div className="text-[11px] font-bold">
                          Include: Spoke Card Resmi + T-Shirt Eksklusif + Spoke Sticker Pack + Finisher Beer / Refreshment
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Upload Dropzone */}
                  <div>
                    <label className="font-display font-black text-sm uppercase tracking-wider block mb-1.5">
                      UNGGAH BUKTI TRANSFER (GAMBAR / PDF)
                      <span className="ml-2 text-xs font-mono font-bold text-[#FF3366] bg-[#0A0A0A] px-1.5 py-0.5">
                        WAJIB
                      </span>
                    </label>

                    <div className="relative border-4 border-dashed border-[#0A0A0A] dark:border-[#FDFBF7] p-4 text-center bg-[#FFFFFF] dark:bg-[#161616] hover:bg-[#FFFDE6] dark:hover:bg-[#1F1F1F] transition-colors cursor-pointer">
                      <input
                        type="file"
                        accept="image/*,application/pdf"
                        onChange={handleFileChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                      <div className="flex flex-col items-center justify-center gap-2">
                        <span className="text-3xl">📤</span>
                        <div className="font-display font-black text-sm uppercase">
                          {paymentFile ? paymentFile.name : "KLIK ATAU DRAG BUKTI TRANSFER DISINI"}
                        </div>
                        <div className="font-mono text-xs text-[#666] dark:text-[#AAAAAA]">
                          Format JPG, PNG, WebP, atau PDF (Maks. 5MB)
                        </div>
                      </div>
                    </div>

                    <div className="mt-2 text-center">
                      <button
                        type="button"
                        onClick={() => {
                          setPaymentFile(new File(["demo"], "struk_transfer_bca_demo.png", { type: "image/png" }));
                          setPaymentPreview("/rider-photos/rider-3.svg");
                          setFormErrors((prev) => {
                            const updated = { ...prev };
                            delete updated.paymentFile;
                            return updated;
                          });
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1 font-mono font-bold text-xs bg-[#E9FA00] text-[#0A0A0A] border-2 border-[#0A0A0A] dark:border-[#FDFBF7] shadow-[2px_2px_0px_#0A0A0A] dark:shadow-[2px_2px_0px_#E9FA00] hover:bg-[#FFFFFF] cursor-pointer"
                      >
                        ⚡ PAKAI SAMPLE STRUK TRANSFER (TEST)
                      </button>
                    </div>

                    {paymentPreview && (
                      <div className="mt-3 p-2 bg-[#FFFFFF] dark:bg-[#161616] border-3 border-[#0A0A0A] dark:border-[#FDFBF7]">
                        <div className="text-[10px] font-mono font-black mb-1">PREVIEW BUKTI TRANSFER:</div>
                        <div className="relative w-full h-44 overflow-hidden border border-[#0A0A0A]">
                          <Image
                            src={paymentPreview}
                            alt="Bukti Transfer"
                            fill
                            className="object-contain"
                          />
                        </div>
                      </div>
                    )}

                    {formErrors.paymentFile && (
                      <div className="mt-2 bg-[#FF3366] text-[#FDFBF7] font-mono font-bold text-xs p-1.5 border-2 border-[#0A0A0A]">
                        ⚠ {formErrors.paymentFile}
                      </div>
                    )}
                  </div>

                </div>
              </Card>

              {/* SUBMIT BUTTON */}
              <div className="pt-4">
                <Button
                  type="submit"
                  variant="yellow"
                  size="xl"
                  shadowSize="lg"
                  fullWidth
                  disabled={isSubmitting || isSoldOut}
                >
                  {isSubmitting ? "MEMPROSES REGISTRASI KE SERVER..." : "SUBMIT PENDAFTARAN RIDER →"}
                </Button>
                <p className="text-center font-mono text-xs text-[#666] dark:text-[#AAAAAA] mt-3 font-bold">
                  Dengan mendaftar, Anda menyetujui seluruh ketentuan keselamatan Khatulistiwa Alleycat Pontianak 2026.
                </p>
              </div>
            </form>
          </section>
        )}
      </main>

      <CautionTape angle="flat" speed="slow" />
    </div>
  );
}
