# ⚡ Quick Start Guide

**New to this project? Start here!**

## 🚀 5-Minute Setup

```bash
# 1. Install pnpm (if you don't have it)
npm install -g pnpm

# 2. Install dependencies
cd stack-guard
pnpm install

# 3. Initialize your Git repo
git init
git add .
git commit -m "Initial commit: Stack Guard setup"

# 4. Set up environment variables
cp .env.local.example .env.local
# Edit .env.local with your values (see below)

# 5. Start development
pnpm dev
```

> **Don't have Node.js?** Download from [nodejs.org](https://nodejs.org) first

## 🔑 Minimum Required Environment Variables

**Firebase (Required for app to work):**

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123:web:abc123
```

**For Server-side features:**

```env
GOOGLE_APPLICATION_CREDENTIALS_JSON={"type":"service_account",...}
```

## 🎯 Where to get Firebase config:

1. **Firebase Console** → [console.firebase.google.com](https://console.firebase.google.com)
2. **Create project** → Enable Auth & Firestore
3. **Settings** → Your apps → Web app → Copy config
4. **Service Accounts** → Generate private key (for server)

## ⚠️ Common Issues:

- **App won't load?** → Check Firebase config in `.env.local`
- **Auth not working?** → Enable Google provider in Firebase Console
- **Build errors?** → Run `pnpm install` again

## 🚀 Ready to Deploy?

Once everything works locally:

```bash
# Push to GitHub
git push origin main

# Deploy on Vercel
# 1. Go to vercel.com/new
# 2. Import your GitHub repo
# 3. Add environment variables
# 4. Deploy!
```

## 🔐 Route Protection (Optional)

By default, all routes are public. To protect specific routes:

### Quick Steps:

1. **Open `src/middleware.ts`**
2. **Find the commented section** (between `/*` and `*/`)
3. **Remove the comment markers** to uncomment the code
4. **Edit the routes array**: `["/workspace", "/dashboard", "/admin"]`
5. **Restart dev server**: `pnpm dev`

### Example:

```typescript
// Before (commented):
/*
const protectedRoutes = ["/workspace", "/dashboard", "/admin"];
*/

// After (uncommented and customized):
const protectedRoutes = ["/workspace", "/admin"];
```

### Test It:

- Visit `/workspace` → Should redirect to `/login`
- Login → Should access `/workspace` normally

## 📚 Full Documentation:

- **Detailed setup:** `SETUP.md`
- **Project docs:** `README.md`
- **Auto setup:** Run `./setup.ps1` (Windows) or `./setup.sh` (Mac/Linux)

---

_Need help? The Firebase config is the most critical part - get that right and everything else will work!_
