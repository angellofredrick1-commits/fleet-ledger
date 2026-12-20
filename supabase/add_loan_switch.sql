-- Adds the loan on/off switch to an existing Fleet Ledger database.
-- Run once in the Supabase SQL Editor. Safe to run again.

alter table public.settings
  add column if not exists loan_enabled boolean not null default true;

notify pgrst, 'reload schema';
