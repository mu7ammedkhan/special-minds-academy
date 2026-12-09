-- Special Minds Academy: Stripe checkout for IBT, and a hole closed.
--
-- 1. Stripe. The Academy takes IBT payments through Stripe Checkout (Ziina
--    stays as a fallback in the app). A registration records which provider
--    took it and Stripe's ids; a completed payment is recorded only through
--    complete_ibt_registration_stripe, guarded by the same server secret as
--    the Ziina function (app_secrets 'ziina_webhook_secret', IBT_PAYMENT_SECRET
--    in the app), and called from the Stripe webhook and the thank-you page.
--
-- 2. Anonymous inserts could set their own status. ibt_registrations has to
--    accept anonymous INSERTs (the checkout runs before anyone has an account),
--    and the policy is WITH CHECK (true) — so a row could be inserted already
--    marked 'Paid', and registering with that email would auto-enrol the
--    course for free. A trigger now forces every insert by anon or
--    authenticated users to a clean Pending row. Payment state can only be
--    written by the SECURITY DEFINER payment functions or by staff.

alter table public.ibt_registrations
  add column if not exists payment_provider text not null default 'ziina',
  add column if not exists stripe_session_id text,
  add column if not exists stripe_payment_intent_id text;

create unique index if not exists ibt_registrations_stripe_session_id_key
  on public.ibt_registrations (stripe_session_id) where stripe_session_id is not null;

-- ---------- 2. clean inserts ----------

create or replace function public.ibt_registrations_clean_insert() returns trigger
language plpgsql
set search_path to 'public'
as $$
begin
  if current_user in ('anon', 'authenticated') then
    new.status := 'Pending';
    new.ziina_payment_intent_id := null;
    new.ziina_status := null;
    new.stripe_session_id := null;
    new.stripe_payment_intent_id := null;
    new.payment_provider := 'ziina';
  end if;
  return new;
end;
$$;

drop trigger if exists ibt_registrations_clean_insert on public.ibt_registrations;
create trigger ibt_registrations_clean_insert
  before insert on public.ibt_registrations
  for each row execute function public.ibt_registrations_clean_insert();

-- ---------- 1. Stripe ----------

-- Links a just-created Checkout Session to its registration. Like
-- attach_ibt_registration_intent: callable by anon (the checkout action runs
-- signed out), and only fills an empty slot, so it can't repoint a row.
create or replace function public.attach_ibt_registration_stripe(p_registration_id uuid, p_session_id text)
returns void
language plpgsql security definer
set search_path to 'public'
as $$
begin
  update ibt_registrations
  set stripe_session_id = p_session_id, payment_provider = 'stripe'
  where id = p_registration_id and stripe_session_id is null and ziina_payment_intent_id is null;
end;
$$;

-- Records a paid Checkout Session. Server-only in practice: it needs the
-- shared secret. Idempotent — the webhook and the thank-you page may both
-- call it for the same payment.
create or replace function public.complete_ibt_registration_stripe(p_session_id text, p_payment_intent_id text, p_secret text)
returns void
language plpgsql security definer
set search_path to 'public'
as $$
declare
  v_expected text;
begin
  select value into v_expected from app_secrets where key = 'ziina_webhook_secret';
  if v_expected is null or p_secret is distinct from v_expected then
    raise exception 'Invalid secret';
  end if;

  update ibt_registrations
  set stripe_payment_intent_id = coalesce(stripe_payment_intent_id, p_payment_intent_id),
      status = case
        when status in ('Paid', 'Deposit Paid') then status
        when is_deposit then 'Deposit Paid'
        else 'Paid'
      end
  where stripe_session_id = p_session_id;

  if not found then
    raise exception 'No IBT registration found for Stripe session %', p_session_id;
  end if;
end;
$$;

revoke all on function public.attach_ibt_registration_stripe(uuid, text) from public;
grant execute on function public.attach_ibt_registration_stripe(uuid, text) to anon, authenticated, service_role;
revoke all on function public.complete_ibt_registration_stripe(text, text, text) from public;
grant execute on function public.complete_ibt_registration_stripe(text, text, text) to anon, authenticated, service_role;
revoke all on function public.ibt_registrations_clean_insert() from public, anon, authenticated;
