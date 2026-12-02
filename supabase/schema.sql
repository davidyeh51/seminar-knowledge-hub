-- ============================================================================
-- 研討會議與書籍簡報知識庫 (seminar-knowledge-hub)
-- Supabase PostgreSQL Schema & Row Level Security (RLS)
-- 安全原則：
--   1. 前端僅使用公開 Publishable Key，絕不暴露 service_role key
--   2. 全面啟用 RLS，公開唯讀瀏覽、登入驗證後可新增/更新團隊行動與筆記
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.seminar_decks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  category text NOT NULL,
  folder_code text NOT NULL,
  title text NOT NULL,
  subtitle text NOT NULL DEFAULT '',
  event_date text NOT NULL,
  organizer text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'published' CHECK (status IN ('published', 'planned', 'external')),
  deck_url text NOT NULL,
  summary text NOT NULL DEFAULT '',
  tags text[] NOT NULL DEFAULT '{}',
  slide_count integer NOT NULL DEFAULT 14,
  svg_count integer NOT NULL DEFAULT 7,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.seminar_actions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  seminar_slug text NOT NULL,
  code text NOT NULL,
  category text NOT NULL,
  title text NOT NULL,
  source_ref text NOT NULL DEFAULT '',
  owner_team text NOT NULL,
  horizon text NOT NULL,
  priority text NOT NULL DEFAULT 'P1',
  status text NOT NULL DEFAULT '待啟動',
  progress integer NOT NULL DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  target_kpi text NOT NULL DEFAULT '',
  notes text NOT NULL DEFAULT '',
  updated_by text NOT NULL DEFAULT '系統初始化',
  user_id uuid REFERENCES auth.users(id),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (seminar_slug, code)
);

CREATE TABLE IF NOT EXISTS public.seminar_notes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  seminar_slug text NOT NULL,
  slide_ref text NOT NULL DEFAULT '全場總覽',
  note_type text NOT NULL DEFAULT 'insight' CHECK (note_type IN ('insight', 'action', 'question', 'factcheck')),
  title text NOT NULL,
  content text NOT NULL DEFAULT '',
  author_name text NOT NULL DEFAULT '團隊成員',
  department text NOT NULL DEFAULT '策略與事業開發',
  user_id uuid REFERENCES auth.users(id),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.seminar_bookmarks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  seminar_slug text NOT NULL,
  slide_id integer NOT NULL,
  slide_title text NOT NULL,
  author_name text NOT NULL DEFAULT '團隊成員',
  user_id uuid REFERENCES auth.users(id),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.seminar_decks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seminar_actions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seminar_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seminar_bookmarks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "seminar_decks_select_public" ON public.seminar_decks FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "seminar_actions_select_public" ON public.seminar_actions FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "seminar_notes_select_public" ON public.seminar_notes FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "seminar_bookmarks_select_public" ON public.seminar_bookmarks FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "seminar_decks_insert_auth" ON public.seminar_decks FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "seminar_decks_update_auth" ON public.seminar_decks FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "seminar_actions_insert_auth" ON public.seminar_actions FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "seminar_actions_update_auth" ON public.seminar_actions FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL) WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "seminar_actions_delete_auth" ON public.seminar_actions FOR DELETE TO authenticated USING (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "seminar_notes_insert_auth" ON public.seminar_notes FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id OR user_id IS NULL);
CREATE POLICY "seminar_notes_delete_auth" ON public.seminar_notes FOR DELETE TO authenticated USING (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "seminar_bookmarks_insert_auth" ON public.seminar_bookmarks FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id OR user_id IS NULL);
CREATE POLICY "seminar_bookmarks_delete_auth" ON public.seminar_bookmarks FOR DELETE TO authenticated USING (auth.uid() = user_id OR user_id IS NULL);
