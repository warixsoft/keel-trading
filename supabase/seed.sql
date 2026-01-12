insert into public.instruments (id, symbol, name, last_cents) values
  ('aaaa1111-1111-4111-8111-111111111111', 'ACME', 'Acme Industrial', 18420),
  ('bbbb2222-2222-4222-8222-222222222222', 'NTH', 'Northline plc', 612),
  ('cccc3333-3333-4333-8333-333333333333', 'BRK.B', 'Brickwork', 42150),
  ('dddd4444-4444-4444-8444-444444444444', 'OATS', 'Oats & Co', 890);

insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at, confirmation_token, recovery_token
) values
(
  '00000000-0000-0000-0000-000000000000',
  '77777777-7777-4777-8777-777777777777',
  'authenticated', 'authenticated', 'jon@keel.test',
  crypt('keel-jon', gen_salt('bf')),
  '2026-01-12 09:00:00+00',
  '{"provider":"email","providers":["email"]}',
  '{"full_name":"Jon Vale"}',
  '2026-01-12 09:00:00+00', '2026-01-12 09:00:00+00', '', ''
),
(
  '00000000-0000-0000-0000-000000000000',
  '88888888-8888-4888-8888-888888888888',
  'authenticated', 'authenticated', 'risk@keel.test',
  crypt('keel-risk', gen_salt('bf')),
  '2026-01-12 09:02:00+00',
  '{"provider":"email","providers":["email"]}',
  '{"full_name":"Risk","role":"staff"}',
  '2026-01-12 09:02:00+00', '2026-01-12 09:02:00+00', '', ''
)
on conflict (id) do nothing;
