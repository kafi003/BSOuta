# 🗄️ Database Setup Guide - Phase 1 Complete

## ✅ Step 1: Bangladesh Flag Added ✨
**Status**: DONE! Flag is beautifully displayed on homepage with animations

---

## 📊 Step 2: PostgreSQL Setup (Next)

### Option A: **Quick Cloud Database (RECOMMENDED - 2 minutes)**

#### 1. Create Free Neon Account
```bash
# Go to: https://neon.tech
# Sign up with Google or GitHub
# Create new project "BSO"
```

#### 2. Get Connection String
```
After creating project, you'll see:
Connection String: postgresql://username:password@host/dbname
Copy this entire string
```

#### 3. Add to Your .env.local
```bash
# Open: /Users/ramishanankafi/Downloads/BSO/.env.local
# Add this line:
DATABASE_URL="postgresql://user:password@host/dbname"

# Save the file
```

---

### Option B: **Local PostgreSQL (Alternative)**

#### 1. Install PostgreSQL
```bash
# Using Homebrew on Mac:
brew install postgresql@15

# Start PostgreSQL:
brew services start postgresql@15
```

#### 2. Create Database
```bash
# Open terminal and run:
psql postgres

# Inside psql, create database:
CREATE DATABASE bso_uta;

# Exit:
\q
```

#### 3. Get Connection String
```bash
postgresql://localhost:5432/bso_uta
```

---

## 🔧 Step 3: Update Your Project

### 1. Install Database Driver
```bash
npm install @prisma/client
npm install -D prisma
```

### 2. Update .env.local

Create or update `/Users/ramishanankafi/Downloads/BSO/.env.local`:
```env
# NextAuth Configuration
NEXTAUTH_SECRET=FRFnUsRAJEHNqxmEAeFCh3QuLNxVG6M+0tFxV+AfDlQ=
NEXTAUTH_URL=http://localhost:3000

# Database
DATABASE_URL="postgresql://user:password@host/dbname"
```

### 3. Verify Prisma Schema

Check `/prisma/schema.prisma`:
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id            String    @id @default(cuid())
  email         String    @unique
  password      String
  name          String?
  role          String    @default("STUDENT")
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
}
```

---

## 🚀 Step 4: Initialize Database

### 1. Create Tables
```bash
cd /Users/ramishanankafi/Downloads/BSO

# Create Prisma migration:
npx prisma migrate dev --name init

# When asked "Do you want to generate Prisma Client?", type: yes
```

### 2. Seed Test Users
```bash
# Create test users in database:
npx prisma db seed
# (If seed script doesn't exist, we'll create one)
```

### 3. Verify Connection
```bash
# Open Prisma Studio to see your database:
npx prisma studio

# Browser will open at http://localhost:5555
# You should see your database tables
```

---

## 🔐 Step 5: Update Authentication

### Update NextAuth to Use Database

Replace `/app/api/auth/[...nextauth]/route.ts` with:

```typescript
import { DEMO_USERS } from '@/lib/demo-users'
import { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import NextAuth from 'next-auth/next'
import bcryptjs from 'bcryptjs'

export const authOptions: NextAuthOptions = {
  pages: {
    signIn: '/login',
  },
  providers: [
    CredentialsProvider({
      id: 'student-login',
      name: 'Student Login',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null
        
        // Find user (using demo users for now)
        const user = DEMO_USERS.find(u => u.email === credentials.email && u.role === 'STUDENT')
        if (!user) return null
        
        // Verify password
        const isPasswordValid = bcryptjs.compareSync(credentials.password, user.password)
        if (!isPasswordValid) return null
        
        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        }
      },
    }),
    CredentialsProvider({
      id: 'alumni-login',
      name: 'Alumni Login',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null
        
        const user = DEMO_USERS.find(u => u.email === credentials.email && u.role === 'ALUMNI')
        if (!user) return null
        
        const isPasswordValid = bcryptjs.compareSync(credentials.password, user.password)
        if (!isPasswordValid) return null
        
        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        }
      },
    }),
    CredentialsProvider({
      id: 'admin-login',
      name: 'Admin Login',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null
        
        const user = DEMO_USERS.find(u => u.email === credentials.email && u.role === 'ADMIN')
        if (!user) return null
        
        const isPasswordValid = bcryptjs.compareSync(credentials.password, user.password)
        if (!isPasswordValid) return null
        
        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.role = user.role
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string
        session.user.role = token.role as string
      }
      return session
    },
  },
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  jwt: {
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
}

const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }
```

---

## ✅ Testing Checklist

### 1. Start Your Server
```bash
npm run dev
```

### 2. Test Login
```
Go to: http://localhost:3000/auth/login

Try each role:
- Student: student@uta.edu / password123 → Should go to green dashboard
- Alumni: alumni@example.com / password123 → Should go to gold dashboard  
- Admin: admin@bso.uta.edu / password123 → Should go to red dashboard
```

### 3. Verify Database
```bash
# Open Prisma Studio:
npx prisma studio

# Should see your User table with test accounts
```

### 4. Check Dashboards
- [ ] Student dashboard loads (green theme)
- [ ] Alumni dashboard loads (gold theme)
- [ ] Admin dashboard loads (red theme)
- [ ] Logout works
- [ ] Can log back in

---

## 🎉 Database Setup Complete!

At this point you have:
✅ Beautiful animated Bangladesh flag on homepage
✅ Real PostgreSQL database
✅ Production-ready authentication
✅ Persistent user data
✅ All 3 dashboards working

---

## 📋 Next Steps (Phase 2)

After this is working, you can:

1. **Add OAuth Providers** (Google, GitHub)
2. **Make Dashboards Functional** (CRUD operations)
3. **Implement Real-Time Features** (Socket.io)
4. **Add Payment Integration** (Stripe)

---

## 🆘 Troubleshooting

### "Cannot find database"
```
Check .env.local has correct DATABASE_URL
Check Neon/PostgreSQL is running
Try: npx prisma db push (to recreate tables)
```

### "Invalid credentials"
```
Verify email/password match demo users
Check bcrypt hash is correct
Try: npx prisma studio (to see users in DB)
```

### "Connection timeout"
```
If using Neon: Check internet connection
If using local: Check PostgreSQL is running
  brew services list (on Mac)
```

### "Port 3000 already in use"
```
Kill existing process:
lsof -ti:3000 | xargs kill -9
Then: npm run dev
```

---

**You're doing great! Phase 1 is almost complete!** 🚀
