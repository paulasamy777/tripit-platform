-- ============================================================================
-- Tripit Platform — Unified Supabase Schema, RLS Policies, Storage & Seed Data
-- ============================================================================
-- Run this entire file ONCE in Supabase Dashboard -> SQL Editor -> New Query.
-- Both `tripit-web` (public website) and `tripit-admin` (company CMS) share
-- this database and storage bucket.
-- ============================================================================

-- 1. Key-value JSONB table for site stats, copy, section images, schools, steps
create table if not exists public.site_content (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

-- 2. Leaving Soon Trips
create table if not exists public.leaving_soon_trips (
  id text primary key,
  title text not null,
  start_date date not null,
  end_date date not null,
  price_egp integer not null check (price_egp >= 0),
  destination text not null,
  image_src text not null,
  image_alt text not null default '',
  image_width integer not null default 1200,
  image_height integer not null default 800,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  updated_at timestamptz not null default now()
);

-- 3. Destinations
create table if not exists public.destinations (
  id text primary key,
  name text not null,
  tagline text not null,
  starting_price_egp integer not null check (starting_price_egp >= 0),
  image_src text not null,
  image_alt text not null default '',
  image_width integer not null default 1200,
  image_height integer not null default 1600,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  updated_at timestamptz not null default now()
);

-- 4. Past Trips Gallery (Photos & Films)
create table if not exists public.gallery_items (
  id text primary key,
  column_num smallint not null check (column_num between 1 and 4),
  kind text not null check (kind in ('photo', 'film')),
  badge text,
  duration text,
  aspect text not null check (aspect in ('portrait', 'landscape')),
  instagram_url text not null,
  image_src text not null,
  image_alt text not null default '',
  image_width integer not null default 1080,
  image_height integer not null default 1080,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  updated_at timestamptz not null default now()
);

-- ============================================================================
-- Automatic updated_at trigger
-- ============================================================================
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_site_content_updated_at on public.site_content;
create trigger trg_site_content_updated_at
  before update on public.site_content
  for each row execute function public.set_updated_at();

drop trigger if exists trg_leaving_soon_trips_updated_at on public.leaving_soon_trips;
create trigger trg_leaving_soon_trips_updated_at
  before update on public.leaving_soon_trips
  for each row execute function public.set_updated_at();

drop trigger if exists trg_destinations_updated_at on public.destinations;
create trigger trg_destinations_updated_at
  before update on public.destinations
  for each row execute function public.set_updated_at();

drop trigger if exists trg_gallery_items_updated_at on public.gallery_items;
create trigger trg_gallery_items_updated_at
  before update on public.gallery_items
  for each row execute function public.set_updated_at();

-- ============================================================================
-- Row Level Security (RLS)
-- Public visitors can READ; only authenticated Admin users can WRITE.
-- ============================================================================
alter table public.site_content enable row level security;
alter table public.leaving_soon_trips enable row level security;
alter table public.destinations enable row level security;
alter table public.gallery_items enable row level security;

-- Public read policies
drop policy if exists "Public can read site_content" on public.site_content;
create policy "Public can read site_content"
  on public.site_content for select using (true);

drop policy if exists "Public can read leaving_soon_trips" on public.leaving_soon_trips;
create policy "Public can read leaving_soon_trips"
  on public.leaving_soon_trips for select using (true);

drop policy if exists "Public can read destinations" on public.destinations;
create policy "Public can read destinations"
  on public.destinations for select using (true);

drop policy if exists "Public can read gallery_items" on public.gallery_items;
create policy "Public can read gallery_items"
  on public.gallery_items for select using (true);

-- Authenticated Admin full write policies
drop policy if exists "Admins can manage site_content" on public.site_content;
create policy "Admins can manage site_content"
  on public.site_content for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Admins can manage leaving_soon_trips" on public.leaving_soon_trips;
create policy "Admins can manage leaving_soon_trips"
  on public.leaving_soon_trips for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Admins can manage destinations" on public.destinations;
create policy "Admins can manage destinations"
  on public.destinations for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Admins can manage gallery_items" on public.gallery_items;
create policy "Admins can manage gallery_items"
  on public.gallery_items for all
  to authenticated
  using (true)
  with check (true);

-- ============================================================================
-- Storage Bucket: tripit-media (for uploaded images)
-- ============================================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'tripit-media',
  'tripit-media',
  true,
  10485760, -- 10 MB
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can view tripit-media" on storage.objects;
create policy "Public can view tripit-media"
  on storage.objects for select
  using (bucket_id = 'tripit-media');

drop policy if exists "Admins can upload to tripit-media" on storage.objects;
create policy "Admins can upload to tripit-media"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'tripit-media');

drop policy if exists "Admins can update tripit-media" on storage.objects;
create policy "Admins can update tripit-media"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'tripit-media');

drop policy if exists "Admins can delete from tripit-media" on storage.objects;
create policy "Admins can delete from tripit-media"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'tripit-media');

-- ============================================================================
-- Seed Data (mirrors src/data/tripit.ts 1-to-1)
-- ============================================================================
insert into public.site_content (key, value) values
(
  'stats',
  '{
    "foundedYear": 2021,
    "yearsOnTheRoad": 5,
    "students": 4800,
    "trips": 62,
    "schools": 38,
    "photos": 128,
    "films": 14
  }'::jsonb
),
(
  'site_config',
  '{
    "name": "Tripit",
    "parentCompany": "MK Agency",
    "tagline": "You name it, we trip it.",
    "title": "Tripit — Your Senior Trip, Made Legendary",
    "description": "Tripit is the senior trips side of MK Agency. We run the schedule, the buses, the rooms, and the payments across Ain Sokhna, Fayoum, Ras Sudr, and Galala — trusted by 38 partner schools and 4,800+ students since 2021.",
    "instagramHandle": "@tripit.eg",
    "tiktokHandle": "@tripit.eg",
    "logo": {
      "src": "/logo/Tripit-Logo-Yellow.png",
      "alt": "Tripit logo",
      "width": 503,
      "height": 536
    }
  }'::jsonb
),
(
  'hero',
  '{
    "headingLine1": "Your senior trip,",
    "headingLine2": "made",
    "headingLine3": "legendary.",
    "primaryCtaLabel": "Request a trip",
    "secondaryCtaLabel": "Watch the film",
    "leavingSoonLabel": "Leaving soon",
    "media": {
      "src": "/images/Tripit-Home_01_Hero_Jetski.jpg",
      "alt": "Students riding a jet ski on the Red Sea during a Tripit senior trip",
      "width": 1280,
      "height": 2272
    }
  }'::jsonb
),
(
  'who_we_are',
  '{
    "eyebrow": "Who we are",
    "headlinePart1": "Senior trips",
    "headlinePart2": "planned end to end",
    "headlinePart3": "and remembered for years.",
    "description": "Tripit is the trips side of MK Agency. We run the schedule, the buses, the rooms and the payments, so the class can just go.",
    "heroStatLabel": "students travelled since 2021",
    "pills": {
      "crowd": {
        "src": "/images/Tripit-Home_04_Fayoum_Crowd_Cropped.jpg",
        "alt": "Senior class celebrating together in Fayoum",
        "width": 1438,
        "height": 532
      },
      "jetski": {
        "src": "/images/Tripit-Home_05_Destination_Sokhna_Jetski.jpg",
        "alt": "Jet ski ride in Ain Sokhna",
        "width": 1219,
        "height": 2160
      }
    },
    "photo": {
      "src": "/images/Tripit-Home_02_About_Students_LastFirstDay.jpg",
      "alt": "Senior students smiling together wearing class shirts",
      "width": 2399,
      "height": 1600
    }
  }'::jsonb
),
(
  'destinations_copy',
  '{
    "eyebrow": "Destinations",
    "headingLine1": "Where the",
    "headingLine2": "class goes.",
    "description": "Every spot is one we have run, with a camp, a resort or a boat we trust. Pick one, or ask for something new."
  }'::jsonb
),
(
  'for_schools',
  '{
    "eyebrow": "For schools",
    "headingSuffix": "schools trust us with their seniors.",
    "ctaLabel": "Plan your school\u2019s trip",
    "description": "One school account, one planner and one payment page for every parent. You choose the trip, we run it.",
    "media": {
      "src": "/images/Tripit-Home_03_Gallery_Galala_Lookout_Group.jpg",
      "alt": "Graduating class celebrating together at the Galala mountain lookout",
      "width": 1670,
      "height": 1253
    }
  }'::jsonb
),
(
  'partner_schools',
  '["CES", "MES", "HAYAH", "Manhattan Elite", "Akhnaton"]'::jsonb
),
(
  'how_it_works',
  '{
    "eyebrow": "How it works",
    "headingLine1": "From hello to the",
    "headingLine2": "coach.",
    "subtitle": "Four steps. One planner with you all the way.",
    "ctaLabel": "Request a trip"
  }'::jsonb
),
(
  'process_steps',
  '[
    {
      "title": "Request",
      "description": "Tell us the school, the group size and the dates. A trip planner usually replies within 30 minutes."
    },
    {
      "title": "Plan",
      "description": "You get a quote with the full itinerary, the rooms and the transport. Change what you like."
    },
    {
      "title": "Pay in parts",
      "description": "Parents pay a deposit and then instalments through Ticket Tribe. Everyone sees every date."
    },
    {
      "title": "Go",
      "description": "We run the buses, the rooms and the days. You get the trip."
    }
  ]'::jsonb
),
(
  'past_trips_copy',
  '{
    "eyebrow": "Past trips",
    "headingLine1": "Straight off",
    "headingLine2": "the camera roll.",
    "footerPrompt": "There\u2019s more where these came from.",
    "primaryCtaLabel": "Open the full gallery",
    "secondaryCtaLabel": "View all trips"
  }'::jsonb
),
(
  'after_the_trip_copy',
  '{
    "eyebrow": "After the trip",
    "heading": "It does not end at the coach."
  }'::jsonb
),
(
  'after_trip_features',
  '[
    {
      "id": "photo-album",
      "title": "The photo album",
      "description": "Every moment from the trip, sorted by day and ready to download.",
      "meta": "Sorted by day \u00b7 Full resolution \u00b7 Shared with parents",
      "isVideo": false,
      "image": {
        "src": "/images/Tripit-Home_04_Fayoum_Crowd_Cropped.jpg",
        "alt": "Full-resolution senior trip photo album preview",
        "width": 1438,
        "height": 532
      }
    },
    {
      "id": "aftermovie",
      "title": "The aftermovie",
      "description": "A short film of your trip, cut by our team, to share and keep.",
      "meta": "Cut by our team \u00b7 Made for sharing \u00b7 Yours to keep",
      "isVideo": true,
      "image": {
        "src": "/images/Tripit-Home_05_Destination_Sokhna_Jetski.jpg",
        "alt": "Tripit senior trip aftermovie preview frame",
        "width": 1219,
        "height": 2160
      }
    }
  ]'::jsonb
),
(
  'final_cta',
  '{
    "headingLine1": "Plan the trip they",
    "headingLine2": "will talk about.",
    "whatsappLabel": "WhatsApp us"
  }'::jsonb
)
on conflict (key) do nothing;

insert into public.leaving_soon_trips (
  id, title, start_date, end_date, price_egp, destination,
  image_src, image_alt, image_width, image_height, sort_order, is_active
) values
(
  'fayoum-desert-escape', 'Fayoum Desert Escape', '2027-03-12', '2027-03-14', 14500, 'Fayoum',
  '/images/Tripit-Home_04_Fayoum_Crowd_Cropped.jpg', 'Senior students gathered in Fayoum desert camp', 1438, 532, 1, true
),
(
  'sokhna-yacht-weekend', 'Sokhna Yacht Weekend', '2027-04-02', '2027-04-04', 11800, 'Ain Sokhna',
  '/images/Tripit-Home_07_Trip_Sokhna_Yacht_Jump.jpg', 'Student jumping off a yacht into clear Ain Sokhna water', 720, 1280, 2, true
),
(
  'ras-sudr-seniors', 'Ras Sudr Seniors', '2027-04-23', '2027-04-25', 9900, 'Ras Sudr',
  '/images/Tripit-Home_08_Trip_RasSudr_Desert_Jeep.jpg', '4x4 desert jeep run in Ras Sudr during a senior trip', 720, 1280, 3, true
),
(
  'sokhna-sea-days', 'Sokhna Sea Days', '2027-05-07', '2027-05-08', 6400, 'Ain Sokhna',
  '/images/Tripit-Home_09_Trip_Sokhna_Banana_Boat.jpg', 'Students riding a banana boat off the Ain Sokhna coast', 720, 540, 4, true
)
on conflict (id) do nothing;

insert into public.destinations (
  id, name, tagline, starting_price_egp,
  image_src, image_alt, image_width, image_height, sort_order, is_active
) values
(
  'ain-sokhna', 'Ain Sokhna', 'Sea days, yachts and jet skis', 3100,
  '/images/Tripit-Home_05_Destination_Sokhna_Jetski.jpg', 'Jet ski speeding across blue water in Ain Sokhna', 1219, 2160, 1, true
),
(
  'fayoum', 'Fayoum', 'Dunes, a lake and a night camp', 14500,
  '/images/Tripit-Home_06_Destination_Fayoum_Dunes_Aerial.jpg', 'Aerial view of Fayoum golden sand dunes and lake', 1215, 2160, 2, true
),
(
  'ras-sudr', 'Ras Sudr', 'A beach resort and a desert run', 9900,
  '/images/Tripit-Home_08_Trip_RasSudr_Desert_Jeep.jpg', 'Desert safari 4x4 vehicle with students in Ras Sudr', 720, 1280, 3, true
),
(
  'galala', 'Galala', 'A day on the mountain road', 2200,
  '/images/Tripit-Home_03_Gallery_Galala_Lookout_Group.jpg', 'Senior class group photo at the Galala mountain lookout', 1670, 1253, 4, true
)
on conflict (id) do nothing;

insert into public.gallery_items (
  id, column_num, kind, badge, duration, aspect, instagram_url,
  image_src, image_alt, image_width, image_height, sort_order, is_active
) values
(
  'gal-sokhna-jetski', 1, 'photo', 'Ain Sokhna', null, 'portrait',
  'https://www.instagram.com/tripit.eg/reel/DfSMYsFIqzr/',
  '/images/Tripit-Home_05_Destination_Sokhna_Jetski.jpg', 'Students riding a jet ski in Ain Sokhna', 1219, 2160, 1, true
),
(
  'gal-girls-lastfirstday', 1, 'photo', null, null, 'landscape',
  'https://www.instagram.com/tripit.eg/p/Df8ASR4jL6j/',
  '/images/Tripit-Home_11_Gallery_Girls_LastFirstDay.jpg', 'Senior students laughing together on campus', 1080, 720, 2, true
),
(
  'gal-fayoum-crowd-1', 1, 'photo', null, null, 'landscape',
  'https://www.instagram.com/tripit.eg/p/Df23p2KiH9Y/',
  '/images/Tripit-Home_04_Fayoum_Crowd_Cropped.jpg', 'Large senior class crowd in Fayoum', 1438, 532, 3, true
),
(
  'gal-galala-group', 2, 'photo', 'Galala', null, 'landscape',
  'https://www.instagram.com/tripit.eg/p/Df23p2KiH9Y/',
  '/images/Tripit-Home_03_Gallery_Galala_Lookout_Group.jpg', 'Class group photo overlooking Galala', 1670, 1253, 4, true
),
(
  'gal-film-yacht', 2, 'film', null, 'Film · 0:38', 'portrait',
  'https://www.instagram.com/tripit.eg/reel/Df438OtIOud/',
  '/images/Tripit-Home_07_Trip_Sokhna_Yacht_Jump.jpg', 'Ain Sokhna yacht weekend aftermovie preview', 720, 1280, 5, true
),
(
  'gal-fayoum-mes', 3, 'photo', 'Fayoum', null, 'landscape',
  'https://www.instagram.com/tripit.eg/p/Df23p2KiH9Y/',
  '/images/Tripit-Home_04b_Fayoum_Crowd_Original_With_Title.jpg', 'MES Fayoum 28 senior class photo in the desert', 1438, 1080, 6, true
),
(
  'gal-sokhna-banana', 3, 'photo', null, null, 'landscape',
  'https://www.instagram.com/tripit.eg/p/DgBCESJiNeV/',
  '/images/Tripit-Home_09_Trip_Sokhna_Banana_Boat.jpg', 'Banana boat water sports in Ain Sokhna', 720, 540, 7, true
),
(
  'gal-film-beach', 3, 'film', null, 'Film · 0:24', 'portrait',
  'https://www.instagram.com/tripit.eg/reel/De7Rm0Yoyhd/',
  '/images/Tripit-Home_10_Film_Sokhna_Beach.jpg', 'Sokhna beach day short film preview', 640, 1136, 8, true
),
(
  'gal-film-rassudr', 4, 'film', null, 'Film · 0:52', 'portrait',
  'https://www.instagram.com/tripit.eg/reel/Df-CSgiIyK7/',
  '/images/Tripit-Home_08_Trip_RasSudr_Desert_Jeep.jpg', 'Ras Sudr desert jeep adventure film preview', 720, 1280, 9, true
),
(
  'gal-fayoum-dunes', 4, 'photo', null, null, 'landscape',
  'https://www.instagram.com/tripit.eg/reel/DgS0kTYoYw_/',
  '/images/Tripit-Home_06_Destination_Fayoum_Dunes_Aerial.jpg', 'Aerial dunes shot in Fayoum', 1215, 2160, 10, true
)
on conflict (id) do nothing;
