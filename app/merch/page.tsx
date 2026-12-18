"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Navbar } from "@/components/ui/Navbar";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { CautionTape } from "@/components/ui/CautionTape";
import {
  MERCHANDISE_ITEMS,
  MerchandiseItem,
  generateWhatsAppOrderUrl,
} from "@/lib/merchandise-data";

export default function MerchPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  // Track selected size/variant per product ID
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({
    "merch-1": "L",
    "merch-2": "ALL SIZE (ELASTIC BACK)",
    "merch-3": "UNIVERSAL PLATFORM PEDAL",
    "merch-4": "16T (BALANCED ALL-ROUND)",
    "merch-5": "12 PCS ASSORTED SIZES (5CM - 12CM)",
    "merch-6": "49 TEETH // 144 BCD // 1/8\" CHAIN",
  });

  const handleSelectSize = (productId: string, size: string) => {
    setSelectedSizes((prev) => ({
      ...prev,
      [productId]: size,
    }));
  };

  const filteredItems = MERCHANDISE_ITEMS.filter((item) => {
    if (selectedCategory === "ALL") return true;
    return item.category === selectedCategory;
  });

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF7] dark:bg-[#0A0A0A] text-[#0A0A0A] dark:text-[#FDFBF7] transition-colors duration-150">
      <Navbar />

      <main className="flex-grow">
        {/* HEADER SECTION */}
        <section className="px-4 pt-10 pb-6 max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b-4 border-[#0A0A0A] dark:border-[#FDFBF7] pb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="blue" size="sm">
                  FITUR 03 // KATALOG RESMI
                </Badge>
                <Badge variant="black" size="sm">
                  CARGO DISPATCH // PONTIANAK
                </Badge>
              </div>
              <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl uppercase tracking-tighter leading-none">
                KATALOG MERCHANDISE
              </h1>
              <p className="font-mono text-xs sm:text-sm font-bold text-[#555] dark:text-[#AAAAAA] mt-1 max-w-2xl">
                Streetwear resmi, sparepart track bike, dan merchandise eksklusif Khatulistiwa Alleycat 2026.
                Desain produk dikemas dalam label pengiriman kargo industri.
              </p>
            </div>

            {/* Direct Order Info Pill */}
            <div className="bg-[#E9FA00] text-[#0A0A0A] p-3 border-3 border-[#0A0A0A] dark:border-[#FDFBF7] shadow-[4px_4px_0px_#0A0A0A] dark:shadow-[4px_4px_0px_#E9FA00] max-w-xs">
              <div className="font-mono text-[10px] font-black uppercase text-[#FF3366]">
                ℹ CARA PEMESANAN:
              </div>
              <div className="font-mono text-xs font-bold mt-0.5">
                Pilih ukuran/varian pada label kargo, lalu klik tombol <strong>Pesan via WhatsApp</strong> untuk checkout langsung ke panitia.
              </div>
            </div>
          </div>

          {/* CATEGORY FILTER TABS */}
          <div className="mt-6 flex flex-wrap gap-2">
            {[
              { key: "ALL", label: "SEMUA ITEM (6)" },
              { key: "APPAREL", label: "APPAREL & HEADWEAR" },
              { key: "PARTS", label: "BIKE HARDWARE & PARTS" },
              { key: "ACCESSORIES", label: "ZINE & STICKER PACK" },
            ].map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setSelectedCategory(cat.key)}
                className={`
                  px-3.5 py-2 font-display font-black text-xs sm:text-sm uppercase tracking-wider border-3 border-[#0A0A0A] dark:border-[#FDFBF7] cursor-pointer
                  transition-all duration-100 ease-linear
                  ${
                    selectedCategory === cat.key
                      ? "bg-[#4D9FFF] text-[#0A0A0A] shadow-[4px_4px_0px_#0A0A0A] dark:shadow-[4px_4px_0px_#E9FA00] -translate-y-0.5"
                      : "bg-[#FFFFFF] dark:bg-[#161616] text-[#0A0A0A] dark:text-[#FDFBF7] hover:bg-[#4D9FFF] hover:text-[#0A0A0A]"
                  }
                `}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </section>

        {/* SECTION DIVIDER */}
        <CautionTape angle="flat" speed="slow" />

        {/* MERCHANDISE GRID: INDUSTRIAL SHIPPING CARGO LABELS */}
        <section className="px-4 py-12 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => {
              const currentSize = selectedSizes[item.id] || (item.sizes ? item.sizes[0] : "STANDARD");
              const orderUrl = generateWhatsAppOrderUrl(item, currentSize);

              return (
                <div
                  key={item.id}
                  className="relative flex flex-col justify-between bg-[#FFFFFF] dark:bg-[#161616] border-4 border-[#0A0A0A] dark:border-[#FDFBF7] shadow-[8px_8px_0px_#0A0A0A] dark:shadow-[8px_8px_0px_#E9FA00] p-5 md:p-6 group hover:-translate-y-1 transition-all duration-150"
                >
                  {/* CARGO SHIPPING LABEL HEADER (AIR WAYBILL STYLE) */}
                  <div>
                    <div className="flex items-center justify-between border-b-3 border-[#0A0A0A] dark:border-[#FDFBF7] pb-2.5 mb-3">
                      <div>
                        <span className="font-mono text-[10px] font-black uppercase tracking-widest text-[#FF3366] block">
                          AIR WAYBILL // CARGO MANIFEST
                        </span>
                        <span className="font-mono font-black text-xs text-[#0A0A0A] dark:text-[#FDFBF7]">
                          {item.cargoTrackingId}
                        </span>
                      </div>
                      <Badge variant="blue" size="sm">
                        {item.categoryLabel}
                      </Badge>
                    </div>

                    {/* FAKE CARGO BARCODE & ROUTE STRIP */}
                    <div className="bg-[#FDFBF7] dark:bg-[#1E1E1E] p-2 border-2 border-[#0A0A0A] dark:border-[#FDFBF7] mb-4 flex items-center justify-between">
                      <div className="flex gap-1 h-7 items-center">
                        {[5, 2, 8, 3, 6, 2, 7, 3, 9, 2, 4, 3, 7, 2, 8, 4, 3, 5, 2, 6, 3, 7].map((w, i) => (
                          <span
                            key={i}
                            className="h-full bg-[#0A0A0A] dark:bg-[#FDFBF7]"
                            style={{ width: `${w}px` }}
                          />
                        ))}
                      </div>
                      <div className="text-right font-mono text-[10px] font-bold">
                        <div>ORIGIN: <strong className="text-[#FF3366]">PNT (PONTIANAK)</strong></div>
                        <div>DEST: <strong>ID / WORLDWIDE</strong></div>
                      </div>
                    </div>

                    {/* PRODUCT IMAGE / GRAPHIC BOX */}
                    <div className="relative aspect-video sm:aspect-square w-full border-3 border-[#0A0A0A] dark:border-[#FDFBF7] overflow-hidden bg-[#0A0A0A] mb-4">
                      <Image
                        src={item.imageSvg}
                        alt={item.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-200"
                      />

                      {/* Industrial Quality Stamp */}
                      <div className="absolute top-2 right-2 transform rotate-12 bg-[#FF3366] text-[#FDFBF7] border-2 border-[#0A0A0A] px-2 py-0.5 font-display font-black text-[10px] uppercase shadow-[2px_2px_0px_#0A0A0A]">
                        {item.stampText}
                      </div>

                      {/* Stock Status Pill */}
                      <div className="absolute bottom-2 left-2">
                        <span
                          className={`
                            px-2 py-0.5 text-[10px] font-mono font-black uppercase border-2 border-[#0A0A0A]
                            ${
                              item.stockStatus === "LOW_STOCK"
                                ? "bg-[#FF3366] text-[#FDFBF7]"
                                : item.stockStatus === "PRE_ORDER"
                                ? "bg-[#4D9FFF] text-[#0A0A0A]"
                                : "bg-[#E9FA00] text-[#0A0A0A]"
                            }
                          `}
                        >
                          {item.stockText}
                        </span>
                      </div>
                    </div>

                    {/* PRODUCT TITLE & DESCRIPTION */}
                    <div className="mb-4">
                      <div className="font-mono text-[10px] font-black text-[#888] mb-0.5">
                        SKU: {item.sku}
                      </div>
                      <h2 className="font-display font-black text-xl sm:text-2xl uppercase tracking-tight leading-tight">
                        {item.name}
                      </h2>
                      <p className="font-mono text-xs text-[#555] dark:text-[#CCCCCC] mt-1.5 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* PRODUCT SPECS LIST */}
                    <div className="bg-[#FDFBF7] dark:bg-[#1E1E1E] p-3 border-2 border-[#0A0A0A] dark:border-[#FDFBF7] mb-4 font-mono text-[11px]">
                      <div className="font-black text-[10px] text-[#666] dark:text-[#AAAAAA] uppercase mb-1">
                        SPECIFICATIONS & QUALITY INSPECTION:
                      </div>
                      <ul className="space-y-0.5 font-bold">
                        {item.specs.map((spec, sIdx) => (
                          <li key={sIdx} className="flex items-center gap-1.5">
                            <span className="text-[#FF3366]">■</span>
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* PERFORATION TEAR-OFF LINE (INDUSTRIAL SHIPPING DETAIL) */}
                    <div className="relative my-4 border-b-4 border-dashed border-[#0A0A0A] dark:border-[#FDFBF7] flex items-center justify-between">
                      <span className="absolute -top-3 left-4 bg-[#FFFFFF] dark:bg-[#161616] px-2 font-mono text-[10px] font-bold text-[#888]">
                        ✂ GUNTING DISINI // TEAR-OFF COUPON
                      </span>
                    </div>

                    {/* SIZE / VARIANT SELECTOR */}
                    {item.sizes && (
                      <div className="mb-4">
                        <label className="font-mono text-[10px] font-black uppercase text-[#666] dark:text-[#AAAAAA] block mb-1.5">
                          PILIH UKURAN / VARIAN:
                        </label>
                        <div className="flex flex-wrap gap-1.5">
                          {item.sizes.map((sz) => (
                            <button
                              key={sz}
                              type="button"
                              onClick={() => handleSelectSize(item.id, sz)}
                              className={`
                                px-2.5 py-1 text-xs font-mono font-black border-2 border-[#0A0A0A] dark:border-[#FDFBF7] cursor-pointer
                                transition-all duration-100
                                ${
                                  currentSize === sz
                                    ? "bg-[#E9FA00] text-[#0A0A0A] shadow-[2px_2px_0px_#0A0A0A] dark:shadow-[2px_2px_0px_#E9FA00] -translate-y-0.5"
                                    : "bg-[#FDFBF7] dark:bg-[#1E1E1E] text-[#0A0A0A] dark:text-[#FDFBF7] hover:bg-[#E9FA00] hover:text-[#0A0A0A]"
                                }
                              `}
                            >
                              {sz}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* BOTTOM PRICE & WHATSAPP DIRECT CTA */}
                  <div className="pt-3 border-t-3 border-[#0A0A0A] dark:border-[#FDFBF7]">
                    <div className="flex items-baseline justify-between mb-3">
                      <div>
                        <span className="text-[10px] font-mono font-bold text-[#888] block">
                          HARGA RESMI:
                        </span>
                        <span className="font-display font-black text-2xl sm:text-3xl text-[#0A0A0A] dark:text-[#E9FA00] tracking-tight">
                          {item.formattedPrice}
                        </span>
                      </div>
                      <span className="font-mono text-[10px] font-bold text-[#FF3366] bg-[#0A0A0A] px-2 py-0.5">
                        PAJAK TERMASUK
                      </span>
                    </div>

                    {/* WHATSAPP ACTION BUTTON */}
                    <a
                      href={orderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full"
                    >
                      <Button
                        variant="yellow"
                        size="lg"
                        fullWidth
                        shadowSize="md"
                        className="text-xs sm:text-sm tracking-widest font-black"
                      >
                        💬 PESAN VIA WHATSAPP →
                      </Button>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* CUSTOM SHIPPING NOTICE FOOTER BANNER */}
        <section className="px-4 pb-16 max-w-7xl mx-auto">
          <div className="bg-[#E9FA00] text-[#0A0A0A] border-4 border-[#0A0A0A] dark:border-[#FDFBF7] p-6 shadow-[6px_6px_0px_#0A0A0A] dark:shadow-[6px_6px_0px_#E9FA00] flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-display font-black text-2xl sm:text-3xl uppercase">
                PENGIRIMAN DARI GUDANG PONTIANAK
              </h3>
              <p className="font-mono text-xs sm:text-sm font-bold mt-1 text-[#333]">
                Seluruh barang dikirim menggunakan JNE / J&T / SiCepat atau bisa diambil langsung saat race pack collection di Tugu Khatulistiwa.
              </p>
            </div>
            <a
              href="https://wa.me/6281234567890?text=Halo%20Panitia%20Khatulistiwa%20Alleycat,%20saya%20ingin%20tanya%20seputar%20merchandise."
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="black" size="lg">
                HUBUNGI CUSTOMER SERVICE →
              </Button>
            </a>
          </div>
        </section>
      </main>

      <CautionTape angle="flat" speed="slow" />
    </div>
  );
}
