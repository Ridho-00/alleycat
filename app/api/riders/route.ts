import { NextRequest, NextResponse } from "next/server";
import { supabase, isSupabaseConfigured, RiderRecord } from "@/lib/supabase";

// In-memory / mock store for initial fallback if Supabase is not yet connected
const MAX_QUOTA = 100;

// Seed some initial demo registrations so quota shows realistic progress (e.g. 78/100)
let mockRidersStore: Array<Partial<RiderRecord>> = [
  {
    id: "mock-1",
    spoke_card_number: 1,
    full_name: "Rendy Pratama",
    whatsapp: "081234567890",
    email: "rendy@trackpontianak.id",
    blood_type: "O+",
    race_category: "FIXED_OPEN",
    jersey_size: "L",
    status: "approved",
    created_at: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
  {
    id: "mock-2",
    spoke_card_number: 2,
    full_name: "Arya Saputra",
    whatsapp: "081298765432",
    email: "arya@kapuasfixed.com",
    blood_type: "A+",
    race_category: "FIXED_BRAKELESS",
    jersey_size: "M",
    status: "approved",
    created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: "mock-3",
    spoke_card_number: 3,
    full_name: "Dinda Maharani",
    whatsapp: "081377889900",
    email: "dinda@borneopedal.com",
    blood_type: "B+",
    race_category: "WOMEN_OPEN",
    jersey_size: "S",
    status: "approved",
    created_at: new Date(Date.now() - 86400000).toISOString(),
  },
];

// Ensure simulated count represents realistic quota fill (e.g., 78 registered riders)
const BASE_SIMULATED_COUNT = 78;

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const forceSoldOut = searchParams.get("forceSoldOut") === "true";

    if (forceSoldOut) {
      return NextResponse.json({
        total: MAX_QUOTA,
        maxQuota: MAX_QUOTA,
        remaining: 0,
        isSoldOut: true,
      });
    }

    if (isSupabaseConfigured && supabase) {
      const { count, error } = await supabase
        .from("riders")
        .select("*", { count: "exact", head: true })
        .eq("status", "approved");

      if (error) {
        console.error("Supabase count error:", error);
      } else {
        const liveCount = count || 0;
        return NextResponse.json({
          total: liveCount,
          maxQuota: MAX_QUOTA,
          remaining: Math.max(0, MAX_QUOTA - liveCount),
          isSoldOut: liveCount >= MAX_QUOTA,
        });
      }
    }

    // Fallback: simulated count + active in-memory registrations
    const totalCount = BASE_SIMULATED_COUNT + mockRidersStore.length;
    const isSoldOut = totalCount >= MAX_QUOTA;

    return NextResponse.json({
      total: totalCount,
      maxQuota: MAX_QUOTA,
      remaining: Math.max(0, MAX_QUOTA - totalCount),
      isSoldOut,
      riders: mockRidersStore.slice(-5), // last 5 for display
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Gagal mengambil data kuota" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      full_name,
      whatsapp,
      email,
      emergency_contact_name,
      emergency_contact_phone,
      blood_type,
      race_category,
      jersey_size,
      team_community,
      payment_proof_url,
    } = body;

    // Strict validation
    if (
      !full_name ||
      !whatsapp ||
      !email ||
      !emergency_contact_name ||
      !emergency_contact_phone ||
      !blood_type ||
      !race_category ||
      !jersey_size
    ) {
      return NextResponse.json(
        { error: "Semua kolom wajib harus diisi!" },
        { status: 400 }
      );
    }

    // Server-side quota verification
    let currentTotal = BASE_SIMULATED_COUNT + mockRidersStore.length;

    if (isSupabaseConfigured && supabase) {
      const { count } = await supabase
        .from("riders")
        .select("*", { count: "exact", head: true })
        .eq("status", "approved");

      if (count !== null) {
        currentTotal = count;
      }
    }

    if (currentTotal >= MAX_QUOTA) {
      return NextResponse.json(
        {
          error: "KUOTA PENUH! Kuota 100 rider telah tercapai. Pendaftaran resmi ditutup.",
          isSoldOut: true,
        },
        { status: 409 }
      );
    }

    const nextSpokeNumber = currentTotal + 1;

    const newRider = {
      id: `rider-${Date.now()}`,
      spoke_card_number: nextSpokeNumber,
      full_name,
      whatsapp,
      email,
      emergency_contact_name,
      emergency_contact_phone,
      blood_type,
      race_category,
      jersey_size,
      team_community: team_community || "INDEPENDENT RIDER",
      payment_proof_url: payment_proof_url || null,
      status: "approved" as const,
      created_at: new Date().toISOString(),
    };

    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.from("riders").insert([
        {
          spoke_card_number: nextSpokeNumber,
          full_name,
          whatsapp,
          email,
          emergency_contact_name,
          emergency_contact_phone,
          blood_type,
          race_category,
          jersey_size,
          team_community: team_community || "INDEPENDENT RIDER",
          payment_proof_url,
          status: "approved",
        },
      ]).select().single();

      if (error) {
        console.error("Supabase insert error:", error);
      } else if (data) {
        return NextResponse.json({
          success: true,
          rider: data,
          spokeCardNumber: data.spoke_card_number,
        });
      }
    }

    // Fallback store
    mockRidersStore.push(newRider);

    return NextResponse.json({
      success: true,
      rider: newRider,
      spokeCardNumber: nextSpokeNumber,
    });
  } catch (error) {
    console.error("Error creating rider registration:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server saat memproses registrasi." },
      { status: 500 }
    );
  }
}
