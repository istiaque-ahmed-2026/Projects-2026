-- Cover composite foreign keys for parent lookups and cascades.
create index gh_expenses_record_owner_idx on public.gh_expenses(record_id,user_id);
create index gh_members_record_owner_idx on public.gh_members(record_id,user_id);
