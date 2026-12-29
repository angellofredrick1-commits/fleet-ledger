-- Adds work-to-own goals (the driver pays weekly for a set number of months, then owns the vehicle).
-- Run once in the Supabase SQL Editor. Safe to run again.

alter table public.vehicles
  add column if not exists goal_start  date,
  add column if not exists goal_months integer check (goal_months between 1 and 120),
  add column if not exists goal_weekly numeric(14,2);

notify pgrst, 'reload schema';
