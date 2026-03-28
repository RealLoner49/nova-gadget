# Nova Gadgets Store

Responsive React + Vite storefront with Firebase-ready auth and Firestore-ready order capture.

## What changed

- stronger full-site mobile responsiveness
- custom peak-style hamburger menu
- Firebase-ready signup, login, logout, and password reset
- Firestore-ready order capture from checkout
- local fallback for auth and orders when Firebase env values are not added yet

## Install

```bash
npm install
npm run dev
```

## Firebase setup

1. Create a Firebase project.
2. Enable **Authentication > Email/Password**.
3. Create a **Firestore Database**.
4. Copy `.env.example` to `.env`.
5. Paste your Firebase values into `.env`.
6. Restart the dev server.

## Order notifications

Orders are saved to:

- `orders` collection in Firestore

That means you can immediately see new orders in Firebase Console.

For real owner notifications after deploy, use one of these:

- **Firebase Extension: Trigger Email**
- **Firestore trigger + Cloud Function** to send email, WhatsApp, Telegram, or Discord alerts
- **Make / Zapier webhook** connected to new Firestore documents

### Fastest production path

- user places order
- checkout writes document to Firestore `orders`
- a Firebase trigger sends email to your store inbox

## Vercel deploy

1. Push project to GitHub
2. Import repo into Vercel
3. Add all `VITE_...` env variables in Vercel project settings
4. Redeploy

## Notes

- Card payment is still demo UI. Replace it with Paystack before going live.
- If Firebase env values are missing, the app still works locally with localStorage fallback.
