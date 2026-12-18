-- KHATULISTIWA ALLEYCAT DATABASE SCHEMA (SUPABASE POSTGRES)

-- 1. Table: Checkpoints (Dinamis 4-6 titik checkpoint)
CREATE TABLE IF NOT EXISTS public.checkpoints (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  location_hint TEXT NOT NULL,
  order_index INT NOT NULL,
  marshal_code VARCHAR(10) DEFAULT '6666',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Seed Default Checkpoints (Pontianak - Kota Khatulistiwa)
INSERT INTO public.checkpoints (name, location_hint, order_index, marshal_code) VALUES
('START / HQ - TUGU KHATULISTIWA', 'Pelataran Monumen Khatulistiwa, Siantan', 0, '1312'),
('CP 1 - JEMBATAN KAPUAS I', 'Pangkal jembatan arah Simpang Tanjung Raya', 1, '1312'),
('CP 2 - WATERFRONT TAMAN ALUN KAPUAS', 'Dermaga apung depan pelabuhan', 2, '1312'),
('CP 3 - KERATON KADRIAH', 'Gerbang Utama Kampung Beting', 3, '1312'),
('CP 4 - PASAR TENGAH & FLAMBOYAN', 'Pertigaan ruko kopi legendaris', 4, '1312'),
('FINISH / PODIUM - TUGU DIGULIS UNTAN', 'Bundaran Tugu Bambu Runcing Digulis', 5, '1312')
ON CONFLICT DO NOTHING;

-- 2. Table: Riders (Peserta Balapan)
CREATE TABLE IF NOT EXISTS public.riders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  spoke_card_number SERIAL UNIQUE,
  full_name VARCHAR(150) NOT NULL,
  whatsapp VARCHAR(30) NOT NULL,
  email VARCHAR(150) NOT NULL,
  emergency_contact_name VARCHAR(150) NOT NULL,
  emergency_contact_phone VARCHAR(30) NOT NULL,
  team_community VARCHAR(100),
  race_category VARCHAR(50) NOT NULL, -- FIXED_OPEN, FIXED_BRAKELESS, TRACKLOCROSS, WOMEN_OPEN
  jersey_size VARCHAR(10) NOT NULL, -- S, M, L, XL, XXL
  blood_type VARCHAR(10) NOT NULL, -- A+, B+, AB+, O+, etc.
  payment_proof_url TEXT,
  status VARCHAR(20) DEFAULT 'approved', -- pending, approved, rejected
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Table: Checkpoint Logs (Log Waktu Kedatangan Rider di Checkpoint)
CREATE TABLE IF NOT EXISTS public.checkpoint_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  rider_spoke_card INT NOT NULL REFERENCES public.riders(spoke_card_number) ON DELETE CASCADE,
  checkpoint_id INT NOT NULL REFERENCES public.checkpoints(id) ON DELETE CASCADE,
  checked_in_at TIMESTAMPTZ DEFAULT NOW(),
  marshal_note TEXT,
  UNIQUE (rider_spoke_card, checkpoint_id)
);

-- 4. Table: Merchandise (Katalog Produk Streetwear/Parts)
CREATE TABLE IF NOT EXISTS public.merchandise (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  category VARCHAR(50) NOT NULL,
  price INT NOT NULL,
  description TEXT,
  image_url TEXT,
  sku VARCHAR(50) UNIQUE NOT NULL,
  sizes TEXT[] DEFAULT '{"S","M","L","XL","XXL"}',
  stock_status VARCHAR(30) DEFAULT 'IN_STOCK',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Storage Bucket for Payment Proofs
-- Run in Supabase SQL Editor:
-- INSERT INTO storage.buckets (id, name, public) VALUES ('payment-proofs', 'payment-proofs', true);
