import { createClient } from "@supabase/supabase-js";

// Read Supabase environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

// Check if live Supabase credentials exist
export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
  supabaseAnonKey &&
  supabaseUrl !== "https://your-project.supabase.co"
);

// Create client or graceful placeholder
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Types for Khatulistiwa Alleycat Database Schema
export type BloodType = "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-";

export type RaceCategory =
  | "FIXED_OPEN"
  | "FIXED_BRAKELESS"
  | "TRACKLOCROSS"
  | "WOMEN_OPEN";

export type JerseySize = "S" | "M" | "L" | "XL" | "XXL";

export interface RiderRecord {
  id: string;
  spoke_card_number: number;
  full_name: string;
  whatsapp: string;
  email: string;
  emergency_contact_name: string;
  emergency_contact_phone: string;
  team_community?: string;
  race_category: RaceCategory;
  jersey_size: JerseySize;
  blood_type: BloodType;
  payment_proof_url?: string;
  status: "pending" | "approved" | "rejected";
  created_at: string;
}

export interface CheckpointRecord {
  id: number;
  name: string;
  location_hint: string;
  order_index: number;
  marshal_code: string;
  is_active: boolean;
}

export interface CheckpointLogRecord {
  id: string;
  rider_spoke_card: number;
  checkpoint_id: number;
  checked_in_at: string;
  marshal_note?: string;
}

export interface MerchandiseItem {
  id: string;
  name: string;
  category: "APPAREL" | "PARTS" | "ACCESSORIES";
  price: number;
  description: string;
  image_url: string;
  sku: string;
  sizes?: string[];
  stock_status: "IN_STOCK" | "LOW_STOCK" | "SOLD_OUT";
}
