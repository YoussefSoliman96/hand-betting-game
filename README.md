# 🚀 Developer Starter Kit (DevKit)

A comprehensive Next.js 15+ developer starter kit with Firebase, TypeScript, and modern tooling to fast-track your project development.

## ✨ Features

- **🔥 Next.js 15** - Latest React framework with App Router
- **🔐 Firebase Auth** - Complete authentication system with Google OAuth
- **🗄️ Dual Database Support**:
  - **Firestore** - For real-time data, user management, and workspaces
  - **SQL Database** - Ready for complex analytics and time-based data
- **🎨 Modern UI Stack**:
  - **Tailwind CSS** - Utility-first styling
  - **HeroUI Components** - Beautiful, accessible UI components
  - **Framer Motion** - Smooth animations
  - **Theme Support** - Light/dark mode toggle
- **📡 tRPC Integration** - End-to-end type-safe APIs
- **🛡️ TypeScript** - Full type safety throughout
- **📚 Type-safe Firestore** - Using Typesaurus for better DX
- **🤖 AI Integration** - OpenAI SDK ready
- **📄 Document Processing** - PDF and DOCX handling
- **📧 Email** - Resend integration
- **⚡ Performance** - Turbopack dev mode

## 🎯 When to Use What

### Firebase (Firestore)

Use for:

- Authentication and user management
- Real-time features (chat, notifications)
- User data, workspaces, settings
- Rapid prototyping without complex relationships

### SQL Database

Use for:

- Complex analytics and reporting
- Time-series data
- Full-text search requirements
- Complex relational data structures
- Internal data processing (not exposed to users)

## 🚀 Quick Start

### 1. Install pnpm (if you don't have it)

```bash
npm install -g pnpm
```

### 2. Install Dependencies

```bash
cd stack-guard
pnpm install
```

> **Alternative:** You can also use `npm install` or `yarn install` if you prefer

### 3. Initialize Your Git Repository

Set up version control and connect to your GitHub repo:

```bash
git init
git add .
git commit -m "Initial commit: Stack Guard setup"
git remote add origin https://github.com/yourusername/your-repo.git
git branch -M main
git push -u origin main
```

### 4. Environment Setup

Copy the example environment file and configure it:

```bash
cp .env.local.example .env.local
# Edit .env.local with your Firebase credentials
```

### 5. Firebase Configuration

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
2. Enable Authentication (Google provider) and Firestore
3. Add web app and copy configuration to `.env.local`
4. Generate service account key for server operations (optional)

### 6. Start Development

```bash
pnpm dev
```

Visit [http://localhost:3000](http://localhost:3000)

> 💡 **New Developer?** Click the "Start Coding" button on the homepage for a complete setup guide, or check out our setup files:
>
> - **Detailed Guide**: `SETUP.md` - Complete step-by-step instructions
> - **Quick Reference**: `GETTING_STARTED.md` - Essential commands and tips
> - **Auto Setup**: Run `./setup.ps1` (Windows) or `./setup.sh` (Mac/Linux)

## 📋 Configuration Guide

### 🔥 Firebase Configuration

#### 1. Update Firebase Config

Edit `src/shared/safe-consts.ts`:

```typescript
export const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY!,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN!,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID!,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET!,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID!,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID!,
};
```

#### 2. Client-Side Firebase (Already Configured)

- **File**: `src/app/firebase/clientFirebaseInit.ts`
- **Purpose**: Initializes Firebase for client-side operations

#### 3. Server-Side Firebase (Already Configured)

- **File**: `src/server/firebase.ts`
- **Purpose**: Firebase Admin SDK for server operations
- **Service Account**: Add `GOOGLE_APPLICATION_CREDENTIALS_JSON` to `.env.local`

### 🔐 Authentication Setup

#### 1. Login Page (Pre-built)

- **File**: `src/app/login/page.tsx`
- **Features**: Google OAuth, form validation, error handling

#### 2. Auth Providers

Add to `src/app/layout.tsx` (if not already present):

```typescript
import { AuthProvider } from "@/components/providers/AuthProvider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
```

#### 3. Route Protection (Optional)

**By default, all routes are public.** To protect specific routes:

**Step 1:** Open `src/middleware.ts`
**Step 2:** Uncomment the protected routes section:

```typescript
// Remove the /* and */ comments around this code:
const protectedRoutes = ["/workspace", "/dashboard", "/admin"];
const isProtectedRoute = protectedRoutes.some((route) =>
  path.startsWith(route)
);

if (isProtectedRoute && !authToken) {
  const url = new URL("/login", request.url);
  return NextResponse.redirect(url);
}
```

**Step 3:** Customize your protected routes:

```typescript
// Examples:
const protectedRoutes = ["/workspace"]; // Protect workspace only
const protectedRoutes = ["/app", "/admin"]; // Protect app and admin
const protectedRoutes = ["/profile", "/settings", "/billing"]; // Multiple pages
```

**Step 4:** Restart your dev server (`pnpm dev`) to apply changes

**Common Examples:**

- `/workspace` - Protects all workspace pages
- `/dashboard` - Protects dashboard pages
- `/admin` - Protects admin-only pages
- `/profile` - Protects user profile
- `/api/protected` - Protects API endpoints

### 🗃️ Database Configuration

#### 1. Firestore Types (Type-Safe)

Edit `src/server/typedFirestore.ts`:

```typescript
import { schema, Typesaurus } from "@tixae-labs/typesaurus";

// Define your collections
export const db = schema(($) => ({
  users: $.collection<User>(),
  workspaces: $.collection<Workspace>(),
  // Add your collections here
}));

// Types
interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
}

interface Workspace {
  id: string;
  name: string;
  ownerId: string;
  members: string[];
}
```

#### 2. tRPC API Routes

Add procedures in `src/server/api/`:

```typescript
// src/server/api/users.ts
import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "../trpc";
import { db } from "../typedFirestore";

export const userRouter = createTRPCRouter({
  create: publicProcedure
    .input(z.object({ name: z.string(), email: z.string() }))
    .mutation(async ({ input }) => {
      return await db.users.add(input);
    }),

  getById: publicProcedure.input(z.string()).query(async ({ input }) => {
    return await db.users.get(input);
  }),
});
```

### 🎨 UI Components

#### 1. Theme Provider (Pre-configured)

- **File**: `src/components/providers/ThemeProvider.tsx`
- **Features**: Light/dark mode toggle

#### 2. Add New Components

Create in `src/components/`:

```typescript
// src/components/MyComponent.tsx
import { Button } from "@heroui/react";

export function MyComponent() {
  return (
    <div className="p-4">
      <Button color="primary">Hello DevKit!</Button>
    </div>
  );
}
```

### 🔑 Environment Variables Reference

Create `.env.local` with these variables:

```env
# Firebase Client (Required)
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef

# Firebase Admin (Optional - for server operations)
GOOGLE_APPLICATION_CREDENTIALS_JSON={"type":"service_account"...}
FIREBASE_PROJECT_ID=your-project-id

# Third-party APIs (Optional)
OPENAI_API_KEY=sk-...
RESEND_API_KEY=re_...

# Database (Optional - if using SQL)
DATABASE_URL=postgresql://...
```

### 🚀 Quick Customization

#### 1. Change App Name & Branding

- Update `package.json` name field
- Modify `src/app/layout.tsx` metadata
- Update favicon in `src/app/favicon.ico`

#### 2. Add New Pages

```bash
# Create new page
mkdir src/app/dashboard
touch src/app/dashboard/page.tsx
```

#### 3. Customize Theme

Edit `tailwind.config.ts` to modify colors, fonts, and design tokens.

### 🔧 Troubleshooting

#### Common Issues

**Firebase Config Errors:**

- Ensure all `NEXT_PUBLIC_` environment variables are set
- Check that Firebase project has Authentication and Firestore enabled
- Verify domain is added to Firebase Auth authorized domains

**Build Errors:**

- Run `pnpm install` to ensure all dependencies are installed
- Check that TypeScript types are properly imported
- Ensure all required environment variables are set

**Authentication Issues:**

- Verify Google OAuth is enabled in Firebase Console
- Check that redirect URLs are configured correctly
- Ensure user is signing in with a valid Google account

This configuration guide ensures you have everything needed to get started quickly! 🎉

## 🏗️ Project Structure

```
src/
├── app/                 # Next.js app router pages
│   ├── api/            # API routes
│   ├── components/     # Page-specific components
│   ├── login/          # Authentication pages
│   └── workspace/      # Protected workspace area
├── components/         # Reusable UI components
├── lib/               # Utility functions
├── server/            # Server-side configuration
│   ├── api/           # tRPC routers
│   ├── firebase.ts    # Firebase admin config
│   └── typedFirestore.ts # Type-safe Firestore
├── shared/            # Shared types and utilities
└── trpc/              # tRPC client configuration
```

## 🛠️ Tech Stack

**Frontend:**

- Next.js 15 with App Router
- React 19
- TypeScript
- Tailwind CSS + HeroUI
- Framer Motion
- React Query (TanStack)

**Backend:**

- tRPC for type-safe APIs
- Firebase Auth & Firestore
- Firebase Functions
- Typesaurus for type-safe Firestore

**Development:**

- Turbopack for fast dev builds
- ESLint & TypeScript
- Hot reloading
- Type checking

**Optional Integrations:**

- OpenAI SDK for AI features
- Resend for transactional emails
- PDF-lib for document generation
- React Markdown for content

## 🔧 Customization

### Adding New Routes

Create files in `src/app/` following Next.js App Router conventions.

### Database Models

Define your Firestore collections in `src/server/typedFirestore.ts`.

### tRPC Procedures

Add new API endpoints in `src/server/api/`.

### UI Components

Extend the component library in `src/components/`.

## 🚀 Deployment

### Vercel (Recommended)

Stack Guard is optimized for Vercel deployment:

```bash
# 1. Push to GitHub
git push origin main

# 2. Deploy on Vercel
# Visit vercel.com/new and import your repo
```

**Environment Variables:**

- Copy all variables from `.env.local` to Vercel dashboard
- Go to Project Settings → Environment Variables
- Add each `NEXT_PUBLIC_*` and server variables

**Firebase Setup:**

- Add your Vercel domain to Firebase Auth authorized domains
- Example: `your-project.vercel.app`

### Other Platforms

The project also works on:

- **Netlify** - Connect GitHub and deploy
- **Railway** - One-click deployment
- **Digital Ocean App Platform** - Container deployment
- **AWS Amplify** - Full-stack deployment

## 📖 Documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [Firebase Documentation](https://firebase.google.com/docs)
- [tRPC Documentation](https://trpc.io/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [HeroUI Components](https://heroui.com/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details.

---

Built with ❤️ for developers who want to ship fast.
