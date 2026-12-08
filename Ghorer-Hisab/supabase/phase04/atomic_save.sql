-- Atomic household save. Only the authenticated caller's rows are accessible.
create function public.gh_save_month(p_record jsonb, p_expected_revision bigint)
returns bigint language plpgsql security invoker set search_path = '' as $$
declare
  uid uuid := auth.uid();
  m date;
  rid uuid;
  rev bigint;
  x jsonb;
begin
  if uid is null then raise exception 'Authentication required' using errcode='42501'; end if;
  if p_expected_revision is null or p_expected_revision < 0 or
     jsonb_typeof(p_record) is distinct from 'object' or
     coalesce(p_record->>'month','') !~ '^[0-9]{4}-(0[1-9]|1[0-2])$' or
     jsonb_typeof(p_record->'expenses') is distinct from 'array' or
     jsonb_typeof(p_record->'members') is distinct from 'array' or
     jsonb_typeof(p_record->'extra') is distinct from 'number' then
    raise exception 'Invalid record' using errcode='22023';
  end if;
  if jsonb_array_length(p_record->'members') <> 4 or jsonb_array_length(p_record->'expenses') > 1000 then
    raise exception 'Invalid record size' using errcode='22023';
  end if;
  if exists (select 1 from jsonb_array_elements((p_record->'expenses') || (p_record->'members')) v
    where jsonb_typeof(v) is distinct from 'object'
    or jsonb_typeof(v->'id') is distinct from 'string'
    or jsonb_typeof(v->'name') is distinct from 'string'
    or jsonb_typeof(v->'amount') is distinct from 'number'
    or (v->>'amount')::numeric <> round((v->>'amount')::numeric,2)) then
    raise exception 'Invalid line item' using errcode='22023';
  end if;
  if (p_record->>'extra')::numeric <> round((p_record->>'extra')::numeric,2) then
    raise exception 'Invalid extra precision' using errcode='22023';
  end if;
  m := ((p_record->>'month') || '-01')::date;
  if p_expected_revision = 0 then
    insert into public.gh_monthly_records(user_id,month,extra,note)
    values(uid,m,(p_record->>'extra')::numeric,coalesce(p_record->>'note',''))
    on conflict(user_id,month) do nothing returning id,revision into rid,rev;
  else
    update public.gh_monthly_records
    set extra=(p_record->>'extra')::numeric,note=coalesce(p_record->>'note',''),
        revision=revision+1,updated_at=now()
    where user_id=uid and month=m and revision=p_expected_revision
    returning id,revision into rid,rev;
  end if;
  if rid is null then raise exception 'Revision conflict; reload before saving' using errcode='40001'; end if;
  delete from public.gh_expenses where record_id=rid and user_id=uid;
  delete from public.gh_members where record_id=rid and user_id=uid;
  insert into public.gh_expenses(record_id,user_id,legacy_key,name,amount,sort_order)
  select rid,uid,v->>'id',v->>'name',(v->>'amount')::numeric,(n-1)::integer
  from jsonb_array_elements(p_record->'expenses') with ordinality as a(v,n);
  insert into public.gh_members(record_id,user_id,legacy_key,name,rent,position)
  select rid,uid,v->>'id',v->>'name',(v->>'amount')::numeric,(n-1)::smallint
  from jsonb_array_elements(p_record->'members') with ordinality as a(v,n);
  return rev;
end $$;
revoke all on function public.gh_save_month(jsonb,bigint) from public,anon,authenticated;
grant execute on function public.gh_save_month(jsonb,bigint) to authenticated;
