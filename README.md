# SignalPitch

SignalPitch is a production-oriented version of the prototype: a professional outreach platform with real login, persistent profiles, saved messages, search, recommendations, and recipient-defined message guardrails.

## What Is Built

- Google login through Auth.js
- PostgreSQL persistence through Prisma
- Saved user profiles and proof links
- Saved sent messages and inbox messages
- Real user search across SignalPitch profiles, with no seeded fake people
- Recommendation scoring from skills, interests, audience, and recipient rules
- Guarded message sending
- LinkedIn URL storage and display in search/message popup

## What LinkedIn Can Do In This MVP

Users can add their real LinkedIn profile URL to their SignalPitch profile. Other users can search by that URL and open it from the message popup.

Broad LinkedIn people search is not implemented because official LinkedIn access for searching people is restricted and usually requires approval or a partner/product agreement. The placeholder is in `lib/linkedin.ts` so a compliant provider can be added without mixing scraping logic into the product.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy environment values:

```bash
cp .env.example .env
```

3. Fill in:

```bash
DATABASE_URL=
AUTH_SECRET=
AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=
NEXTAUTH_URL=
```

4. Create the database schema:

```bash
npm run db:migrate
```

5. Start the app:

```bash
npm run dev
```

Then open `http://localhost:3000`.

## Google OAuth

Create OAuth credentials in Google Cloud Console and add:

- Authorized JavaScript origin: `http://localhost:3000`
- Authorized redirect URI: `http://localhost:3000/api/auth/callback/google`

For production, add the deployed domain and callback URL.

## Core Production Flow

1. User signs in with Google.
2. App creates or restores their account.
3. New users receive a starting outreach credit balance.
4. User completes profile, proof links, LinkedIn URL, skills, interests, and message rules.
5. Dashboard stats come from their account: credits, sent messages, inbox messages, and profile completeness.
6. Search shows real SignalPitch users from the database.
7. Recommendations are sorted by match quality.
8. Message composer shows photo, profile details, LinkedIn link, and recipient guardrails.
9. Message sends only if it passes guardrails.
10. Sent and received messages persist across login sessions.

## Next Build Steps

- Add proper toast/error UI for blocked message attempts.
- Add profile visibility controls.
- Add reply workflow and conversation threads.
- Add reporting and moderation dashboard.
- Add credit earning rules from replies and useful feedback.
- Apply for LinkedIn-approved access or integrate a legally reviewed people-data provider.
