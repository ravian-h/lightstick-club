# Lightstick

An app for making friends who love kpop. You start a club with your friends, decorate your own toploader with stickers, and trade photocards.

Try it: https://ravian-h.github.io/lightstick-club/

On an iPhone, open the link in Safari, tap **Share** and then **Add to Home Screen**.

## This is a trial version

- All the fans are made up. Real people can't join yet, and nothing gets sent.
- Your profile, messages and photos stay in your own browser.
- The age check, parental consent and reports only show how it would work. They don't check or send anything.

## How it works

- **13 to 15 and 16 to 17:** clubs with friends, fandom groups, and private chat only with someone who gave you their friend code. No swiping.
- **18+:** the same, plus swiping. If three people are waiting for a reply, you answer them first.
- The age groups never see each other.
- **Playing together:** a weekly club challenge and three small games with someone in your club. The first win in each game each day gives you a collectible card. Doubles can be swapped within the club. Cards can't be bought.

## Files

- `index.html` and `style.css`: the page and how it looks
- `app.js`: all the screens and what the buttons do
- `art.js`: draws the photocards, stickers, toploaders and collectible cards
- `play.js`: the questions and songs in the games
- `cards.js`: the card list: 44 groups, their members and their albums. Facts checked with Wikidata and Wikipedia; it has the normal album cards only, one per member per album
- `features.js` and `f-*.js` with `f-*.css`: one extra feature per pair (polls, photo wall, countdowns, song of the day, bingo, album bracket, which came first, Hangul, role quiz, binder, trade checklist and log, badges, saved looks, conversation starters, letters, listening party, concert day). Each adds itself through `App` in `app.js`
- `sw.js`: keeps the app available offline

## Before real people can use it

- A database with accounts, with rules that keep the age groups apart
- A real age check, and consent from a parent for anyone under 16
- Adult moderators who handle reports

The first version had a database design (`supabase.sql`). It doesn't fit this version, but it's still in the git history.
