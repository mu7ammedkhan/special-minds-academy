-- The private bucket for certificate signatures, lesson captions and any
-- directly uploaded video.
--
-- The portal was ported from specialminds.ae with its tables and functions, but
-- storage buckets aren't part of a schema dump, so the academy never had one:
-- every signature or caption upload failed with "Bucket not found". The lesson
-- videos weren't affected, because they play from Cloudflare Stream.
--
-- Same rules as specialminds.ae, except for signatures. Any enrolled student
-- could read those there; here only staff and holders of a live certificate can,
-- because a signature image is worth copying.

insert into storage.buckets (id, name, public)
values ('ibt-videos', 'ibt-videos', false)
on conflict (id) do nothing;

drop policy if exists ibt_videos_staff_all on storage.objects;
create policy ibt_videos_staff_all on storage.objects
  for all to authenticated
  using (bucket_id = 'ibt-videos' and public.is_staff())
  with check (bucket_id = 'ibt-videos' and public.is_staff());

-- Paths are <cohort>/signatures/<file> for signatures, <cohort>/<file> otherwise.
drop policy if exists ibt_videos_enrolled_read on storage.objects;
create policy ibt_videos_enrolled_read on storage.objects
  for select to authenticated
  using (
    bucket_id = 'ibt-videos'
    and public.ibt_has_any_access()
    and (
      split_part(name, '/', 2) <> 'signatures'
      or exists (
        select 1 from public.ibt_enrolments e
        where e.app_user_id = auth.uid()
          and e.cohort = split_part(name, '/', 1)
          and e.certificate_issued_at is not null
          and e.certificate_revoked_at is null
      )
    )
  );
