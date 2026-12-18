"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/ui/Navbar";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { CautionTape } from "@/components/ui/CautionTape";
import { GrainyBackground } from "@/components/ui/GrainyBackground";
import { WildStreetRaceAnimation } from "@/components/WildStreetRaceAnimation";

export default function HomePage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const checkpointsList = [
    {
      num: "00",
      name: "START / HQ - TUGU KHATULISTIWA",
      location: "Monumen Khatulistiwa, Siantan",
      desc: "Titik kumpul seluruh rider, registrasi ulang spoke card, dan briefing manifesto jalur rahasia.",
      badge: "START LINE",
    },
    {
      num: "01",
      name: "CP 1 - JEMBATAN KAPUAS I",
      location: "Pangkal jembatan Simpang Tanjung Raya",
      desc: "Tanjakan ekstrem jembatan ikonik Pontianak melawan angin malam Sungai Kapuas.",
      badge: "CLIMB SPRINT",
    },
    {
      num: "02",
      name: "CP 2 - WATERFRONT ALUN KAPUAS",
      location: "Dermaga apung depan pelabuhan",
      desc: "Koridor sempit dermaga kayu & semen, manuver cepat menghindari pengunjung malam.",
      badge: "TECHNICAL DOCK",
    },
    {
      num: "03",
      name: "CP 3 - KERATON KADRIAH",
      location: "Gerbang utama Kampung Beting",
      desc: "Gang sempit perkampungan panggung air legendaris dengan tikungan tajam 90 derajat.",
      badge: "ALLEYWAY MAZE",
    },
    {
      num: "04",
      name: "CP 4 - PASAR TENGAH & FLAMBOYAN",
      location: "Pertigaan ruko warung kopi Gajah Mada",
      desc: "Aspal basah kawasan pasar malam komersil tersibuk, adu akselerasi antar traffic.",
      badge: "NIGHT MARKET",
    },
    {
      num: "05",
      name: "FINISH / PODIUM - TUGU DIGULIS UNTAN",
      location: "Bundaran Tugu Bambu Runcing Digulis",
      desc: "Garis akhir penentuan podium kehormatan Khatulistiwa Alleycat 2026.",
      badge: "PODIUM FINISH",
    },
  ];

  const raceTimeline = [
    { time: "19:30 WIB", title: "REGISTRASI ULANG & SPOKE CARD", note: "Pengambilan kartu nomor punggung di HQ Siantan" },
    { time: "20:45 WIB", title: "BRIEFING MANIFESTO JALANAN", note: "Pembagian lembar manifesto rute rahasia & safety briefing" },
    { time: "21:30 WIB", title: "MASS START FLAG-OFF", note: "Pelepasan serentak 100 rider menembus malam Pontianak" },
    { time: "23:00 WIB", title: "CUT-OFF TIME CHECKPOINT", note: "Batas akhir pengumpulan stempel pos oleh marshal" },
    { time: "23:30 WIB", title: "PODIUM CEREMONY & BEERS", note: "Penyerahan piala dan selebrasi di Bundaran Digulis" },
  ];

  const raceRules = [
    {
      num: "01",
      title: "FIXED GEAR DEDICATION",
      desc: "Sepeda wajib bertipe fixed gear (drivetrain paten tanpa freewheel). Rasio gear bebas sesuai taktik tanjakan dan sprint masing-masing rider.",
    },
    {
      num: "02",
      title: "BRAKELESS PURITY",
      desc: "Untuk kelas Fixed Brakeless, dilarang keras memasang rem depan maupun belakang. Pengereman sepenuhnya mengandalkan teknik skid & backpedal murni.",
    },
    {
      num: "03",
      title: "SAFETY & GOLONGAN DARAH",
      desc: "Wajib menggunakan helm pelindung kepala dan mencantumkan golongan darah pada spoke card demi keselamatan evakuasi darurat tim medis.",
    },
    {
      num: "04",
      title: "RESPEK MARSHAL POS",
      desc: "Stempel checkpoint sah hanya diterbitkan oleh marshal resmi yang memegang portal PIN sistem. Rider dilarang melewati rute pintas terlarang.",
    },
  ];

  const faqs = [
    {
      q: "APA ITU KHATULISTIWA ALLEYCAT RACE?",
      a: "Khatulistiwa Alleycat adalah balapan sepeda malam hari tanpa rute tetap yang mereplikasi pekerjaan kurir sepeda perkotaan. Rider harus merancang rute tercepat sendiri untuk mengunjungi 5 checkpoint di berbagai penjuru Pontianak.",
    },
    {
      q: "BAGAIMANA JIKA KUOTA 100 RIDER HABIS?",
      a: "Sistem registrasi akan otomatis mengunci slot ke status SOLD OUT secara real-time. Tidak ada penambahan kuota di tempat demi menjaga ketertiban lalu lintas jalanan.",
    },
    {
      q: "BAGAIMANA CARA MELIHAT SKOR LIVE SAAT BALAPAN?",
      a: "Penonton dan tim dapat membuka halaman Live Scoreboard (/live). Data diperbarui otomatis setiap kali marshal di pos jalanan menginput nomor spoke card Anda.",
    },
    {
      q: "APAKAH MERCHANDISE DAPAT DIBELI DI LOKASI?",
      a: "Stok merchandise terbatas. Kami menyarankan pemesanan langsung melalui halaman katalog merchandise resmi yang terhubung langsung ke panitia via WhatsApp.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-[#0A0A0A] dark:text-[#FDFBF7] transition-colors duration-150">
      <Navbar />

      <main className="flex-grow">
        {/* HERO SECTION */}
        <section className="relative px-4 pt-10 pb-16 md:pt-16 md:pb-24 max-w-7xl mx-auto overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Massive Headline & CTAs */}
            <div className="lg:col-span-8 flex flex-col items-start gap-5">
              
              {/* Zine Tag */}
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="pink" size="md">
                  ★ STREET RACE 2026 ★
                </Badge>
                <Badge variant="black" size="md">
                  FIXED GEAR ONLY
                </Badge>
                <span className="text-xs font-mono font-bold bg-[#E9FA00] text-[#0A0A0A] border-2 border-[#0A0A0A] dark:border-[#FDFBF7] px-2 py-0.5 shadow-[2px_2px_0px_#0A0A0A] dark:shadow-[2px_2px_0px_#E9FA00]">
                  PONTIANAK SPEEDWAY
                </span>
              </div>

              {/* Ultra-bold Display Headline */}
              <h1 className="font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl uppercase tracking-tighter leading-[0.9] text-[#0A0A0A] dark:text-[#FDFBF7]">
                KHATULISTIWA <br />
                <span className="bg-[#E9FA00] text-[#0A0A0A] px-2 border-4 border-[#0A0A0A] dark:border-[#FDFBF7] inline-block mt-1 shadow-[6px_6px_0px_#0A0A0A] dark:shadow-[6px_6px_0px_#E9FA00]">
                  ALLEYCAT
                </span>
              </h1>

              {/* Sub-headline */}
              <p className="font-mono text-base md:text-xl font-bold text-[#0A0A0A] dark:text-[#FDFBF7] max-w-2xl bg-[#FFFFFF] dark:bg-[#161616] p-3 border-3 border-[#0A0A0A] dark:border-[#FDFBF7] shadow-[4px_4px_0px_#0A0A0A] dark:shadow-[4px_4px_0px_#E9FA00]">
                Balapan sepeda fixed-gear malam hari paling liar di garis Khatulistiwa, Pontianak.
                Tanpa rem, tanpa master, berpacu menembus checkpoint jalanan kota.
              </p>

              {/* Core Feature CTAs */}
              <div className="flex flex-wrap gap-4 pt-2">
                <Link href="/register">
                  <Button variant="yellow" size="xl" shadowSize="lg">
                    DAFTAR SEKARANG →
                  </Button>
                </Link>
                <Link href="/live">
                  <Button variant="black" size="xl" shadowSize="lg">
                    PAPAN SKOR LIVE ⚡
                  </Button>
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-mono font-bold">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 bg-[#E9FA00] border-2 border-[#0A0A0A] dark:border-[#FDFBF7]"></span>
                  KUOTA: 100 RIDER
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 bg-[#FF3366] border-2 border-[#0A0A0A] dark:border-[#FDFBF7]"></span>
                  WAJIB GOLONGAN DARAH
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 bg-[#FF6600] border-2 border-[#0A0A0A] dark:border-[#FDFBF7]"></span>
                  SSR REAL-TIME SCORE
                </span>
              </div>
            </div>

            {/* Right Column: Visual Poster Card & Official Skull Vector */}
            <div className="lg:col-span-4 relative flex justify-center">
              {/* Jagged Punk Star Floating */}
              <div className="absolute -top-6 -right-2 w-20 h-20 md:w-28 md:h-28 z-20 pointer-events-none transform rotate-12">
                <Image
                  src="/star-jagged.svg"
                  alt="Punk Jagged Star"
                  fill
                  className="object-contain"
                />
              </div>

              {/* Logo Card with Neobrutalism Border & Shadow */}
              <div className="relative w-full max-w-xs md:max-w-sm bg-[#FFFFFF] dark:bg-[#161616] border-4 border-[#0A0A0A] dark:border-[#FDFBF7] p-6 shadow-[8px_8px_0px_#0A0A0A] dark:shadow-[8px_8px_0px_#E9FA00] flex flex-col items-center text-center">
                <div className="w-full bg-[#0A0A0A] dark:bg-[#E9FA00] text-[#E9FA00] dark:text-[#0A0A0A] py-1.5 px-3 font-display font-black text-sm uppercase mb-4 tracking-widest">
                  OFFICIAL INSIGNIA // 2026
                </div>

                <div className="relative w-48 h-48 md:w-56 md:h-56 mb-4">
                  <Image
                    src="/logo-alleycat.svg"
                    alt="Khatulistiwa Skull Logo"
                    fill
                    className="object-contain drop-shadow-[4px_4px_0px_#0A0A0A]"
                    priority
                  />
                </div>

                <div className="border-t-3 border-[#0A0A0A] dark:border-[#FDFBF7] w-full pt-3 flex items-center justify-between font-mono text-xs font-bold">
                  <span className="text-[#FF3366]">RAW STREET VIBE</span>
                  <span className="text-[#0A0A0A] dark:text-[#FDFBF7]">FIXED GEAR ONLY</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* SECTION DIVIDER: CAUTION TAPE */}
        <CautionTape angle="slight-right" speed="normal" />

        {/* SECTION: 4 FITUR UTAMA SISTEM */}
        <section className="px-4 py-16 max-w-7xl mx-auto">
          <div data-anime-scroll="slide-right" className="mb-8">
            <Badge variant="black" size="md">
              PORTAL EVENT & AKSES
            </Badge>
            <h2 className="font-display font-black text-3xl md:text-5xl uppercase tracking-tight mt-2 text-[#0A0A0A] dark:text-[#FDFBF7]">
              FITUR UTAMA ACARA
            </h2>
            <p className="font-mono text-sm md:text-base text-[#555] dark:text-[#AAAAAA] mt-1">
              Seluruh kebutuhan pendaftaran, pantauan live race day, merchandise, dan arsip foto jalanan.
            </p>
          </div>

          <div data-anime-scroll="stagger-cards" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Feature 1 */}
            <Card
              variant="white"
              shadow="lg"
              title="01. REGISTRASI RIDER"
              badge="FASE RESMI // OPEN"
              badgeColor="yellow"
              className="flex flex-col justify-between"
            >
              <div className="space-y-3 font-mono text-sm text-[#0A0A0A] dark:text-[#FDFBF7]">
                <p>
                  Form pendaftaran peserta dengan validasi ketat, kuota real-time 100 rider, dan pengamanan data evakuasi.
                </p>
                <ul className="text-xs space-y-1 font-bold list-disc list-inside text-[#333] dark:text-[#CCCCCC]">
                  <li>Wajib: Golongan Darah (Safety)</li>
                  <li>Bukti Transfer Verifikasi Langsung</li>
                  <li>Spoke Card & Race Pack Resmi</li>
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t-2 border-[#0A0A0A] dark:border-[#FDFBF7]">
                <Link href="/register" className="block">
                  <Button variant="yellow" fullWidth size="md">
                    FORM REGISTRASI →
                  </Button>
                </Link>
              </div>
            </Card>

            {/* Feature 2 */}
            <Card
              variant="white"
              shadow="lg"
              title="02. PAPAN SKOR LIVE"
              badge="SSR & REAL-TIME"
              badgeColor="pink"
              className="flex flex-col justify-between"
            >
              <div className="space-y-3 font-mono text-sm text-[#0A0A0A] dark:text-[#FDFBF7]">
                <p>
                  Papan skor real-time dengan Next.js Server-Side Rendering untuk menahan traffic puncak hari balap.
                </p>
                <ul className="text-xs space-y-1 font-bold list-disc list-inside text-[#333] dark:text-[#CCCCCC]">
                  <li>Live Ticking Stopwatch Balapan</li>
                  <li>Monitoring 6 Pos Checkpoint</li>
                  <li>Passport & Split Time Rider</li>
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t-2 border-[#0A0A0A] dark:border-[#FDFBF7]">
                <Link href="/live" className="block">
                  <Button variant="pink" fullWidth size="md">
                    LIHAT PAPAN SKOR →
                  </Button>
                </Link>
              </div>
            </Card>

            {/* Feature 3 */}
            <Card
              variant="white"
              shadow="lg"
              title="03. KATALOG MERCH"
              badge="SHIPPING LABEL"
              badgeColor="blue"
              className="flex flex-col justify-between"
            >
              <div className="space-y-3 font-mono text-sm text-[#0A0A0A] dark:text-[#FDFBF7]">
                <p>
                  Katalog kaos, stiker, dan part sepeda dengan card bergaya label pengiriman kargo industri.
                </p>
                <ul className="text-xs space-y-1 font-bold list-disc list-inside text-[#333] dark:text-[#CCCCCC]">
                  <li>Barcode & stempel industri</li>
                  <li>Pilihan ukuran & varian</li>
                  <li>Direct Order WhatsApp resmi</li>
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t-2 border-[#0A0A0A] dark:border-[#FDFBF7]">
                <Link href="/merch" className="block">
                  <Button variant="blue" fullWidth size="md">
                    KATALOG MERCHANDISE →
                  </Button>
                </Link>
              </div>
            </Card>

            {/* Feature 4 */}
            <Card
              variant="white"
              shadow="lg"
              title="04. ARSIP GALERI"
              badge="POLAROID DRAG"
              badgeColor="black"
              className="flex flex-col justify-between"
            >
              <div className="space-y-3 font-mono text-sm text-[#0A0A0A] dark:text-[#FDFBF7]">
                <p>
                  Dokumentasi liar B/W ber-grain tinggi yang bisa diseret, dilempar, dan ditumpuk bebas di layar.
                </p>
                <ul className="text-xs space-y-1 font-bold list-disc list-inside text-[#333] dark:text-[#CCCCCC]">
                  <li>Framer Motion physics canvas</li>
                  <li>Foto cetakan polaroid berantakan</li>
                  <li>Estetika raw zine street culture</li>
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t-2 border-[#0A0A0A] dark:border-[#FDFBF7]">
                <Link href="/gallery" className="block">
                  <Button variant="black" fullWidth size="md">
                    ARSIP POLAROID →
                  </Button>
                </Link>
              </div>
            </Card>

          </div>
        </section>

        {/* ANIME.JS CLIENT-SIDE WILD ANIMATION ARENA */}
        <WildStreetRaceAnimation />

        {/* SECTION DIVIDER */}
        <CautionTape angle="slight-left" speed="slow" reverse />

        {/* SECTION: RUNDOWN & JADWAL RESMI HARI-H */}
        <section className="px-4 py-16 max-w-7xl mx-auto">
          <div className="mb-10 text-center">
            <Badge variant="yellow" size="lg">
              RACE DAY SCHEDULE
            </Badge>
            <h2 className="font-display font-black text-4xl md:text-6xl uppercase tracking-tight mt-3 text-[#0A0A0A] dark:text-[#FDFBF7]">
              RUNDOWN MALAM BALAPAN
            </h2>
            <p className="font-mono text-sm md:text-base text-[#333] dark:text-[#CCCCCC] max-w-2xl mx-auto mt-2">
              Jadwal pelaksanaan Khatulistiwa Alleycat 2026. Keterlambatan saat registrasi ulang berakibat diskualifikasi spoke card.
            </p>
          </div>

          <div data-anime-scroll="stagger-cards" className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {raceTimeline.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#FFFFFF] dark:bg-[#161616] border-4 border-[#0A0A0A] dark:border-[#FDFBF7] p-4 shadow-[4px_4px_0px_#0A0A0A] dark:shadow-[4px_4px_0px_#E9FA00] flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-black px-2 py-0.5 bg-[#E9FA00] text-[#0A0A0A] border-2 border-[#0A0A0A] inline-block mb-3">
                    {item.time}
                  </span>
                  <h3 className="font-display font-black text-lg uppercase leading-tight mb-2">
                    {item.title}
                  </h3>
                  <p className="font-mono text-xs text-[#555] dark:text-[#AAA]">
                    {item.note}
                  </p>
                </div>
                <div className="mt-4 pt-2 border-t-2 border-[#0A0A0A] dark:border-[#FDFBF7] font-mono text-[10px] font-bold text-[#888]">
                  TAHAP 0{idx + 1} // RESMI
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION: 6 CHECKPOINTS ROUTE BREAKDOWN */}
        <section className="px-4 py-16 max-w-7xl mx-auto">
          <div className="mb-10">
            <Badge variant="pink" size="md">
              PETA RUTE CHECKPOINT
            </Badge>
            <h2 className="font-display font-black text-4xl md:text-6xl uppercase tracking-tight mt-2 text-[#0A0A0A] dark:text-[#FDFBF7]">
              6 TITIK POS JALANAN LIAR
            </h2>
            <p className="font-mono text-sm md:text-base text-[#555] dark:text-[#AAAAAA] mt-1">
              Rute tidak ditentukan oleh panitia. Rider wajib mengatur navigasi tercepat sendiri melalui 6 titik berikut.
            </p>
          </div>

          <div data-anime-scroll="stagger-cards" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {checkpointsList.map((cp) => (
              <div
                key={cp.num}
                className="bg-[#FFFFFF] dark:bg-[#161616] border-4 border-[#0A0A0A] dark:border-[#FDFBF7] p-5 shadow-[6px_6px_0px_#0A0A0A] dark:shadow-[6px_6px_0px_#E9FA00] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between border-b-3 border-[#0A0A0A] dark:border-[#FDFBF7] pb-2 mb-3">
                    <span className="font-mono text-xs font-black px-2 py-0.5 bg-[#0A0A0A] text-[#E9FA00] border border-[#0A0A0A]">
                      POS {cp.num}
                    </span>
                    <span className="font-mono text-xs font-black text-[#FF3366]">
                      {cp.badge}
                    </span>
                  </div>

                  <h3 className="font-display font-black text-xl uppercase tracking-tight leading-tight">
                    {cp.name}
                  </h3>
                  <div className="font-mono text-xs font-bold text-[#555] dark:text-[#AAA] mt-1">
                    📍 {cp.location}
                  </div>
                  <p className="font-mono text-xs text-[#333] dark:text-[#CCC] mt-3">
                    {cp.desc}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t-2 border-[#0A0A0A] dark:border-[#FDFBF7] flex items-center justify-between text-[10px] font-mono font-bold">
                  <span>MARSHAL STAMP POINT</span>
                  <Link href="/live" className="text-[#FF3366] hover:underline font-black">
                    PANTAU LIVE POS →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION: RULES OF THE STREET */}
        <section className="px-4 py-16 max-w-7xl mx-auto">
          <div className="mb-10 text-center">
            <Badge variant="black" size="lg">
              STREET MANIFESTO
            </Badge>
            <h2 className="font-display font-black text-4xl md:text-6xl uppercase tracking-tight mt-3 text-[#0A0A0A] dark:text-[#FDFBF7]">
              REGULASI RESMI ALLEYCAT
            </h2>
            <p className="font-mono text-sm md:text-base text-[#333] dark:text-[#CCCCCC] max-w-2xl mx-auto mt-2">
              Empat pilar aturan jalanan yang wajib ditaati setiap rider Khatulistiwa Alleycat demi martabat dan keselamatan bersama.
            </p>
          </div>

          <div data-anime-scroll="stagger-cards" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {raceRules.map((rule) => (
              <div
                key={rule.num}
                className="bg-[#E9FA00] text-[#0A0A0A] border-4 border-[#0A0A0A] dark:border-[#FDFBF7] p-5 shadow-[6px_6px_0px_#0A0A0A] dark:shadow-[6px_6px_0px_#E9FA00] flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-black px-2 py-0.5 bg-[#0A0A0A] text-[#E9FA00] inline-block mb-3">
                    RULE #{rule.num}
                  </span>
                  <h3 className="font-display font-black text-xl uppercase tracking-tight mb-2">
                    {rule.title}
                  </h3>
                  <p className="font-mono text-xs font-bold text-[#222]">
                    {rule.desc}
                  </p>
                </div>
                <div className="mt-4 pt-2 border-t-2 border-[#0A0A0A] font-mono text-[10px] font-black uppercase text-[#FF3366]">
                  PELANGGARAN = DNF MUTLAK
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION: FAQ ACCORDION */}
        <section data-anime-scroll="slide-right" className="px-4 py-16 max-w-4xl mx-auto">
          <div className="mb-8">
            <Badge variant="yellow" size="md">
              INFORMASI & TANYA JAWAB
            </Badge>
            <h2 className="font-display font-black text-3xl md:text-5xl uppercase tracking-tight mt-2 text-[#0A0A0A] dark:text-[#FDFBF7]">
              PERTANYAAN UMUM
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="border-4 border-[#0A0A0A] dark:border-[#FDFBF7] bg-[#FFFFFF] dark:bg-[#161616] shadow-[4px_4px_0px_#0A0A0A] dark:shadow-[4px_4px_0px_#E9FA00]"
              >
                <button
                  type="button"
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full text-left p-4 font-display font-black text-base md:text-lg uppercase flex items-center justify-between gap-4 cursor-pointer hover:bg-[#FFFDE6] dark:hover:bg-[#222] transition-colors"
                >
                  <span>{faq.q}</span>
                  <span className="text-xl font-mono">{activeFaq === idx ? "−" : "+"}</span>
                </button>
                {activeFaq === idx && (
                  <div className="p-4 pt-0 font-mono text-xs md:text-sm text-[#444] dark:text-[#CCC] border-t-2 border-[#0A0A0A] dark:border-[#FDFBF7] bg-[#FDFBF7] dark:bg-[#1B1B1B]">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* BOTTOM CALL TO ACTION BANNER */}
        <section data-anime-scroll="stamp" className="px-4 py-12 max-w-7xl mx-auto">
          <div className="bg-[#0A0A0A] text-[#E9FA00] border-4 border-[#0A0A0A] dark:border-[#FDFBF7] p-8 md:p-12 shadow-[8px_8px_0px_#FF3366] text-center">
            <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight">
              KUOTA HANYA 100 RIDER TERPILIH
            </h2>
            <p className="font-mono text-sm md:text-base font-bold text-[#FDFBF7] max-w-xl mx-auto mt-2">
              Jangan sampai gigit jari di pinggir jalan. Amankan nomor spoke card resmi Anda sekarang sebelum server terkunci otomatis!
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/register">
                <Button variant="yellow" size="xl" shadowSize="lg">
                  DAFTAR RIDER SEKARANG ⚡
                </Button>
              </Link>
              <Link href="/live">
                <Button variant="white" size="xl" shadowSize="lg">
                  PANTAU PAPAN SKOR →
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t-4 border-[#0A0A0A] dark:border-[#FDFBF7] bg-[#0A0A0A] dark:bg-[#000000] text-[#FDFBF7] py-8 px-4 transition-colors">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs">
          <div className="flex items-center gap-3">
            <span className="bg-[#E9FA00] text-[#0A0A0A] font-black px-2 py-1 border-2 border-[#FDFBF7]">
              KHATULISTIWA
            </span>
            <span>ALLEYCAT 2026 // ALL RIGHTS RESERVED</span>
          </div>
          <div className="text-[#888888]">
            BUILT WITH NEXT.JS 16 // NEOBRUTALISM SYSTEM // PONTIANAK, INDONESIA
          </div>
        </div>
      </footer>
    </div>
  );
}
