-- 4th Grade quiz locks are keyed by day. The quiz RPCs computed "today"
-- with to_char(now(), ...) in the database's UTC clock, so in Arizona the
-- day rolled over at 5 PM: an evening quiz was filed under tomorrow and
-- showed up as "already done" the next afternoon.
--
-- Run these functions in the family's time zone instead. (The functions
-- themselves live only in Supabase; this just sets their timezone.)

alter function public.claim_quiz_lock(text, text, text, text, text, jsonb, boolean)
  set timezone = 'America/Phoenix';
alter function public.save_quiz_answer(text, text, text, text, text, integer, text)
  set timezone = 'America/Phoenix';
alter function public.save_quiz_progress(text, text, text, text, text, integer)
  set timezone = 'America/Phoenix';
alter function public.heartbeat_quiz_lock(text, text, text, text, text)
  set timezone = 'America/Phoenix';
alter function public.submit_quiz_attempt(text, text, text, text, text, text, text, jsonb, integer)
  set timezone = 'America/Phoenix';

-- Locks from the evening of Dec 8 were filed under Dec 9 (UTC) and would
-- block Dec 9 quizzes. Their scores are already saved in attempts.
-- Older mis-dated locks are left alone: those days are past.
delete from public.quiz_locks
where date = '2026-12-09'
  and started_at < timestamptz '2026-12-09 00:00 America/Phoenix';
