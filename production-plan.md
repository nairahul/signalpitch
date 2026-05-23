# SignalPitch Production Plan

## What Must Change From The Prototype

The current prototype stores data in the browser. That is useful for testing the flow, but it is not enough for real users. A production version needs:

- Real authentication
- Server-side sessions
- Database-backed profiles
- Database-backed messages
- Search over real platform users
- Recommendation logic based on sender interests, profile, and past behavior
- LinkedIn profile linking and verification
- A compliant strategy for LinkedIn discovery

## Recommended MVP Stack

- App: Next.js
- Database: PostgreSQL
- ORM: Prisma
- Auth: Auth.js with Google provider
- File storage: Supabase Storage or S3-compatible storage
- Search: PostgreSQL full-text search first, then Meilisearch/Typesense later
- Hosting: Vercel
- Database hosting: Supabase or Neon

## Production User Flow

1. User lands on SignalPitch.
2. User clicks "Continue with Google".
3. App verifies the Google identity token and creates or restores the account.
4. If the user already has a profile, dashboard loads with saved profile and past messages.
5. If the user is new, app asks them to complete:
   - title
   - location
   - resume URL
   - GitHub URL
   - portfolio URL
   - LinkedIn URL
   - skills
   - desired audience
   - message goals
6. User searches for people.
7. Search returns:
   - people already on SignalPitch
   - optionally imported/verified LinkedIn profile references
   - recommended recipients based on interest match
8. User opens a recipient.
9. Composer shows:
   - profile photo
   - role/company
   - LinkedIn URL
   - reader rules
   - anti-spam checklist
10. Message is delivered only if it passes guardrails.
11. Sender sees all past sent messages and their status.

## Google Login

Use Google Identity Services or Auth.js Google provider. In production, do not trust profile data sent directly from the browser. The backend must validate the token/session.

Saved account fields:

- Google account ID
- email
- email verified
- name
- profile image
- last login time

## LinkedIn Reality Check

There are three different LinkedIn-related features:

### 1. User Adds Their LinkedIn URL

This is the safest MVP feature. Users paste their LinkedIn profile URL into their SignalPitch profile.

Use this immediately.

### 2. User Verifies Their LinkedIn Identity

LinkedIn supports identity/profile-oriented integrations, but available fields are limited and access depends on the product and approval.

Use this later if LinkedIn app approval is available.

### 3. Search LinkedIn People

This is the hard part. Official LinkedIn APIs are restricted and do not generally allow an app to freely search all LinkedIn people by role, company, title, or interest.

Recommended compliant options:

- Start with search over SignalPitch users only.
- Let users import or paste LinkedIn URLs manually.
- Apply for LinkedIn partner/API access if the product qualifies.
- Evaluate a compliant third-party people data provider, with legal review.
- Do not build scraping/session-cookie automation into the product.

## Database Schema

```sql
create table users (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  name text not null,
  image_url text,
  google_subject text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  title text,
  company text,
  location text,
  headline text,
  resume_url text,
  github_url text,
  portfolio_url text,
  linkedin_url text,
  skills text[] not null default '{}',
  interests text[] not null default '{}',
  target_audience text[] not null default '{}',
  accepting_messages boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table message_rules (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  accepted_types text[] not null default '{}',
  required_links text[] not null default '{}',
  required_topics text[] not null default '{}',
  blocked_phrases text[] not null default '{}',
  min_words integer not null default 60,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table messages (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references users(id) on delete cascade,
  recipient_id uuid not null references users(id) on delete cascade,
  pitch_type text not null,
  subject text not null,
  body text not null,
  quality_score integer not null,
  status text not null default 'delivered',
  created_at timestamptz not null default now()
);

create table outreach_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  event_type text not null,
  points integer not null default 0,
  message_id uuid references messages(id) on delete set null,
  created_at timestamptz not null default now()
);
```

## Search And Recommendations

Search should first query SignalPitch profiles:

- name
- title
- company
- location
- skills
- interests
- headline
- LinkedIn URL

Recommendations should combine:

- sender skills
- sender target audience
- recipient interests
- recipient message rules
- previous reply rate
- message acceptance rate
- profile completeness
- shared keywords between sender and recipient

Simple first scoring model:

```txt
recommendation_score =
  skill_overlap * 25 +
  interest_overlap * 25 +
  accepted_message_type_match * 20 +
  profile_completeness * 15 +
  sender_reputation * 15
```

## API Routes

- `GET /api/me`
- `PATCH /api/me/profile`
- `GET /api/people/search?q=&type=`
- `GET /api/people/recommended`
- `GET /api/messages/sent`
- `GET /api/messages/inbox`
- `POST /api/messages/score`
- `POST /api/messages/send`
- `POST /api/linkedin/verify`

## Guardrail Rules For Sending

A message should be blocked when:

- sender has no credits
- recipient is not accepting messages
- message type is not accepted
- required proof links are missing
- message is too short
- message includes blocked phrases
- message has no overlap with recipient interests
- sender is reported or rate-limited

## Build Order

1. Convert prototype to Next.js.
2. Add Google auth.
3. Add PostgreSQL and Prisma.
4. Persist users, profiles, rules, and messages.
5. Replace mock people with database-backed users.
6. Add saved sent messages and inbox.
7. Add search over platform users.
8. Add recommendations.
9. Add LinkedIn URL fields and optional verification.
10. Decide whether to apply for LinkedIn API access or integrate a compliant data provider.
