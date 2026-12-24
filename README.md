# Lightstick club

Kpop-app voor een vriendengroep: fanprofielen, groepschat en photocards ruilen. De app draait op GitHub Pages en bewaart gegevens in Supabase.

Zolang `config.js` leeg is, draait de app als proefversie: zonder inloggen, met alle gegevens alleen op het eigen toestel.

## Database koppelen

1. Maak een account en een nieuw, leeg project op https://supabase.com.
2. Open **SQL Editor**, plak de inhoud van `supabase.sql` en klik op **Run**.
3. Open de instellingen van **Authentication**, kies de provider **Email** en zet **Confirm email** uit. Supabase stuurt met de standaardinstellingen geen bevestigingsmails naar je vrienden. Zet het minimum voor wachtwoorden op 8 tekens.
4. Wil je meedoen zonder account toestaan, zet dan **Anonymous sign-ins** aan.
5. Zoek de **Project URL** en de **publishable key** (of `anon` key) op en zet ze in `config.js`.

De publishable key mag openbaar zijn: de regels in `supabase.sql` beschermen de gegevens. Zet nooit een `secret` of `service_role` key in deze map.

## Goed om te weten

- Zonder eigen mailserver is er geen "wachtwoord vergeten". E-mailadressen worden ook niet gecontroleerd.
- De beheerder van het Supabase-project kan profielen, chats en e-mailadressen inzien.
- Wie de link heeft, kan een account maken, maar ziet zonder clubcode geen clubs of chats.
- Er zijn geen pushmeldingen.
