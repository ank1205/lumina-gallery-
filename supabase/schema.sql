-- Create tables
CREATE TABLE IF NOT EXISTS public.categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  icon TEXT NOT NULL,
  image_url TEXT,
  count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.albums (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  image_url TEXT,
  count INTEGER DEFAULT 0,
  is_favorite BOOLEAN DEFAULT FALSE,
  is_hidden BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  url TEXT NOT NULL,
  title TEXT,
  description TEXT,
  date TEXT, -- Keeping as text for now to match mock data, ideally TIMESTAMP
  location TEXT,
  category_id TEXT REFERENCES public.categories(id),
  is_favorite BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.album_photos (
  album_id TEXT REFERENCES public.albums(id) ON DELETE CASCADE,
  photo_id UUID REFERENCES public.photos(id) ON DELETE CASCADE,
  added_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  PRIMARY KEY (album_id, photo_id)
);

-- Basic RLS (Open for now for ease of development, lock down later)
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.albums ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.album_photos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read access" ON public.categories FOR SELECT USING (true);
CREATE POLICY "Public read access" ON public.albums FOR SELECT USING (true);
CREATE POLICY "Public read access" ON public.photos FOR SELECT USING (true);
CREATE POLICY "Public read access" ON public.album_photos FOR SELECT USING (true);

-- Allow authenticated inserts/updates (or anon for testing if needed)
CREATE POLICY "Public insert access" ON public.photos FOR INSERT WITH CHECK (true);
CREATE POLICY "Public update access" ON public.photos FOR UPDATE USING (true);

-- Enable Realtime
alter publication supabase_realtime add table public.photos;
alter publication supabase_realtime add table public.albums;
