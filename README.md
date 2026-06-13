# GymPay — Gym Member & Payment Manager

A simple phone-friendly app for managing gym members and tracking payments.

## Plans
- **Tier 1** — 3 sessions/week → 1,500 DA/month
- **Tier 2** — 4 sessions/week → 2,000 DA/month
- **Single session** → 200 DA

## Features
- Add / edit / remove members
- Payment status: Paid, Due soon (≤5 days left), Overdue
- Alert banner for overdue & due-soon members
- All data saved on the phone (localStorage — survives closing the app)
- Works as a home screen app on iPhone & Android

---

## Deploy to Vercel (free, ~5 minutes)

### Step 1 — GitHub
1. Go to [github.com](https://github.com) and create a free account
2. Click **New repository** → name it `gym-manager` → click **Create**
3. Upload all the files in this folder (drag & drop works)

### Step 2 — Vercel
1. Go to [vercel.com](https://vercel.com) and sign in with your GitHub account
2. Click **Add New → Project**
3. Select your `gym-manager` repository
4. Leave all settings as default → click **Deploy**
5. In ~1 minute you get a live link like `gym-manager.vercel.app`

### Step 3 — Add to home screen
**iPhone:** Open the link in Safari → tap the Share icon → "Add to Home Screen"
**Android:** Open the link in Chrome → tap the 3 dots → "Add to Home Screen"

The app icon will appear on the phone like a real app. All data is saved locally on the device.

---

## Local development
```bash
npm install
npm run dev
```
