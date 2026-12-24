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

## Files

- `index.html` and `style.css`: the page and how it looks
- `app.js`: all the screens and what the buttons do
- `art.js`: draws the photocards, stickers and toploaders
- `sw.js`: keeps the app available offline

## Before real people can use it

- A database with accounts, with rules that keep the age groups apart
- A real age check, and consent from a parent for anyone under 16
- Adult moderators who handle reports

The first version had a database design (`supabase.sql`). It doesn't fit this version, but it's still in the git history.
