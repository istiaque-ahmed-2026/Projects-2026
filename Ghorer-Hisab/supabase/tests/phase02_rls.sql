-- Run only in a dedicated test database after applying initial_schema.
-- All synthetic fixtures roll back. Any failed assertion raises an error.
begin;
insert into auth.users(id,email) values
('10000000-0000-4000-8000-000000000001','phase02-a@example.invalid'),
('10000000-0000-4000-8000-000000000002','phase02-b@example.invalid');

set local role authenticated;
select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000001',true);
insert into public.gh_monthly_records(id,month,extra,note)
values ('20000000-0000-4000-8000-000000000001','2026-12-01',12.50,'Synthetic A');
insert into public.gh_expenses(record_id,legacy_key,name,amount)
values ('20000000-0000-4000-8000-000000000001','e1','Test expense',100.25);
insert into public.gh_members(record_id,legacy_key,name,rent,position)
values ('20000000-0000-4000-8000-000000000001','p1','Test member',3000,0);
insert into public.gh_preferences(current_month) values ('2026-12-01');

do $$
declare t text; n bigint;
begin
 foreach t in array array['gh_monthly_records','gh_expenses','gh_members','gh_preferences'] loop
   execute format('select count(*) from public.%I',t) into n;
   if n <> 1 then raise exception 'Owner read failed: %',t; end if;
   execute format('update public.%I set user_id=user_id',t);
   get diagnostics n = row_count;
   if n <> 1 then raise exception 'Owner update failed: %',t; end if;
   begin
     execute format('update public.%I set user_id=%L',t,'10000000-0000-4000-8000-000000000002');
     raise exception 'Ownership transfer allowed: %',t;
   exception when insufficient_privilege then null;
   end;
 end loop;
 begin
   insert into public.gh_monthly_records(month) values ('2026-12-01');
   raise exception 'Duplicate month allowed';
 exception when unique_violation then null; end;
 begin
   insert into public.gh_expenses(record_id,legacy_key,name,amount)
   values ('20000000-0000-4000-8000-000000000001','bad','Negative',-1);
   raise exception 'Negative amount allowed';
 exception when check_violation then null; end;
 begin
   insert into public.gh_members(record_id,legacy_key,name,rent,position)
   values ('20000000-0000-4000-8000-000000000001','p2','Invalid position',0,4);
   raise exception 'Invalid member position allowed';
 exception when check_violation then null; end;
end $$;

select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000002',true);
do $$
declare t text; n bigint;
begin
 foreach t in array array['gh_monthly_records','gh_expenses','gh_members','gh_preferences'] loop
   execute format('select count(*) from public.%I',t) into n;
   if n <> 0 then raise exception 'Cross-account read allowed: %',t; end if;
   execute format('update public.%I set user_id=user_id',t);
   get diagnostics n = row_count;
   if n <> 0 then raise exception 'Cross-account update allowed: %',t; end if;
   execute format('delete from public.%I',t);
   get diagnostics n = row_count;
   if n <> 0 then raise exception 'Cross-account delete allowed: %',t; end if;
 end loop;
 begin
   insert into public.gh_monthly_records(user_id,month)
   values ('10000000-0000-4000-8000-000000000001','2027-01-01');
   raise exception 'Forged owner allowed';
 exception when insufficient_privilege then null; end;
 begin
   insert into public.gh_expenses(record_id,legacy_key,name,amount)
   values ('20000000-0000-4000-8000-000000000001','e2','Cross-owner',1);
   raise exception 'Cross-owner parent allowed';
 exception when foreign_key_violation then null; end;
 begin
   insert into public.gh_members(record_id,legacy_key,name,rent,position)
   values ('20000000-0000-4000-8000-000000000001','p2','Cross-owner',1,1);
   raise exception 'Cross-owner member allowed';
 exception when foreign_key_violation then null; end;
 begin
   insert into public.gh_preferences(user_id,current_month)
   values ('10000000-0000-4000-8000-000000000001','2026-12-01');
   raise exception 'Forged preferences allowed';
 exception when insufficient_privilege then null; end;
end $$;
insert into public.gh_monthly_records(month) values ('2026-12-01');
do $$ begin
 if (select count(*) from public.gh_monthly_records) <> 1 then
   raise exception 'Independent same-month record failed';
 end if;
end $$;

reset role;
set local role anon;
select set_config('request.jwt.claim.sub','',true);
do $$
declare t text; op text;
begin
 foreach t in array array['gh_monthly_records','gh_expenses','gh_members','gh_preferences'] loop
   foreach op in array array['SELECT','INSERT','UPDATE','DELETE'] loop
     if has_table_privilege(current_user,'public.'||t,op) then
       raise exception 'Anonymous grant exists: % %',t,op;
     end if;
   end loop;
   begin
     execute format('select count(*) from public.%I',t);
     raise exception 'Anonymous read allowed: %',t;
   exception when insufficient_privilege then null; end;
 end loop;
end $$;

reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000001',true);
delete from public.gh_preferences;
delete from public.gh_monthly_records;
do $$ begin
 if (select count(*) from public.gh_expenses) <> 0 or
    (select count(*) from public.gh_members) <> 0 or
    (select count(*) from public.gh_monthly_records) <> 0 or
    (select count(*) from public.gh_preferences) <> 0 then
   raise exception 'Owner delete/cascade failed';
 end if;
end $$;
reset role;
rollback;
