# 🚀 Stack Guard - Developer Setup Guide

Welcome to Stack Guard! This guide will help you get up and running quickly after cloning the repository.

## ✨ Works Out of the Box

**Good news!** Stack Guard works perfectly without any configuration. You can:

- ✅ Run the development server immediately
- ✅ Deploy to production without any environment variables
- ✅ Use all UI components and basic functionality
- ✅ Add Firebase later when you need authentication/database

**Firebase is completely optional** - only set it up if you need user authentication, real-time database, or file storage.

## 📋 Prerequisites

- **Node.js** v18+ installed ([nodejs.org](https://nodejs.org))
- **Git** installed ([git-scm.com](https://git-scm.com))
- **Firebase account** (optional - only if you need authentication/database)

## 🚀 Quick Start

### 1. Install pnpm Package Manager

pnpm is faster and more efficient than npm:

```bash
# Install pnpm globally
npm install -g pnpm

# Verify installation
pnpm --version
```

**Alternative:** If you prefer to use npm or yarn instead:

- Replace `pnpm install` with `npm install`
- Replace `pnpm dev` with `npm run dev`

### 2. Install Dependencies

```bash
cd stack-guard
pnpm install
```

### 3. Initialize Your Git Repository

Set up version control for your project:

```bash
# Initialize a new Git repository
git init

# Add all files to Git
git add .

# Create your first commit
git commit -m "Initial commit: Stack Guard setup"

# Connect to your GitHub repository (create one first on GitHub)
git remote add origin https://github.com/yourusername/your-repo-name.git

# Set main branch and push
git branch -M main
git push -u origin main
```

**📝 Note**: Make sure to create a new repository on GitHub first, then replace `yourusername/your-repo-name` with your actual GitHub username and repository name.

### 4. Environment Variables Setup

Create your environment configuration file:

```bash
# Create your environment file
touch .env.local
```

**Note**: Your app works perfectly without any environment variables! Firebase is completely optional.

## 🔥 Firebase Setup (Optional)

_This corresponds to Step 5 in the setup process_

### Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or "Add project"
3. Enter project name (e.g., "stack-guard-dev")
4. Enable Google Analytics (optional)
5. Click "Create project"

### Step 2: Enable Required Services

In your Firebase project:

1. **Authentication**:

   - Go to Authentication > Sign-in method
   - Enable "Google" provider
   - Add your domain to authorized domains

2. **Firestore Database**:

   - Go to Firestore Database
   - Click "Create database"
   - Choose "Start in test mode" (for development)
   - Select a location close to your users

3. **Storage** (if using file uploads):
   - Go to Storage
   - Click "Get started"
   - Accept default rules

### Step 3: Get Firebase Configuration

1. In Firebase Console, go to **Project Settings** (gear icon)
2. Scroll down to "Your apps" section
3. Click "Add app" > Web icon (`</>`)
4. Register your app with a nickname
5. Copy the config object values to your `.env.local`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyC...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef123456
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
```

### Step 4: Firebase Admin SDK (Server-side)

For server-side operations, you need a service account:

1. In Firebase Console, go to **Project Settings** > **Service Accounts**
2. Click "Generate new private key"
3. Download the JSON file
4. Copy the **entire JSON content** as a single line to `GOOGLE_APPLICATION_CREDENTIALS_JSON` in `.env.local`

**Important**: Remove all line breaks and make it a single line!

```env
GOOGLE_APPLICATION_CREDENTIALS_JSON={"type":"service_account","project_id":"your-project","private_key_id":"...","private_key":"-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n","client_email":"...","client_id":"...","auth_uri":"...","token_uri":"...","auth_provider_x509_cert_url":"...","client_x509_cert_url":"..."}
```

## 📧 Email Setup (Optional)

If you want to send emails, set up [Resend](https://resend.com):

1. Sign up at [resend.com](https://resend.com)
2. Go to API Keys and create a new key
3. Add to `.env.local`:

```env
RESEND_API_KEY=re_xxxxxxxxx
RESEND_MAIN_FROM_EMAIL=noreply@yourdomain.com
```

## 🤖 AI Services Setup (Optional)

### OpenAI

1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Create an API key
3. Add to `.env.local`:

```env
OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxx
```

### Anthropic (Claude)

1. Go to [Anthropic Console](https://console.anthropic.com/)
2. Create an API key
3. Add to `.env.local`:

```env
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxxxxxxxxx
```

## 🗄️ Database Setup (Optional)

If using Supabase alongside Firebase:

1. Go to [Supabase](https://supabase.com)
2. Create a new project
3. Go to Settings > API
4. Copy URL and anon key:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## 🌐 App Configuration

Update these based on your setup:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_APP_URL=http://localhost:3000
BASE_URI=http://localhost:3001
NEXT_PUBLIC_NODE_ENV=development
```

## 🚀 Run the Application

_This corresponds to Step 6 in the setup process_

Once your environment variables are set:

```bash
# Start development server
pnpm dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 🔐 Route Protection (Optional)

By default, all routes are public and accessible without authentication. To protect specific routes:

### Step 1: Open Middleware File

Navigate to `src/middleware.ts` in your code editor.

### Step 2: Uncomment Protection Code

Find this commented section and uncomment it:

```typescript
/*
// Define protected routes that require authentication
const protectedRoutes = ["/workspace", "/dashboard", "/admin"];
const isProtectedRoute = protectedRoutes.some(route => path.startsWith(route));

if (isProtectedRoute && !authToken) {
  // User is not authenticated and trying to access a protected route
  const url = new URL("/login", request.url);
  return NextResponse.redirect(url);
}
*/
```

**Remove the `/*` and `*/` comments:**

```typescript
// Define protected routes that require authentication
const protectedRoutes = ["/workspace", "/dashboard", "/admin"];
const isProtectedRoute = protectedRoutes.some((route) =>
  path.startsWith(route)
);

if (isProtectedRoute && !authToken) {
  // User is not authenticated and trying to access a protected route
  const url = new URL("/login", request.url);
  return NextResponse.redirect(url);
}
```

### Step 3: Add Your Protected Routes

Replace the example routes with your actual protected routes:

```typescript
// Example 1: Protect specific pages
const protectedRoutes = ["/profile", "/settings", "/billing"];

// Example 2: Protect entire sections
const protectedRoutes = ["/app", "/workspace", "/dashboard"];

// Example 3: Protect multiple route patterns
const protectedRoutes = [
  "/workspace", // Protects /workspace, /workspace/*, etc.
  "/admin", // Protects /admin, /admin/*, etc.
  "/profile", // Protects /profile only
  "/settings", // Protects /settings only
];
```

### Step 4: Test Route Protection

1. **Save the middleware file**
2. **Restart your development server:**
   ```bash
   pnpm dev
   ```
3. **Test protected routes:**
   - Visit a protected route (e.g., `/workspace`)
   - You should be redirected to `/login`
   - After logging in, you should be able to access the route

### Step 5: Advanced Protection Patterns

#### Protect Based on User Role

```typescript
// In your middleware.ts
const adminRoutes = ["/admin"];
const userRoutes = ["/profile", "/settings"];
const protectedRoutes = [...adminRoutes, ...userRoutes];

// Later, you can add role-based logic:
if (isProtectedRoute && !authToken) {
  const url = new URL("/login", request.url);
  return NextResponse.redirect(url);
}

// TODO: Add role-based protection here
// if (adminRoutes.some(route => path.startsWith(route))) {
//   // Check if user is admin
// }
```

#### Protect with Wildcards

```typescript
const protectedRoutes = [
  "/workspace", // Protects /workspace and all sub-routes
  "/api/protected", // Protects API routes
  "/admin", // Protects admin panel
];
```

#### Exclude Specific Sub-routes

```typescript
const protectedRoutes = ["/app"];
const publicSubRoutes = ["/app/public", "/app/about"];

const isProtectedRoute =
  protectedRoutes.some((route) => path.startsWith(route)) &&
  !publicSubRoutes.some((route) => path.startsWith(route));
```

### Step 6: Common Protected Route Examples

**SaaS Application:**

```typescript
const protectedRoutes = [
  "/dashboard",
  "/workspace",
  "/settings",
  "/billing",
  "/api/user",
];
```

**E-commerce:**

```typescript
const protectedRoutes = [
  "/account",
  "/orders",
  "/wishlist",
  "/checkout",
  "/admin",
];
```

**Content Management:**

```typescript
const protectedRoutes = [
  "/editor",
  "/admin",
  "/analytics",
  "/settings",
  "/api/content",
];
```

### Step 7: Verify Protection is Working

**Test Checklist:**

- [ ] Unauthenticated users are redirected to `/login`
- [ ] Authenticated users can access protected routes
- [ ] Public routes remain accessible to everyone
- [ ] Login redirects work correctly

**Debug Issues:**

- Check browser console for errors
- Verify middleware is running (check terminal logs)
- Test with incognito/private browsing
- Clear browser cookies if needed

## ✅ Verification Checklist

- [ ] Firebase project created and configured
- [ ] Authentication enabled (Google provider)
- [ ] Firestore database created
- [ ] All Firebase env vars in `.env.local`
- [ ] App starts without errors
- [ ] Can sign in with Google
- [ ] Firebase console shows user data after sign-in

## 🛠️ Troubleshooting

### Common Issues

**"Firebase config is invalid"**

- Double-check all `NEXT_PUBLIC_FIREBASE_*` variables
- Ensure no extra spaces or quotes

**"Auth domain not authorized"**

- Add `localhost:3000` to Firebase Auth authorized domains
- Go to Firebase Console > Authentication > Settings > Authorized domains

**"Firestore rules deny access"**

- Ensure Firestore is in test mode for development
- Check Firebase Console > Firestore > Rules

**"Server-side Firebase errors"**

- Verify `GOOGLE_APPLICATION_CREDENTIALS_JSON` is valid JSON on a single line
- Check that service account has proper permissions

**Build/Runtime Errors**

- Run `pnpm install` to ensure all dependencies are installed
- Clear Next.js cache: `rm -rf .next`
- Restart development server

## 🚀 Deploy to Production

### Vercel Deployment (Recommended)

Vercel is the easiest way to deploy Next.js applications:

#### Step 1: Push to GitHub

Make sure your code is committed and pushed to GitHub:

```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

#### Step 2: Connect to Vercel

1. Go to [vercel.com](https://vercel.com) and sign up with GitHub
2. Click "New Project" and import your repository
3. Vercel will automatically detect it's a Next.js app

#### Step 3: Add Environment Variables

In your Vercel project dashboard:

1. Go to **Settings** → **Environment Variables**
2. Add all variables from your `.env.local` file:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your-value
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-value
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-value
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-value
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-value
NEXT_PUBLIC_FIREBASE_APP_ID=your-value
GOOGLE_APPLICATION_CREDENTIALS_JSON=your-service-account-json
RESEND_API_KEY=your-resend-key
OPENAI_API_KEY=your-openai-key
```

#### Step 4: Deploy

1. Click **Deploy** in Vercel
2. Wait for build to complete
3. Your app will be live at `https://your-project.vercel.app`

#### Step 5: Update Firebase Settings

Add your Vercel domain to Firebase:

1. Go to Firebase Console → Authentication → Settings
2. Add your Vercel URL to **Authorized domains**
3. Example: `your-project.vercel.app`

### Alternative Platforms

This app also works on:

- **Netlify** - Connect GitHub repo and deploy
- **Railway** - One-click deployment with automatic scaling
- **Digital Ocean App Platform** - Simple container deployment

## 📚 Next Steps

Once you have the app running:

1. **Explore the codebase** - Check out the `src/` directory structure
2. **Customize branding** - Update app name, colors, and logo
3. **Add features** - Use the existing patterns for new functionality
4. **Monitor performance** - Use Vercel Analytics and Firebase Console

## 🆘 Need Help?

- Check the main `README.md` for detailed documentation
- Review Firebase Console for any service-specific errors
- Ensure all environment variables match the examples exactly

Happy coding! 🎉
