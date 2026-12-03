CREATE TABLE public.players (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  epic_name text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT epic_name_len CHECK (char_length(epic_name) BETWEEN 3 AND 32)
);
CREATE UNIQUE INDEX players_epic_name_lower ON public.players (lower(epic_name));
GRANT SELECT, INSERT ON public.players TO anon, authenticated;
GRANT ALL ON public.players TO service_role;
ALTER TABLE public.players ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view players" ON public.players FOR SELECT USING (true);
CREATE POLICY "Anyone can join" ON public.players FOR INSERT WITH CHECK (char_length(epic_name) BETWEEN 3 AND 32);

CREATE TABLE public.clip_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  epic_name text NOT NULL,
  title text NOT NULL,
  video_url text NOT NULL,
  note text,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT clip_len CHECK (char_length(epic_name) BETWEEN 3 AND 32 AND char_length(title) BETWEEN 2 AND 100 AND char_length(video_url) <= 500 AND video_url ~ '^https://' AND (note IS NULL OR char_length(note) <= 500))
);
GRANT INSERT ON public.clip_submissions TO anon, authenticated;
GRANT SELECT ON public.clip_submissions TO anon, authenticated;
GRANT ALL ON public.clip_submissions TO service_role;
ALTER TABLE public.clip_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit pending clips" ON public.clip_submissions FOR INSERT WITH CHECK (status = 'pending');
CREATE POLICY "Approved clips are public" ON public.clip_submissions FOR SELECT USING (status = 'approved');