-- Special Minds Academy: what happens when someone registers.
--
-- The UAE handle_new_user also matched people to CRM practitioner and client
-- records. The Academy has no CRM, so this keeps only what IBT needs:
--   * an invited instructor (ibt_pending_partners) becomes an instructor,
--     exactly as on specialminds.ae (role family_school, so the instructor
--     isn't counted as a student or as staff);
--   * everyone else gets an app_users row as a practitioner, the role every
--     IBT student already has.
-- The IBT auto-enrol trigger on app_users (on_app_user_ibt_autogrant, from 0001)
-- then gives a paid registration its course access when the email matches.

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer
set search_path to 'public'
as $$
declare
  v_name    text := coalesce(nullif(trim(new.raw_user_meta_data->>'name'), ''), 'New registration');
  v_email   text := lower(trim(new.email));
  v_pending ibt_pending_partners;
begin
  select * into v_pending from ibt_pending_partners where email = v_email;
  if v_pending.email is not null then
    insert into app_users (id, role, full_name)
    values (new.id, 'family_school', coalesce(nullif(v_pending.display_name, ''), v_name))
    on conflict (id) do nothing;

    insert into ibt_partner_users (app_user_id, cohort, display_name)
    values (new.id, v_pending.cohort, coalesce(nullif(v_pending.display_name, ''), v_name))
    on conflict (app_user_id) do nothing;

    delete from ibt_pending_partners where email = v_email;
    return new;
  end if;

  insert into app_users (id, role, full_name)
  values (new.id, 'practitioner', v_name)
  on conflict (id) do nothing;
  return new;
end;
$$;

revoke all on function public.handle_new_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
