begin;
insert into auth.users(id,email) values
('41000000-0000-4000-8000-000000000001','phase04-a@example.invalid'),
('41000000-0000-4000-8000-000000000002','phase04-b@example.invalid');
set local role authenticated;
select set_config('request.jwt.claim.sub','41000000-0000-4000-8000-000000000001',true);
do $$
declare r jsonb := '{"month":"2026-12","extra":12.50,"note":"Synthetic A","expenses":[{"id":"e1","name":"Test expense","amount":100.25}],"members":[{"id":"p1","name":"One","amount":3000},{"id":"p2","name":"Two","amount":3000},{"id":"p3","name":"Three","amount":3000},{"id":"p4","name":"Four","amount":3000}]}'::jsonb;
begin
 if public.gh_save_month(r,0) <> 1 then raise exception 'create revision failed'; end if;
 if (select count(*) from public.gh_members) <> 4 then raise exception 'member count failed'; end if;
 if (select amount from public.gh_expenses) <> 100.25 then raise exception 'decimal amount failed'; end if;
 r := jsonb_set(r,'{expenses,0,amount}','200.50'::jsonb);
 if public.gh_save_month(r,1) <> 2 then raise exception 'update revision failed'; end if;
 if (select amount from public.gh_expenses) <> 200.50 then raise exception 'update failed'; end if;
 begin
   perform public.gh_save_month(r,1);
   raise exception 'stale update accepted';
 exception when serialization_failure then null; end;
 begin
   perform public.gh_save_month(r,0);
   raise exception 'duplicate month accepted';
 exception when serialization_failure then null; end;
 begin
   perform public.gh_save_month(jsonb_set(r,'{expenses,0,amount}','-1'::jsonb),2);
   raise exception 'negative expense accepted';
 exception when check_violation then null; end;
 if (select revision from public.gh_monthly_records) <> 2 or
    (select amount from public.gh_expenses) <> 200.50 or
    (select count(*) from public.gh_members) <> 4 then
   raise exception 'failed save was not atomic';
 end if;
end $$;
select set_config('request.jwt.claim.sub','41000000-0000-4000-8000-000000000002',true);
do $$
declare r jsonb := '{"month":"2026-12","extra":0,"note":"Synthetic B","expenses":[],"members":[{"id":"p1","name":"One","amount":0},{"id":"p2","name":"Two","amount":0},{"id":"p3","name":"Three","amount":0},{"id":"p4","name":"Four","amount":0}]}'::jsonb;
begin
 if (select count(*) from public.gh_monthly_records) <> 0 then raise exception 'cross account read'; end if;
 begin
   perform public.gh_save_month(r,2);
   raise exception 'cross account update accepted';
 exception when serialization_failure then null; end;
 if public.gh_save_month(r,0) <> 1 then raise exception 'independent same month failed'; end if;
 if (select count(*) from public.gh_monthly_records) <> 1 then raise exception 'isolation failed'; end if;
end $$;
select set_config('request.jwt.claim.sub','41000000-0000-4000-8000-000000000001',true);
do $$ begin
 if (select revision from public.gh_monthly_records) <> 2 or (select amount from public.gh_expenses) <> 200.50 then
   raise exception 'A affected by B'; end if;
end $$;
reset role;
set local role anon;
do $$ begin
 if has_function_privilege(current_user,'public.gh_save_month(jsonb,bigint)','EXECUTE') then
 raise exception 'anonymous execute grant exists'; end if;
end $$;
reset role;
select 'PHASE04_ATOMIC_SAVE_ASSERTIONS_COMPLETED' as test_status;
rollback;