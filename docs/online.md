# Online (Supabase Realtime)
Modo online é **preparado, não é servidor público ativo**. Para ativar:
1. Crie projeto no Supabase e rode `supabase/schema.sql`.
2. Configure `EXPO_PUBLIC_SUPABASE_URL` e `EXPO_PUBLIC_SUPABASE_ANON_KEY` (publishable/anon, nunca service_role).
3. No app: Online → Criar sala (gera código de 6) ou Entrar com código do amigo.
Sem configuração, o jogo roda offline contra IA. Matchmaking por fila pública e anti-cheat autoritativo exigem backend próprio antes de lançamento.
