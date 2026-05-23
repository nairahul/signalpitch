# SignalPitch Data Policy For Production

The app should not show made-up people, invented engagement, or fake sender quality.

## New User Defaults

When a user signs in for the first time:

- A real account is created from their Google identity.
- A blank profile is created.
- The user receives 6 starting outreach credits.
- Message rules are created with conservative defaults.
- Reputation starts at 0 until real feedback features exist.

## Dashboard Stats

Dashboard stats must come from persisted account data:

- Outreach credits: stored on the user's profile.
- Sent messages: counted from the `messages` table.
- Inbox messages: counted from the `messages` table.
- Profile strength: calculated from actual profile fields and proof links.

## Search Results

Search only returns real users from the database.

The app should not seed fake people into production search. LinkedIn URLs can be stored and searched when users add them to their own profiles.

## Recommendations

Recommendations are based on:

- Sender skills
- Sender interests
- Sender target audience
- Recipient interests
- Recipient profile completeness
- Recipient message rules

Do not include reply rate, reputation, reports, or acceptance rate until those features are backed by real events.
