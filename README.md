# Lightstick club

Kpop app for a group of friends: fan profiles, group chat and photocard trading. The app runs on GitHub Pages and stores its data in Supabase.

While `config.js` is empty, the app runs as a trial version: no login, and all data stays on your own device.

## Connect the database

1. Create an account and a new, empty project at https://supabase.com.
2. Open **SQL Editor**, paste the contents of `supabase.sql` and click **Run**.
3. Open the **Authentication** settings, choose the **Email** provider and turn off **Confirm email**. With the default settings, Supabase doesn't send confirmation emails to your friends. Set the minimum password length to 8 characters.
4. To let people join without an account, turn on **Anonymous sign-ins**.
5. Find the **Project URL** and the **publishable key** (or `anon` key) and put them in `config.js`.

The publishable key may be public: the rules in `supabase.sql` protect the data. Never put a `secret` or `service_role` key in this folder.

## Good to know

- Without your own mail server there is no "forgot password". Email addresses aren't verified either.
- Whoever runs the Supabase project can see profiles, chats and email addresses.
- Anyone with the link can create an account, but can't see any clubs or chats without a club code.
- There are no push notifications.
