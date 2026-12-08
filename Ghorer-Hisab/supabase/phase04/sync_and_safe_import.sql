create function public.gh_load_snapshot(p_user uuid)
returns jsonb language plpgsql stable security invoker set search_path='' as $$
begin
 if auth.uid() is null or auth.uid() is distinct from p_user then raise exception 'Wrong account' using errcode='42501'; end if;
 return jsonb_build_object(
 'records',coalesce((select jsonb_agg(jsonb_build_object('month',to_char(r.month,'YYYY-MM'),'extra',r.extra,'note',r.note,'revision',r.revision,
 'expenses',coalesce((select jsonb_agg(jsonb_build_object('id',e.legacy_key,'name',e.name,'amount',e.amount) order by e.sort_order,e.id) from public.gh_expenses e where e.record_id=r.id and e.user_id=p_user),'[]'::jsonb),
 'members',coalesce((select jsonb_agg(jsonb_build_object('id',m.legacy_key,'name',m.name,'amount',m.rent) order by m.position) from public.gh_members m where m.record_id=r.id and m.user_id=p_user),'[]'::jsonb)) order by r.month) from public.gh_monthly_records r where r.user_id=p_user),'[]'::jsonb),
 'current_month',(select to_char(p.current_month,'YYYY-MM') from public.gh_preferences p where p.user_id=p_user));
end $$;
create function public.gh_save_for_user(p_user uuid,p_record jsonb,p_expected_revision bigint)
returns bigint language plpgsql security invoker set search_path='' as $$
declare rev bigint;
begin
 if auth.uid() is null or auth.uid() is distinct from p_user then raise exception 'Wrong account' using errcode='42501'; end if;
 rev:=public.gh_save_month(p_record,p_expected_revision);
 insert into public.gh_preferences(user_id,current_month,updated_at) values(p_user,((p_record->>'month')||'-01')::date,now())
 on conflict(user_id) do update set current_month=excluded.current_month,updated_at=excluded.updated_at;
 return rev;
end $$;
create function public.gh_import_new_months(p_user uuid,p_records jsonb)
returns integer language plpgsql security invoker set search_path='' as $$
declare r jsonb; n integer:=0;
begin
 if auth.uid() is null or auth.uid() is distinct from p_user then raise exception 'Wrong account' using errcode='42501'; end if;
 if jsonb_typeof(p_records) is distinct from 'array' then raise exception 'Invalid backup' using errcode='22023'; end if;
 if jsonb_array_length(p_records)>120 then raise exception 'Maximum 120 months per import' using errcode='22023'; end if;
 for r in select value from jsonb_array_elements(p_records) loop
  perform public.gh_save_for_user(p_user,r,0);
  n:=n+1;
 end loop;
 return n;
end $$;
revoke all on function public.gh_load_snapshot(uuid),public.gh_save_for_user(uuid,jsonb,bigint),public.gh_import_new_months(uuid,jsonb) from public,anon,authenticated;
grant execute on function public.gh_load_snapshot(uuid),public.gh_save_for_user(uuid,jsonb,bigint),public.gh_import_new_months(uuid,jsonb) to authenticated;