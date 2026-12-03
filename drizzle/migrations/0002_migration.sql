DROP POLICY "Anyone can view players" ON public.players;
DROP POLICY "Anyone can join" ON public.players;
REVOKE SELECT, INSERT ON public.players FROM anon, authenticated;