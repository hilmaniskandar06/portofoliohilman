-- Hapus tabel yang ada (jika Anda ingin reset ulang)
DROP TABLE IF EXISTS projects;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS headline;

-- Tabel Headline
CREATE TABLE headline (
  id integer PRIMARY KEY DEFAULT 1,
  title text NOT NULL,
  subtitle text,
  description text,
  image_url text
);

-- Tabel Kategori (Hanya menyimpan kategori kustom, tanpa "Semua")
CREATE TABLE categories (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text UNIQUE NOT NULL
);

-- Tabel Proyek
CREATE TABLE projects (
  id text PRIMARY KEY,
  title text NOT NULL,
  category text NOT NULL,
  bg_color text,
  description text,
  link text,
  image_url text,
  video_url text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Mengizinkan akses publik untuk baca/tulis di tabel tanpa RLS (Hanya untuk keperluan portofolio tanpa autentikasi user).
-- PERINGATAN: Di aplikasi produksi sungguhan, aktifkan RLS dan atur policies.
ALTER TABLE headline DISABLE ROW LEVEL SECURITY;
ALTER TABLE categories DISABLE ROW LEVEL SECURITY;
ALTER TABLE projects DISABLE ROW LEVEL SECURITY;

-- Insert Default Data
INSERT INTO headline (id, title, subtitle, description, image_url) 
VALUES (1, 'Desain Minimalis Modern.', 'Menciptakan pengalaman digital yang menyenangkan.', 'Berfokus pada pembuatan antarmuka berkelas yang menyeimbangkan keanggunan estetika dengan kejelasan fungsional. Spesialisasi dalam UI/UX, branding, dan grafis gerak.', '')
ON CONFLICT (id) DO NOTHING;

INSERT INTO categories (name) VALUES 
('UI/UX Design'), ('Branding'), ('Typography'), ('Motion'), ('Web Design'), ('App Design'), ('Product'), ('Editorial')
ON CONFLICT DO NOTHING;

-- Opsional: Anda dapat menginsert projects default secara manual jika diperlukan.
