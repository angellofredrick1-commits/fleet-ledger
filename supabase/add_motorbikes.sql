-- Adds motorbikes (boda boda) to an existing Fleet Ledger database.
-- Run once in the Supabase SQL Editor before deploying the app version that uses it.
-- Safe to run again: every change is "if not exists".

alter table public.vehicles
  add column if not exists kind text not null default 'car';

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'vehicles_kind_check') then
    alter table public.vehicles
      add constraint vehicles_kind_check check (kind in ('car','bike'));
  end if;
end $$;

alter table public.settings
  add column if not exists default_target_bike numeric(14,2) not null default 70000,
  add column if not exists break_even_bike     numeric(14,2) not null default 0;
