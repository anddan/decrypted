# Decrypted

**Say it. Hear it. Crack it.** A sound-alike party game for phones, in Swedish, English and Spanish.
One player reads the scrambled card out loud and everyone else guesses the real word or sentence.

- Play on one phone, or online with every phone synced live (Firebase Realtime Database)
- Four levels: Easy ♦, Medium ♣, Hard ♥, Insane ♠ (pick each turn or random)
- Installable PWA with update notifications

**Play:** https://playdecrypted.web.app

## Run locally
```
npm run dev
```

## Deploy
```
npm run deploy
```
The script checks the code, bumps `VERSION` in `sw.js`, deploys hosting and database rules, then verifies the database and the live site. Run `firebase login` first on a new computer.
