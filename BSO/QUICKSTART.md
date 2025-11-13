# BSO UTA Website - Quick Start Guide

## 🎯 What You Need to Know

This is a **full-stack Next.js 14 application** for the Bangladesh Student Organization at UTA. The website features:

- **Three user roles**: Admin, Current Student, Alumni
- **Real-time communication**: Messaging, voice/video calls
- **Resume bank** with privacy controls
- **Events management** and media gallery
- **Job postings** from alumni
- **AI chatbot** for assistance
- **Payment processing** for membership fees

## 🚀 Getting Started in 5 Minutes

```bash
# 1. Install dependencies
npm install

# 2. Set up environment (copy and edit)
cp .env.example .env.local

# 3. Set up database
npx prisma generate
npx prisma migrate dev

# 4. Run the app
npm run dev
```

Visit `http://localhost:3000`

## 📊 Database Schema Overview

Key models:
- **User**: Email auth + role (ADMIN | STUDENT | ALUMNI)
- **Profile**: Personal/academic/professional info
- **Resume**: File storage with 3 visibility levels
- **Message**: Text/voice/video communication
- **Event**: Cultural celebrations with RSVP
- **JobPosting**: Alumni → student opportunities
- **Payment**: Stripe integration for fees

## 🎨 Design Guidelines

**Bangladesh Theme**:
- Colors: Green `#006A4E` and Red `#F42A41`
- Use `bg-bangladesh-green` and `bg-bangladesh-red`
- Include Bengali text with English translations
- Use `formatBengaliDate()` for dates in Bengali

## 🔑 Essential Commands

```bash
# Development
npm run dev              # Start dev server
npm run type-check       # TypeScript check
npm run lint             # ESLint

# Database
npx prisma studio        # Visual database browser
npx prisma migrate dev   # Create migration
npx prisma generate      # Update Prisma Client
npm run db:seed          # Seed database

# Build
npm run build            # Production build
npm start                # Start production server
```

## 📂 Where to Find Things

```
/app                      # Next.js pages
  /(public)              # No auth needed
  /(auth)                # Login/register
  /(dashboard)           # Protected pages
    /admin               # Admin only
    /student             # Students only
    /alumni              # Alumni only
  /api                   # API routes
/components
  /ui                    # Reusable components
  /features              # Feature-specific
/lib                     # Utilities
/prisma                  # Database schema
```

## 🔐 Authentication Flow

1. User logs in via Google OAuth or email/password
2. NextAuth.js creates JWT with role
3. Middleware protects routes by role
4. Use `useSession()` in client, `getServerSession()` in server

## 🌟 Key Features to Implement

### Resume Bank
- Upload: S3 or UploadThing
- Privacy: PRIVATE | ALUMNI_ONLY | PUBLIC
- Check role before serving file

### Messaging
- Socket.io for real-time
- WebRTC for voice/video
- Store in database for history

### Events
- Admin CRUD at `/app/(dashboard)/admin/events`
- Public view at `/app/(public)/events`
- Photo/video gallery per event

### Payments
- Stripe Checkout for membership
- Webhook: `/api/webhooks/stripe`
- Track status in Payment model

## 🆘 Need Help?

1. Check `DOCUMENTATION.md` for detailed guides
2. Check `.github/copilot-instructions.md` for AI agent context
3. Browse `/components/ui` for available components
4. See `/lib/utils.ts` for helper functions

## 🔧 Environment Setup

Minimum required in `.env.local`:
```
DATABASE_URL="postgresql://..."
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"
NEXTAUTH_URL="http://localhost:3000"
```

Optional (add as needed):
- Google OAuth keys
- Stripe keys
- OpenAI API key
- File storage credentials

## 🎯 Next Steps

1. **Set up database**: Get PostgreSQL running (local or cloud)
2. **Configure auth**: Add Google OAuth or use credentials
3. **Build UI**: Start with homepage and auth pages
4. **Add features**: Implement one feature at a time
5. **Test thoroughly**: Try all user roles

---

**Pro Tips**:
- Use `npm run type-check` often to catch TypeScript errors
- Test with different user roles (Admin, Student, Alumni)
- Use Prisma Studio to inspect database
- Check Network tab in browser for API issues
- Read the copilot instructions for AI-specific guidance

Built for BSO UTA 🇧🇩
