-- Open the course the moment a payment is confirmed, for a student who already
-- has an account.
--
-- Until now the only automatic link from a payment to course access was
-- ibt_autogrant_enrolment(), which runs when an account is created. A student
-- who registered first and paid afterwards was marked Paid but stayed locked
-- out until staff granted access by hand. This is the other half: when a
-- registration becomes Paid, enrol the account with that email, if there is
-- exactly one.
--
-- It runs on the status change itself, so it covers every route to Paid: the
-- Stripe webhook, Ziina, and staff using "Check pending payments".
--
-- Left to staff, on purpose:
--   * a deposit ("Deposit Paid"), which never opened the course;
--   * no account with that email yet: ibt_autogrant_enrolment() handles it
--     when they sign up;
--   * an account that is already enrolled in the cohort (nothing to do);
--   * a different email on the account than on the payment, which can't be
--     matched safely.
--
-- Like ibt_autogrant_enrolment(), it never blocks recording the payment: any
-- error here leaves the registration Paid and the enrolment to staff.

create or replace function public.ibt_enrol_on_payment()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_email   text := lower(trim(new.email));
  v_user_id uuid;
  v_matches int;
begin
  if new.status is distinct from 'Paid' then return new; end if;
  if tg_op = 'UPDATE' and old.status = 'Paid' then return new; end if;
  if v_email is null or v_email = '' then return new; end if;
  if exists (select 1 from ibt_enrolments e where e.registration_id = new.id) then return new; end if;

  select count(*), min(u.id::text)::uuid into v_matches, v_user_id
  from auth.users au
  join app_users u on u.id = au.id
  where lower(trim(au.email)) = v_email;

  if v_matches <> 1 then return new; end if;

  insert into ibt_enrolments (app_user_id, registration_id, cohort, net_fee_aed)
  values (v_user_id, new.id, coalesce(new.cohort, 'cohort-1'), new.amount_paid)
  on conflict (app_user_id, cohort) do nothing;

  return new;
exception
  when others then
    return new;
end;
$$;

revoke all on function public.ibt_enrol_on_payment() from public, anon, authenticated;

drop trigger if exists on_ibt_registration_paid on public.ibt_registrations;
create trigger on_ibt_registration_paid
  after insert or update of status on public.ibt_registrations
  for each row execute function public.ibt_enrol_on_payment();
