# Anonymous Confession App (Itiraf)

[Türkçe](README.tr.md)

An anonymous confession app for Android, iOS and the web. Posts disappear after 24 hours. Built with React Native (Expo), TypeScript and Supabase.

"İtiraf" means "confession" in Turkish. The interface is in English.

| Feed | Profile |
|---|---|
| <img src="docs/feed.png" width="300" alt="Feed with anonymous confessions, vote buttons and the time left on each post"> | <img src="docs/profile.png" width="300" alt="Profile with codename, karma and rank"> |

(The posts in the screenshots are made up.)

## What it does

- You sign up with an email, but other people only see a random codename like `User_7C41E`.
- Each post shows how much time it has left. After 24 hours nobody can read it.
- Posts can be voted up or down. The more downvotes a post gets, the more it fades.
- Upvotes from other people give you karma, and karma gives you a rank.
- You can add a place to a post, like "Library" or "Café".

## Running it

You need Node.js 20 or newer and a free [Supabase](https://supabase.com) project.

1. Install it:
   ```bash
   git clone https://github.com/tayronuk/anonymous-confession-app.git
   cd anonymous-confession-app
   npm install
   ```
2. Open the SQL editor in Supabase and run `lib/supabase/schema.sql`.
3. Copy `.env.example` to `.env` and fill in your project URL and anon key.
4. Run `npx expo start`. Scan the QR code with Expo Go, or press `w` for the web version.

If email confirmation is on in Supabase, new users have to click the link in their email before they can sign in.

## How votes are kept honest

The app only writes to the `post_votes` table. A database trigger updates the counters and the karma, and users don't have permission to change those columns themselves. The rules are in `lib/supabase/schema.sql`.

## Not finished yet

- The Vault tab opens between midnight and 4 AM, but there is nothing inside it yet.
- The feed can play audio posts, but there is no screen for recording one.
- Old posts are hidden, not deleted. Clean them up with a scheduled job if you need to.
- There is no reporting or moderation, so add that before opening it to real users.
