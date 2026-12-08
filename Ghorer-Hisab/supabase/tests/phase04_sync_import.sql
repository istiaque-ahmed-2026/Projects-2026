begin;
insert into auth.users(id,email) values
('42000000-0000-4000-8000-000000000001','sync-a@example.invalid'),
('42000000-0000-4000-8000-000000000002','sync-b@example.invalid');
set local role authenticated;
select set_config('request.jwt.claim.sub','42000000-0000-4000-8000-000000000001',true);
do $$
declare a uuid:='42000000-0000-4000-8000-000000000001'; b uuid:='42000000-0000-4000-8000-000000000002';
r jsonb:='{"month":"2026-12","extra":12.50,"note":"Synthetic","expenses":[{"id":"e1","name":"Test","amount":100.25}],"members":[{"id":"p1","name":"One","amount":3000},{"id":"p2","name":"Two","amount":3000},{"id":"p3","name":"Three","amount":3000},{"id":"p4","name":"Four","amount":3000}]}'::jsonb; s jsonb;
begin
 if public.gh_save_for_user(a,r,0)<>1 then raise exception 'save';end if;
 s:=public.gh_load_snapshot(a);
 if jsonb_array_length(s->'records')<>1 or s->>'current_month'<>'2026-12' or (s#>>'{records,0,expenses,0,amount}')::numeric<>100.25 or jsonb_array_length(s#>'{records,0,members}')<>4 then raise exception 'snapshot';end if;
 begin perform public.gh_load_snapshot(b);raise exception 'wrong owner load';exception when insufficient_privilege then null;end;
 begin perform public.gh_save_for_user(b,r,0);raise exception 'wrong owner save';exception when insufficient_privilege then null;end;
 begin perform public.gh_import_new_months(b,jsonb_build_array(r));raise exception 'wrong owner import';exception when insufficient_privilege then null;end;
 begin perform public.gh_import_new_months(a,jsonb_build_array(jsonb_set(r,'{month}','"2027-01"'),r));raise exception 'collision accepted';exception when serialization_failure then null;end;
 if jsonb_array_length(public.gh_load_snapshot(a)->'records')<>1 then raise exception 'partial import';end if;
 if public.gh_import_new_months(a,jsonb_build_array(jsonb_set(r,'{month}','"2027-01"'),jsonb_set(r,'{month}','"2027-02"')))<>2 then raise exception 'import';end if;
 if jsonb_array_length(public.gh_load_snapshot(a)->'records')<>3 then raise exception 'import count';end if;
end $$;
select set_config('request.jwt.claim.sub','42000000-0000-4000-8000-000000000002',true);
do $$ begin
 if jsonb_array_length(public.gh_load_snapshot('42000000-0000-4000-8000-000000000002')->'records')<>0 then raise exception 'cross account leak';end if;
end $$;
reset role;
set local role anon;
do $$ begin
 if has_function_privilege(current_user,'public.gh_load_snapshot(uuid)','EXECUTE') or has_function_privilege(current_user,'public.gh_save_for_user(uuid,jsonb,bigint)','EXECUTE') or has_function_privilege(current_user,'public.gh_import_new_months(uuid,jsonb)','EXECUTE') then raise exception 'anonymous grants';end if;
end $$;
reset role;
select 'PHASE04_SYNC_IMPORT_ASSERTIONS_COMPLETED' as test_status;
rollback;