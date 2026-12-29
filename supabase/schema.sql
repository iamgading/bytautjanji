-- Jalankan skrip ini di SQL Editor proyek Supabase Anda (hanya sekali)
-- untuk mengaktifkan RSVP & Buku Tamu Real-Time TautJanji.

create table if not exists public.invitation_wishes (
  id uuid primary key default gen_random_uuid(),
  invitation_slug text not null,
  guest_name text not null check (char_length(guest_name) between 1 and 60),
  attendance text not null check (attendance in ('Hadir', 'Belum Pasti', 'Berhalangan')),
  guest_count smallint not null default 1 check (guest_count between 1 and 10),
  message text not null check (char_length(message) between 1 and 320),
  created_at timestamptz not null default now()
);

create index if not exists idx_invitation_wishes_slug_created
  on public.invitation_wishes (invitation_slug, created_at desc);

alter table public.invitation_wishes enable row level security;

-- Tamu publik boleh membaca ucapan untuk undangan yang mereka buka
drop policy if exists "Public can read invitation wishes" on public.invitation_wishes;
create policy "Public can read invitation wishes"
  on public.invitation_wishes
  for select
  to anon, authenticated
  using (true);

-- Tamu publik boleh mengirim ucapan baru (tidak boleh edit/hapus ucapan orang lain)
drop policy if exists "Public can insert invitation wishes" on public.invitation_wishes;
create policy "Public can insert invitation wishes"
  on public.invitation_wishes
  for insert
  to anon, authenticated
  with check (
    char_length(trim(guest_name)) > 0
    and char_length(trim(message)) > 0
  );
